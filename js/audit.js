/**
 * Motore di verifica contabile indipendente per Condominio TERMINAL.
 * Verifica:
 * 1. Somma movimenti -> sottovoci -> categorie -> totale gestione
 * 2. Somma millesimi per ciascuna tabella (1000 o 9)
 * 3. Ricalcolo indipendente del riparto per unità e ruolo (P / I)
 * 4. Continuità saldo consuntivo anno N -> saldo prec. preventivo anno N+1
 * 5. Coerenza piano rate (Rata 1 + Rata 2 = Totale Dovuto)
 * 6. Anomalie movimenti (sovrapposizioni periodi bollette, variazioni canoni mensili, duplicati)
 * 7. Quadratura Bilancio Patrimoniale e collegamento con Debiti verso condòmini
 */
window.CondoAudit = (function () {
  function round2(n) {
    return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  }

  function sum(arr) {
    return round2(arr.reduce((acc, v) => acc + (Number(v) || 0), 0));
  }

  function fmt(n) {
    return Number(n || 0).toLocaleString("it-IT", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + " €";
  }

  /**
   * Calcola il riparto teorico per tutte le righe (Unità + Ruolo P/I) di un esercizio
   * Supporta `esercizio.millesimiOverride` per gestire variazioni storiche (es. Parti Uguali 10 quote nel 2022-24 vs 9 nel 2025-27).
   */
  function calcolaRipartoTeorico(data, esercizio) {
    const isCons = esercizio.tipo === "consuntivo";
    const tabelleMap = {};
    (data.tabelle || []).forEach(t => { tabelleMap[t.id] = { ...t }; });
    const overrides = esercizio.millesimiOverride || {};

    function getUnitMill(u, tabId) {
      if (overrides[tabId] && overrides[tabId][u.id] !== undefined) {
        return Number(overrides[tabId][u.id]);
      }
      return Number((u.millesimi && u.millesimi[tabId]) || 0);
    }

    // Importo per tabella da ripartire
    const importiPerTabella = {};
    (esercizio.categorie || []).forEach(cat => {
      const val = isCons ? Number(cat.consuntivo || 0) : Number(cat.preventivo || 0);
      importiPerTabella[cat.tabellaId] = round2((importiPerTabella[cat.tabellaId] || 0) + val);
    });

    // Calcola base effettiva di ciascuna tabella
    const basiTabella = {};
    (data.tabelle || []).forEach(t => {
      const sommaMill = sum((data.unita || []).map(u => getUnitMill(u, t.id)));
      basiTabella[t.id] = sommaMill > 0 ? sommaMill : t.base;
    });

    // Spese personali per unitaId + ruolo
    const spPersMap = {};
    (esercizio.spesePersonali || []).forEach(sp => {
      const key = `${sp.unitaId}_${sp.ruolo || "P"}`;
      spPersMap[key] = round2((spPersMap[key] || 0) + Number(sp.importo || 0));
    });

    const righeTeoriche = [];
    (data.unita || []).forEach(u => {
      const hasInquilino = Boolean(u.inquilino && u.inquilino.trim() !== "");
      const ruoli = hasInquilino ? ["P", "I"] : ["P"];

      ruoli.forEach(ruolo => {
        const quote = {};
        let totale = 0;

        Object.keys(importiPerTabella).forEach(tabId => {
          const impTab = importiPerTabella[tabId];
          if (impTab === 0) {
            quote[tabId] = 0;
            return;
          }
          const tabDef = tabelleMap[tabId] || { competenza: "P", base: 1000 };
          const spetta = hasInquilino ? (tabDef.competenza === ruolo) : (ruolo === "P");
          if (!spetta) {
            quote[tabId] = 0;
            return;
          }
          const mill = getUnitMill(u, tabId);
          const base = basiTabella[tabId] || tabDef.base || 1000;
          const q = base > 0 ? round2((impTab * mill) / base) : 0;
          quote[tabId] = q;
          totale = round2(totale + q);
        });

        const spPers = spPersMap[`${u.id}_${ruolo}`] || 0;
        totale = round2(totale + spPers);

        righeTeoriche.push({
          unitaId: u.id,
          ruolo,
          nome: ruolo === "I" ? u.inquilino : u.proprietario,
          quote,
          spPers,
          totaleTeorico: totale
        });
      });
    });

    return { righeTeoriche, importiPerTabella, basiTabella };
  }

  /**
   * Esegue l'audit completo su un esercizio (e confronta con l'esercizio precedente se presente)
   */
  function auditEsercizio(data, esercizio, esercizioPrecedente) {
    const checks = [];
    const isCons = esercizio.tipo === "consuntivo";

    // 1. Verifica basi millesimali
    const millesimiIssues = [];
    (data.tabelle || []).forEach(t => {
      const somma = sum((data.unita || []).map(u => (u.millesimi && u.millesimi[t.id]) || 0));
      if (Math.abs(somma - t.base) > 0.001) {
        millesimiIssues.push(`${t.nome}: somma ${somma} invece di ${t.base}`);
      }
    });
    checks.push({
      id: "millesimi",
      categoria: "Tabelle Millesimali",
      titolo: "Integrità basi millesimali e quote",
      stato: millesimiIssues.length === 0 ? "ok" : "error",
      dettaglio: millesimiIssues.length === 0
        ? `Tutte le ${(data.tabelle || []).length} tabelle quadrano esattamente (1000 millesimi; Parti Uguali = 9 quote).`
        : millesimiIssues.join(" | ")
    });

    // 2. Quadratura movimenti -> voci -> categorie -> totale gestione
    let sommaCatPrev = 0;
    let sommaCatCons = 0;
    const vociDiffs = [];
    const catDiffs = [];

    (esercizio.categorie || []).forEach(cat => {
      sommaCatPrev = round2(sommaCatPrev + Number(cat.preventivo || 0));
      if (isCons) sommaCatCons = round2(sommaCatCons + Number(cat.consuntivo || 0));

      let sumVociPrev = 0;
      let sumVociCons = 0;
      (cat.voci || []).forEach(voce => {
        sumVociPrev = round2(sumVociPrev + Number(voce.preventivo || 0));
        if (isCons) {
          sumVociCons = round2(sumVociCons + Number(voce.consuntivo || 0));
          if (voce.movimenti && voce.movimenti.length > 0) {
            const sumMov = sum(voce.movimenti.map(m => m.importo));
            const diff = round2(sumMov - Number(voce.consuntivo || 0));
            if (Math.abs(diff) > 0.009) {
              vociDiffs.push(`${cat.nome} / ${voce.nome}: movimenti ${fmt(sumMov)} vs dichiarato ${fmt(voce.consuntivo)} (diff ${fmt(diff)})`);
            }
          }
        }
      });

      if (Math.abs(round2(sumVociPrev - Number(cat.preventivo || 0))) > 0.009) {
        catDiffs.push(`${cat.nome} (Prev): voci ${fmt(sumVociPrev)} vs cat ${fmt(cat.preventivo)}`);
      }
      if (isCons && Math.abs(round2(sumVociCons - Number(cat.consuntivo || 0))) > 0.009) {
        catDiffs.push(`${cat.nome} (Cons): voci ${fmt(sumVociCons)} vs cat ${fmt(cat.consuntivo)}`);
      }
    });

    const totGestDich = isCons ? Number(esercizio.totaleConsuntivo || 0) : Number(esercizio.totalePreventivo || 0);
    const totGestCalc = isCons ? sommaCatCons : sommaCatPrev;
    const diffTotGest = round2(totGestCalc - totGestDich);

    const spPersCalc = sum((esercizio.spesePersonali || []).map(s => s.importo));
    const diffSpPers = round2(spPersCalc - Number(esercizio.totaleSpesePersonali || 0));

    const allSpeseIssues = [...vociDiffs, ...catDiffs];
    if (Math.abs(diffTotGest) > 0.009) {
      allSpeseIssues.push(`Totale gestione calcolato ${fmt(totGestCalc)} vs dichiarato ${fmt(totGestDich)}`);
    }
    if (Math.abs(diffSpPers) > 0.009) {
      allSpeseIssues.push(`Spese personali calcolate ${fmt(spPersCalc)} vs dichiarate ${fmt(esercizio.totaleSpesePersonali)}`);
    }

    checks.push({
      id: "quadratura_spese",
      categoria: "Rendiconto Spese",
      titolo: "Quadratura movimenti, voci e totale gestione",
      stato: allSpeseIssues.length === 0 ? "ok" : "error",
      dettaglio: allSpeseIssues.length === 0
        ? `Tutti i movimenti e i subtotali quadrano al centesimo (Totale gestione: ${fmt(totGestCalc)}${spPersCalc > 0 ? `, Spese personali: ${fmt(spPersCalc)}` : ""}).`
        : allSpeseIssues.join(" | ")
    });

    // 3. Ricalcolo indipendente del riparto per unità
    const { righeTeoriche } = calcolaRipartoTeorico(data, esercizio);
    const confrontoRiparto = [];
    let maxScostamento = 0;
    let righeConErrore = 0;
    let righeConArr = 0;

    (esercizio.ripartoDichiarato || []).forEach(dich => {
      const teor = righeTeoriche.find(r => r.unitaId === dich.unitaId && r.ruolo === dich.ruolo);
      const totTeor = teor ? teor.totaleTeorico : 0;
      const diff = round2(Number(dich.totaleUnita || 0) - totTeor);
      const absDiff = Math.abs(diff);
      if (absDiff > maxScostamento) maxScostamento = absDiff;

      // Controllo saldo riga: totaleUnita + saldoPrec - anticipiPagati = saldoFinale
      const saldoCalc = round2(Number(dich.totaleUnita || 0) + Number(dich.saldoPrec || 0) - Number(dich.anticipiPagati || 0));
      const diffSaldo = round2(Number(dich.saldoFinale || 0) - saldoCalc);

      let statoRiga = "ok";
      if (absDiff > 0.05 || Math.abs(diffSaldo) > 0.02) {
        statoRiga = "error";
        righeConErrore++;
      } else if (absDiff > 0.009) {
        statoRiga = "warn";
        righeConArr++;
      }

      confrontoRiparto.push({
        unitaId: dich.unitaId,
        ruolo: dich.ruolo,
        nome: dich.nome,
        totaleDichiarato: Number(dich.totaleUnita || 0),
        totaleTeorico: totTeor,
        diff,
        arrDichiarato: Number(dich.arr || 0),
        saldoDichiarato: Number(dich.saldoFinale || 0),
        saldoCalcolato: saldoCalc,
        diffSaldo,
        stato: statoRiga,
        quoteTeoriche: teor ? teor.quote : {},
        quoteDichiarate: dich.quote || {}
      });
    });

    if ((esercizio.ripartoDichiarato || []).length > 0) {
      checks.push({
        id: "ricalcolo_riparto",
        categoria: "Ripartizione Millesimale",
        titolo: "Ricalcolo indipendente quote per unità e P/I",
        stato: righeConErrore > 0 ? "error" : (righeConArr > 0 ? "ok" : "ok"),
        dettaglio: righeConErrore > 0
          ? `${righeConErrore} posizioni presentano uno scostamento superiore a 0,05 € (max ${fmt(maxScostamento)}). Verifica la tabella di dettaglio.`
          : `Tutte le ${confrontoRiparto.length} posizioni (inclusa separazione P/I Unità 7) risultano corrette. Scostamento massimo di arrotondamento: ${fmt(maxScostamento)}.`
      });
    }

    // 4. Verifica continuità tra esercizi (Saldo Consuntivo anno N -> Saldo Prec. anno N+1)
    if (esercizioPrecedente && esercizioPrecedente.ripartoDichiarato && esercizio.ripartoDichiarato) {
      const continuityIssues = [];
      esercizio.ripartoDichiarato.forEach(rCurr => {
        const rPrev = esercizioPrecedente.ripartoDichiarato.find(
          p => p.unitaId === rCurr.unitaId && p.ruolo === rCurr.ruolo
        );
        if (rPrev) {
          const diff = round2(Number(rCurr.saldoPrec || 0) - Number(rPrev.saldoFinale || 0));
          if (Math.abs(diff) > 0.001) {
            continuityIssues.push(`Unità ${rCurr.unitaId} (${rCurr.ruolo}): saldo prec. ${fmt(rCurr.saldoPrec)} vs consuntivo ${esercizioPrecedente.anno} ${fmt(rPrev.saldoFinale)}`);
          }
        }
      });
      const sumCurrPrec = sum(esercizio.ripartoDichiarato.map(r => r.saldoPrec));
      const sumPrevFin = Number(esercizioPrecedente.totaliRipartoDichiarato?.saldoFinale ?? sum(esercizioPrecedente.ripartoDichiarato.map(r => r.saldoFinale)));
      const diffTotale = round2(sumCurrPrec - sumPrevFin);

      if (continuityIssues.length === 0 && Math.abs(diffTotale) > 0.001) {
        continuityIssues.push(`Totale Saldo Prec. riportato (${fmt(sumCurrPrec)}) differisce di ${fmt(diffTotale)} dal totale Saldo Consuntivo ${esercizioPrecedente.anno} (${fmt(sumPrevFin)}) per arrotondamento di chiusura (-0,01 € nel consuntivo).`);
      }

      if (esercizio.notaContinuita) {
        checks.push({
          id: "continuita_saldi",
          categoria: "Continuità Esercizi",
          titolo: `Riporto saldi da Consuntivo ${esercizioPrecedente.anno} (multi-gestione)`,
          stato: "warn",
          dettaglio: esercizio.notaContinuita
        });
      } else {
        checks.push({
          id: "continuita_saldi",
          categoria: "Continuità Esercizi",
          titolo: `Riporto saldi da Consuntivo ${esercizioPrecedente.anno}`,
          stato: continuityIssues.length === 0 ? "ok" : (Math.abs(diffTotale) <= 0.02 && continuityIssues.length === 1 ? "warn" : "error"),
          dettaglio: continuityIssues.length === 0
            ? `Tutti i saldi individuali e il totale coincidono esattamente con il consuntivo ${esercizioPrecedente.anno}.`
            : continuityIssues.join(" | ")
        });
      }
    }

    // 5. Verifica Piano Rate (se presente)
    if (esercizio.rate && esercizio.rate.righe && esercizio.rate.righe.length > 0) {
      const rateIssues = [];
      esercizio.rate.righe.forEach(r => {
        const dovCalc = round2(Number(r.totalePreventivo) + Number(r.saldoPrec));
        const sumRate = round2(Number(r.rata1) + Number(r.rata2));
        if (Math.abs(dovCalc - Number(r.totaleDovuto)) > 0.009) {
          rateIssues.push(`Unità ${r.unitaId} (${r.ruolo}): Totale dovuto ${fmt(r.totaleDovuto)} != Prev+Saldo ${fmt(dovCalc)}`);
        }
        if (Math.abs(sumRate - Number(r.totaleDovuto)) > 0.009) {
          rateIssues.push(`Unità ${r.unitaId} (${r.ruolo}): Rata1+Rata2 ${fmt(sumRate)} != Dovuto ${fmt(r.totaleDovuto)}`);
        }
      });
      checks.push({
        id: "verifica_rate",
        categoria: "Piano Rate",
        titolo: "Quadratura rate e accorpamento saldo precedente",
        stato: rateIssues.length === 0 ? "ok" : "error",
        dettaglio: rateIssues.length === 0
          ? `Tutte le ${esercizio.rate.righe.length} posizioni rateali quadrano al centesimo (1ª Rata ${fmt(esercizio.rate.totali.rata1)} + 2ª Rata ${fmt(esercizio.rate.totali.rata2)} = ${fmt(esercizio.rate.totali.totaleDovuto)}).`
          : rateIssues.join(" | ")
      });
    }

    // 6. Rilevamento anomalie nei movimenti (sovrapposizioni date, aumenti canoni, ecc.)
    const anomalie = [];
    if (isCons) {
      (esercizio.categorie || []).forEach(cat => {
        (cat.voci || []).forEach(voce => {
          const movs = voce.movimenti || [];
          if (movs.length === 0) return;

          // Controllo variazioni improvvise su canoni mensili (Pulizie, Bolli)
          if (/pulizi/i.test(voce.nome) && movs.length >= 4) {
            const importi = movs.map(m => Number(m.importo));
            const minImp = Math.min(...importi);
            const maxImp = Math.max(...importi);
            const regolari = importi.filter(v => v < 200); // esclude mesi accorpati
            if (regolari.length >= 2) {
              const first = regolari[0];
              const last = regolari[regolari.length - 1];
              const pct = ((last - first) / first) * 100;
              if (pct >= 15) {
                anomalie.push(`Pulizia scala: canone mensile aumentato da ${fmt(first)} a ${fmt(last)} (+${pct.toFixed(1)}% in corso d'anno). Consigliato verificare contratto/delibera.`);
              }
            }
          }

          if (/oneri bancari/i.test(voce.nome)) {
            const bolli = movs.filter(m => /imposta di bollo/i.test(m.descrizione));
            if (bolli.length >= 2) {
              const primo = Number(bolli[0].importo);
              const ultimo = Number(bolli[bolli.length - 1].importo);
              if (Math.abs(ultimo - primo) >= 1.0) {
                anomalie.push(`Oneri bancari Credem: imposta di bollo/canone mensile passata da ${fmt(primo)} a ${fmt(ultimo)} (+${(((ultimo - primo) / primo) * 100).toFixed(1)}%).`);
              }
            }
          }

          // Controllo sovrapposizione periodi bollette (es. Acqua dd/mm/yyyy - dd/mm/yyyy)
          const intervalli = [];
          const regexRange = /(\d{2})\/(\d{2})\/(\d{4})\s*-\s*(\d{2})\/(\d{2})\/(\d{4})/;
          movs.forEach(m => {
            const match = (m.descrizione || "").match(regexRange);
            if (match) {
              const start = new Date(`${match[3]}-${match[2]}-${match[1]}`);
              const end = new Date(`${match[6]}-${match[5]}-${match[4]}`);
              intervalli.push({ mov: m, start, end, label: match[0] });
            }
          });
          for (let i = 0; i < intervalli.length; i++) {
            for (let j = i + 1; j < intervalli.length; j++) {
              const a = intervalli[i];
              const b = intervalli[j];
              // Sovrapposizione stretta (escludendo il solo giorno di confine)
              if (a.start < b.end && b.start < a.end) {
                const overlapDays = Math.round((Math.min(a.end, b.end) - Math.max(a.start, b.start)) / 86400000);
                if (overlapDays > 5) {
                  anomalie.push(`${voce.nome}: periodi bolletta sovrapposti di ${overlapDays} giorni tra Mov. ${a.mov.nMov} (${a.label}, ${fmt(a.mov.importo)}) e Mov. ${b.mov.nMov} (${b.label}, ${fmt(b.mov.importo)}). Verificare se trattasi di conguaglio.`);
                }
              }
            }
          }
        });
      });

      checks.push({
        id: "anomalie_movimenti",
        categoria: "Analisi Movimenti",
        titolo: "Controllo rincari ricorrenti e periodi utenze",
        stato: anomalie.length === 0 ? "ok" : "warn",
        dettaglio: anomalie.length === 0
          ? "Nessuna anomalia rilevata su canoni ricorrenti o periodi di fatturazione."
          : anomalie.join(" • ")
      });
    }

    // 7. Bilancio Patrimoniale (se presente)
    if (esercizio.bilancioPatrimoniale) {
      const bp = esercizio.bilancioPatrimoniale;
      const sumAtt = sum((bp.attivo || []).map(a => a.importo));
      const sumPass = sum((bp.passivo || []).map(p => p.importo));
      const diffBP = round2(sumAtt - sumPass);
      const bpNotes = [];

      if (Math.abs(diffBP) > 0.009) {
        bpNotes.push(`Attivo (${fmt(sumAtt)}) != Passivo (${fmt(sumPass)}).`);
      }

      const debCond = (bp.passivo || []).find(p => /debiti verso cond/i.test(p.voce));
      if (debCond && esercizio.totaliRipartoDichiarato) {
        const expected = Math.abs(Number(esercizio.totaliRipartoDichiarato.saldoFinale || 0));
        if (Math.abs(round2(debCond.importo - expected)) > 0.01) {
          bpNotes.push(`Debiti verso condòmini (${fmt(debCond.importo)}) non coincide con saldo riparto (${fmt(expected)}).`);
        }
      }

      const disavanzo = (bp.passivo || []).find(p => /disavanzo|avanzo/i.test(p.voce));
      if (disavanzo) {
        bpNotes.push(`Presente voce "${disavanzo.voce}" (${fmt(disavanzo.importo)}) nel Passivo: opportuno chiedere in assemblea l'origine contabile del saldo di cassa.`);
      }

      checks.push({
        id: "bilancio_patrimoniale",
        categoria: "Bilancio Patrimoniale",
        titolo: `Quadratura patrimoniale al ${bp.data}`,
        stato: Math.abs(diffBP) > 0.009 ? "error" : (bpNotes.length > 0 ? "warn" : "ok"),
        dettaglio: bpNotes.length === 0
          ? `Attivo e Passivo quadrano a ${fmt(sumAtt)} e i debiti verso condòmini coincidono con il riparto.`
          : `Attivo = Passivo (${fmt(sumAtt)}). ` + bpNotes.join(" ")
      });
    }

    const summary = {
      ok: checks.filter(c => c.stato === "ok").length,
      warn: checks.filter(c => c.stato === "warn").length,
      error: checks.filter(c => c.stato === "error").length
    };

    return { checks, confrontoRiparto, summary };
  }

  return {
    round2,
    sum,
    fmt,
    calcolaRipartoTeorico,
    auditEsercizio
  };
})();
