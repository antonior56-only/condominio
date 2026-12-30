/**
 * Controller principale CondoCheck — Condominio TERMINAL
 * Build Pubblica GDPR Anonimizzata con sblocco Area Condòmini (AES-256-CBC / PBKDF2)
 */
(function () {
  const STORAGE_DATA_KEY = "condocheck_terminal_data_v7";
  const STORAGE_PREFS_KEY = "condocheck_terminal_prefs_v2";

  let appData = null;
  let unlockedData = null; // Decifrato solo in memoria tramite password

  let state = {
    activeTab: "panoramica",
    civico: "ALL",
    esercizioId: "2025-2026-ord",
    unitaId: "ALL",
    searchQuery: "",
    filterTabella: "ALL",
    filterFornitore: "ALL",
    simLavoro: {
      descrizione: "Manutenzione straordinaria (es. tinteggiatura / cancello)",
      importo: 5000,
      tabellaId: "prop_generali",
      rate: 4,
      detrazionePct: 50
    },
    quorumTipo: "straord",
    recurringSelected: ["assicurazione", "pulizia", "amministrazione", "energia"],
    recurringMode: "eur",
    recurringSort: "peso",
    // Stato presenze/voti per le 9 teste (G1..G9)
    quorumVoti: {
      G1: { presenza: "presente", voto: "fav" },
      G2: { presenza: "presente", voto: "fav" },
      G3: { presenza: "presente", voto: "fav" },
      G4: { presenza: "delega", voto: "fav" },
      G5: { presenza: "presente", voto: "contr" },
      G6: { presenza: "presente", voto: "fav" },
      G7: { presenza: "assente", voto: "ast" },
      G8: { presenza: "assente", voto: "ast" },
      G9: { presenza: "presente", voto: "fav" }
    }
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmt(n) {
    if (n === null || n === undefined || isNaN(n)) return "—";
    return Number(n).toLocaleString("it-IT", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + " €";
  }

  function fmtSigned(n) {
    if (n === null || n === undefined || isNaN(n)) return "—";
    const num = Number(n);
    return (num > 0 ? "+" : "") + fmt(num);
  }

  function displayName(unitaId, ruolo, fallbackName) {
    if (unlockedData && unlockedData.unita && unlockedData.unita[unitaId]) {
      const entry = unlockedData.unita[unitaId];
      if (ruolo === "I" && entry.inquilino) return entry.inquilino;
      return entry.proprietario;
    }
    return fallbackName || `Unità ${unitaId}${ruolo ? ` (${ruolo})` : ""}`;
  }

  function getIban() {
    return (unlockedData && unlockedData.iban) ? unlockedData.iban : appData.condominio.iban;
  }

  function getMovInfo(m) {
    if (unlockedData && unlockedData.movimentiPatch && unlockedData.movimentiPatch[m.nMov]) {
      const p = unlockedData.movimentiPatch[m.nMov];
      return { fornitore: p.fornitore || m.fornitore, descrizione: p.descrizione || m.descrizione };
    }
    return { fornitore: m.fornitore, descrizione: m.descrizione };
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 3400);
  }

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_DATA_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.esercizi) && parsed.esercizi.length > 0) {
          if (!Array.isArray(parsed.scadenzario)) {
            parsed.scadenzario = JSON.parse(JSON.stringify(window.CONDO_INITIAL_DATA.scadenzario));
          }
          if (!Array.isArray(parsed.contattiAmministratore)) {
            parsed.contattiAmministratore = JSON.parse(JSON.stringify(window.CONDO_INITIAL_DATA.contattiAmministratore));
            parsed.condominio = Object.assign({}, window.CONDO_INITIAL_DATA.condominio, parsed.condominio || {});
          }
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Errore lettura localStorage, uso dati iniziali:", e);
    }
    return JSON.parse(JSON.stringify(window.CONDO_INITIAL_DATA));
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(appData));
    } catch (_) {
      showToast("Impossibile salvare nel browser (spazio esaurito). Usa Esporta JSON.");
    }
  }

  function loadPrefs() {
    try {
      const saved = localStorage.getItem(STORAGE_PREFS_KEY);
      if (saved) {
        const p = JSON.parse(saved);
        if (p.civico && ["ALL", "44", "46"].includes(p.civico)) state.civico = p.civico;
        if (p.unitaId) state.unitaId = p.unitaId;
        if (p.esercizioId && appData.esercizi.some(e => e.id === p.esercizioId)) {
          state.esercizioId = p.esercizioId;
        }
      }
    } catch (_) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_PREFS_KEY, JSON.stringify({
        civico: state.civico,
        unitaId: state.unitaId,
        esercizioId: state.esercizioId
      }));
    } catch (_) {}
  }

  function getFilteredUnits() {
    return (appData.unita || []).filter(u => state.civico === "ALL" || u.civico === state.civico);
  }

  function getFilteredUnitIds() {
    return new Set(getFilteredUnits().map(u => u.id));
  }

  function isTabellaForCivico(tabellaId, civico) {
    if (!civico || civico === "ALL") return true;
    if (civico === "44") return !String(tabellaId).includes("civ46");
    if (civico === "46") return !String(tabellaId).includes("civ44");
    return true;
  }

  function getScopeMultiplierForTable(es, tabellaId) {
    if (state.unitaId === "ALL" && state.civico === "ALL") return 1;
    const overrides = (es && es.millesimiOverride) || {};
    function getMill(u) {
      if (overrides[tabellaId] && overrides[tabellaId][u.id] !== undefined) {
        return Number(overrides[tabellaId][u.id]);
      }
      return Number((u.millesimi && u.millesimi[tabellaId]) || 0);
    }
    const totalBase = (appData.unita || []).reduce((acc, u) => acc + getMill(u), 0);
    if (totalBase <= 0) return 0;
    const targets = state.unitaId !== "ALL"
      ? (appData.unita || []).filter(u => u.id === state.unitaId)
      : getFilteredUnits();
    const sumTarget = targets.reduce((acc, u) => acc + getMill(u), 0);
    return sumTarget / totalBase;
  }

  function getScopeLabel() {
    if (state.unitaId !== "ALL") return `Unità ${state.unitaId}`;
    if (state.civico !== "ALL") return `Civ. ${state.civico}`;
    return "Condominio";
  }

  function getCurrentEsercizio() {
    return appData.esercizi.find(e => e.id === state.esercizioId) || appData.esercizi[0];
  }

  function getPreviousEsercizio(curr) {
    const startYear = parseInt((curr.anno || "").split("-")[0], 10);
    if (isNaN(startYear)) return null;
    const prevAnno = `${startYear - 1}-${startYear}`;
    return appData.esercizi.find(e => e.anno === prevAnno && e.tipo === "consuntivo") || null;
  }

  function updateLockButton() {
    const btn = document.getElementById("btn-privacy-lock");
    if (!btn) return;
    if (unlockedData) {
      btn.classList.add("unlocked");
      btn.innerHTML = "🔓 Area Sbloccata (Blocca)";
    } else {
      btn.classList.remove("unlocked");
      btn.innerHTML = "🔒 Area Condòmini";
    }
  }

  function populateHeaderSelectors() {
    const selCiv = document.getElementById("select-civico");
    if (selCiv) selCiv.value = state.civico;

    const selEs = document.getElementById("select-esercizio");
    const sorted = [...appData.esercizi].sort((a, b) => b.anno.localeCompare(a.anno));
    selEs.innerHTML = sorted.map(e => {
      const tag = e.tipo === "consuntivo" ? "Cons." : "Prev.";
      const gest = e.gestione && e.gestione !== "Ordinaria" ? ` ${e.gestione}` : "";
      return `<option value="${esc(e.id)}" ${e.id === state.esercizioId ? "selected" : ""}>${esc(e.anno)} · ${tag}${esc(gest)}</option>`;
    }).join("");

    const unitsVisible = getFilteredUnits();
    if (state.unitaId !== "ALL" && !unitsVisible.some(u => u.id === state.unitaId)) {
      state.unitaId = "ALL";
    }

    const selUn = document.getElementById("select-unita");
    const allLabel = state.civico === "ALL" ? "Tutte (Condominio)" : `Tutte (Civ. ${state.civico})`;
    const opts = [`<option value="ALL" ${state.unitaId === "ALL" ? "selected" : ""}>${esc(allLabel)}</option>`];
    function shortSurname(fullName) {
      if (!fullName) return "";
      const parts = fullName.trim().split(/\s+/);
      if (parts.length >= 2 && /^(DE|DEL|DELLA|DI|DA|LA|LO)$/i.test(parts[0])) {
        return `${parts[0]} ${parts[1]}`;
      }
      return parts[0];
    }

    unitsVisible.forEach(u => {
      const propName = displayName(u.id, "P", u.proprietario);
      const inqName = u.inquilino ? displayName(u.id, "I", u.inquilino) : null;
      const shortProp = shortSurname(propName);
      const shortInq = inqName ? shortSurname(inqName) : null;
      const label = unlockedData
        ? `U.${u.codice} — ${shortProp}${shortInq ? ` / ${shortInq}` : ""}`
        : `Unità ${u.codice} (Civ.${u.civico}${u.inquilino ? " P/I" : ""})`;
      opts.push(`<option value="${esc(u.id)}" ${state.unitaId === u.id ? "selected" : ""}>${esc(label)}</option>`);
    });
    selUn.innerHTML = opts.join("");
    updateLockButton();
  }

  function updateAuditBadge(auditRes) {
    const badge = document.getElementById("nav-audit-badge");
    if (!badge) return;
    if (auditRes.summary.error > 0) {
      badge.className = "badge-count badge-err";
      badge.textContent = `${auditRes.summary.error} ${auditRes.summary.error === 1 ? "errore" : "errori"}`;
    } else if (auditRes.summary.warn > 0) {
      badge.className = "badge-count badge-warn";
      badge.textContent = `${auditRes.summary.warn} ${auditRes.summary.warn === 1 ? "avviso" : "avvisi"}`;
    } else {
      badge.className = "badge-count badge-ok";
      badge.textContent = "OK";
    }
  }

  function daysUntil(dateStr) {
    const target = new Date(dateStr + "T00:00:00");
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return Math.round((target - now) / 86400000);
  }

  function getFilteredScadenzario() {
    const list = appData.scadenzario || [];
    if (state.civico === "ALL") return list;
    return list.filter(s => {
      const c = String(s.civico || "Tutti").toLowerCase();
      return c.includes("tutti") || c.includes(state.civico);
    });
  }

  function updateScadenzarioBadge() {
    const badge = document.getElementById("nav-scad-badge");
    if (!badge) return;
    const list = getFilteredScadenzario();
    const scaduti = list.filter(s => daysUntil(s.prossimaScadenza) < 0).length;
    const imminenti = list.filter(s => {
      const d = daysUntil(s.prossimaScadenza);
      return d >= 0 && d <= 60;
    }).length;

    if (scaduti > 0) {
      badge.className = "badge-count badge-err";
      badge.textContent = `${scaduti} scad.`;
    } else if (imminenti > 0) {
      badge.className = "badge-count badge-warn";
      badge.textContent = `${imminenti} vicin${imminenti === 1 ? "a" : "e"}`;
    } else {
      badge.className = "badge-count badge-ok";
      badge.textContent = `${list.length}`;
    }
  }

  function getCurrentRateEsercizio() {
    const withRate = appData.esercizi.filter(e => e.rate && e.rate.scadenze && e.rate.righe);
    if (withRate.length === 0) return null;
    return [...withRate].sort((a, b) => b.anno.localeCompare(a.anno))[0];
  }

  function formatItDate(iso) {
    if (!iso || !iso.includes("-")) return iso || "";
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  }

  function buildRateScadenzeBanner() {
    const esRate = getCurrentRateEsercizio();
    if (!esRate) return "";

    const scadenze = esRate.rate.scadenze || [];
    const civIds = getFilteredUnitIds();
    const righe = state.unitaId !== "ALL"
      ? esRate.rate.righe.filter(r => r.unitaId === state.unitaId)
      : esRate.rate.righe.filter(r => civIds.has(r.unitaId));

    const totR1 = CondoAudit.sum(righe.map(r => r.rata1));
    const totR2 = CondoAudit.sum(righe.map(r => r.rata2));
    const importi = [totR1, totR2];

    let nextIdx = scadenze.findIndex(s => daysUntil(s.data) >= 0);
    const titleScope = state.unitaId !== "ALL"
      ? `Unità ${esc(state.unitaId)}`
      : (state.civico !== "ALL" ? `Subtotale Civ. ${esc(state.civico)}` : "Totale Condominio");

    return `
      <div class="rate-banner">
        <div class="rate-banner-head">
          <div>
            <h3>Scadenze Rate Esercizio Corrente (${esc(esRate.anno)}) — ${titleScope}</h3>
            <div class="text-muted" style="font-size:12px">
              ${state.unitaId !== "ALL" ? `Importi calcolati per la tua unità su ${esc(appData.condominio.banca)}` : `Seleziona la tua unità in alto per vedere l'importo esatto da versare`}
            </div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap" class="no-print">
            ${unlockedData
              ? `<button type="button" class="btn btn-sm" id="btn-copy-iban">Copia IBAN</button>`
              : `<button type="button" class="btn btn-sm" id="btn-unlock-from-rate">🔒 Sblocca IBAN</button>`}
          </div>
        </div>
        <div class="rate-pills-grid">
          ${scadenze.map((s, idx) => {
            const d = daysUntil(s.data);
            const isPast = d < 0;
            const isNext = idx === nextIdx;
            const isUrgent = isNext && d <= 30;
            const cardCls = isUrgent ? "urgent" : (isNext ? "next" : (isPast ? "past" : ""));
            const badgeCls = isPast ? "badge-ok" : (isUrgent ? "badge-warn" : "badge-info");
            const badgeTxt = isPast
              ? `Scaduta (${Math.abs(d)} gg fa)`
              : (d === 0 ? "SCADE OGGI" : (isNext ? `PROSSIMA · tra ${d} gg` : `Tra ${d} gg`));
            const imp = importi[idx] ?? 0;
            return `
              <div class="rate-pill-card ${cardCls}">
                <div>
                  <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;flex-wrap:wrap">
                    <strong style="font-size:13.5px">${s.numero}ª Rata · ${esc(formatItDate(s.data))}</strong>
                    <span class="badge-count ${badgeCls}">${esc(badgeTxt)}</span>
                  </div>
                  <div class="text-muted" style="font-size:12px">${esc(s.nota || `${s.percentuale}% del preventivo`)}</div>
                </div>
                <div class="rate-pill-amount ${imp <= 0 ? "text-ok" : ""}">
                  ${imp <= 0 ? (imp < 0 ? `${fmt(imp)} (a credito)` : "0,00 €") : fmt(imp)}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  // ==================== TAB 1: PANORAMICA & CASSA ====================
  function renderPanoramica(es, auditRes) {
    const el = document.getElementById("tab-panoramica");
    const isCons = es.tipo === "consuntivo";
    const totPrincipale = isCons ? es.totaleConsuntivo : es.totalePreventivo;
    const scostamento = isCons ? CondoAudit.round2((es.totalePreventivo || 0) - (es.totaleConsuntivo || 0)) : null;

    let unitBannerHtml = "";
    let unitKpiHtml = "";
    const civIds = getFilteredUnitIds();

    if (state.unitaId !== "ALL") {
      const u = appData.unita.find(x => x.id === state.unitaId);
      const righeUnit = (es.ripartoDichiarato || []).filter(r => r.unitaId === state.unitaId);
      const rateUnit = es.rate ? (es.rate.righe || []).filter(r => r.unitaId === state.unitaId) : [];

      const totQuota = CondoAudit.sum(righeUnit.map(r => r.totaleUnita));
      const totSaldoPrec = CondoAudit.sum(righeUnit.map(r => r.saldoPrec));
      const totAnticipi = CondoAudit.sum(righeUnit.map(r => r.anticipiPagati));
      const totSaldoFin = CondoAudit.sum(righeUnit.map(r => r.saldoFinale));

      unitBannerHtml = `
        <div class="unit-banner">
          <div>
            <h2>Unità ${esc(u.codice)} · Civico ${esc(u.civico)} — ${esc(displayName(u.id, "P", u.proprietario))}${u.inquilino ? ` / Inquilino: ${esc(displayName(u.id, "I", u.inquilino))}` : ""}</h2>
            <p>Millesimi Prop. Generali: <strong>${u.millesimi.prop_generali}</strong> · Parti Uguali: <strong>${u.millesimi.parti_uguali}/9</strong> · ${u.civico === "44" ? `Scala Civ. 44: <strong>${u.millesimi.scala_civ44}</strong>` : `Gest. Civ. 46: <strong>${u.millesimi.gest_civ46}</strong> · Scala Civ. 46: <strong>${u.millesimi.scala_civ46}</strong>`}</p>
          </div>
          <button class="btn btn-sm" id="btn-reset-unit">Mostra tutto</button>
        </div>
      `;

      unitKpiHtml = `
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Quota ${isCons ? "Consuntivo" : "Preventivo"} Unità ${esc(u.codice)}</div>
            <div class="kpi-value">${fmt(totQuota)}</div>
            <div class="kpi-sub">${((totQuota / (totPrincipale || 1)) * 100).toFixed(1)}% del totale condominio</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Saldo Esercizio Precedente</div>
            <div class="kpi-value ${totSaldoPrec < 0 ? "text-ok" : (totSaldoPrec > 0 ? "text-warn" : "")}">${fmtSigned(totSaldoPrec)}</div>
            <div class="kpi-sub">${totSaldoPrec < 0 ? "Credito a tuo favore" : (totSaldoPrec > 0 ? "Residuo da versare" : "In pari")}</div>
          </div>
          ${isCons ? `
          <div class="kpi-card">
            <div class="kpi-label">Anticipi Versati</div>
            <div class="kpi-value">${fmt(totAnticipi)}</div>
            <div class="kpi-sub">Versamenti registrati nell'esercizio</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Saldo Finale Consuntivo</div>
            <div class="kpi-value ${totSaldoFin <= 0 ? "text-ok" : "text-err"}">${fmtSigned(totSaldoFin)}</div>
            <div class="kpi-sub">${totSaldoFin < 0 ? "A credito (riportato)" : (totSaldoFin > 0 ? "A debito" : "Saldo zero")}</div>
          </div>` : `
          <div class="kpi-card">
            <div class="kpi-label">Totale Netto Dovuto</div>
            <div class="kpi-value">${fmt(totSaldoFin)}</div>
            <div class="kpi-sub">Preventivo + Saldo Precedente</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Scadenze Rate ${esc(es.anno)}</div>
            <div class="kpi-value" style="font-size:18px">${rateUnit.length ? `R1: ${fmt(CondoAudit.sum(rateUnit.map(r => r.rata1)))} · R2: ${fmt(CondoAudit.sum(rateUnit.map(r => r.rata2)))}` : "—"}</div>
            <div class="kpi-sub">${es.rate ? `${formatItDate(es.rate.scadenze?.[0]?.data)} e ${formatItDate(es.rate.scadenze?.[1]?.data)}` : ""}</div>
          </div>`}
        </div>
      `;
    } else if (state.civico !== "ALL") {
      const civUnits = getFilteredUnits();
      const sumMillGen = civUnits.reduce((a, u) => a + (u.millesimi.prop_generali || 0), 0);
      const righeCiv = (es.ripartoDichiarato || []).filter(r => civIds.has(r.unitaId));
      const totCiv = CondoAudit.sum(righeCiv.map(r => r.totaleUnita));
      const saldoPrecCiv = CondoAudit.sum(righeCiv.map(r => r.saldoPrec));
      const anticipiCiv = CondoAudit.sum(righeCiv.map(r => r.anticipiPagati));
      const saldoFinCiv = CondoAudit.sum(righeCiv.map(r => r.saldoFinale));

      unitBannerHtml = `
        <div class="unit-banner">
          <div>
            <h2>Vista Civico ${esc(state.civico)} — ${civUnits.length} unità (${sumMillGen}/1000 generali)</h2>
            <p>Include le spese esclusive del <strong>Civ. ${esc(state.civico)}</strong> più la quota millesimale sulle spese comuni generali.</p>
          </div>
          <button class="btn btn-sm" id="btn-reset-civico">Mostra entrambi i civici</button>
        </div>
      `;

      unitKpiHtml = `
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Totale ${isCons ? "Consuntivo" : "Preventivo"} Civ. ${esc(state.civico)}</div>
            <div class="kpi-value">${fmt(totCiv)}</div>
            <div class="kpi-sub">${((totCiv / (totPrincipale || 1)) * 100).toFixed(1)}% del totale condominio (${fmt(totPrincipale)})</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Saldo Prec. Civ. ${esc(state.civico)}</div>
            <div class="kpi-value ${saldoPrecCiv < 0 ? "text-ok" : (saldoPrecCiv > 0 ? "text-warn" : "")}">${fmtSigned(saldoPrecCiv)}</div>
            <div class="kpi-sub">Somma saldi iniziali del civico</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">${isCons ? `Anticipi Versati Civ. ${esc(state.civico)}` : `Netto Dovuto Civ. ${esc(state.civico)}`}</div>
            <div class="kpi-value">${isCons ? fmt(anticipiCiv) : fmt(saldoFinCiv)}</div>
            <div class="kpi-sub">${isCons ? `Saldo finale: ${fmtSigned(saldoFinCiv)}` : "Preventivo + Saldo Precedente"}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Stato Verifica Contabile</div>
            <div class="kpi-value ${auditRes.summary.error > 0 ? "text-err" : (auditRes.summary.warn > 0 ? "text-warn" : "text-ok")}">
              ${auditRes.summary.error > 0 ? `${auditRes.summary.error} Errori` : (auditRes.summary.warn > 0 ? `${auditRes.summary.warn} ${auditRes.summary.warn === 1 ? "Avviso" : "Avvisi"}` : "Tutto Quadra")}
            </div>
            <div class="kpi-sub">${auditRes.summary.ok} controlli OK · <a href="#" id="link-goto-audit" style="color:var(--primary);font-weight:600">Vedi dettagli →</a></div>
          </div>
        </div>
      `;
    }

    const condKpiHtml = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">${isCons ? "Totale Consuntivo Gestione" : "Totale Preventivo Gestione"}</div>
          <div class="kpi-value">${fmt(totPrincipale)}</div>
          <div class="kpi-sub">Periodo: ${esc(es.dal)} → ${esc(es.al)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${isCons ? "Risparmio vs Preventivo" : "Saldo Precedente Riportato"}</div>
          <div class="kpi-value ${isCons ? (scostamento >= 0 ? "text-ok" : "text-err") : "text-ok"}">${isCons ? fmtSigned(scostamento) : fmtSigned(es.totaliRipartoDichiarato?.saldoPrec)}</div>
          <div class="kpi-sub">${isCons ? `Su preventivo di ${fmt(es.totalePreventivo)}` : `Totale netto da incassare: ${fmt(es.totaliRipartoDichiarato?.saldoFinale)}`}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Stato Verifica Contabile</div>
          <div class="kpi-value ${auditRes.summary.error > 0 ? "text-err" : (auditRes.summary.warn > 0 ? "text-warn" : "text-ok")}">
            ${auditRes.summary.error > 0 ? `${auditRes.summary.error} Errori` : (auditRes.summary.warn > 0 ? `${auditRes.summary.warn} ${auditRes.summary.warn === 1 ? "Avviso" : "Avvisi"}` : "Tutto Quadra")}
          </div>
          <div class="kpi-sub">${auditRes.summary.ok} controlli OK · <a href="#" id="link-goto-audit" style="color:var(--primary);font-weight:600">Vedi dettagli →</a></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Esercizi in Archivio</div>
          <div class="kpi-value">${appData.esercizi.length}</div>
          <div class="kpi-sub">${(() => {
            const anni = [...appData.esercizi].map(x => x.anno).sort();
            return `Dal ${esc(anni[0])} al ${esc(anni[anni.length - 1])}`;
          })()} · <a href="#" id="link-goto-gestione" style="color:var(--primary);font-weight:600">+ Aggiungi anni</a></div>
        </div>
      </div>
    `;

    let rateCardHtml = "";
    if (es.rate && es.rate.righe) {
      const s0 = es.rate.scadenze?.[0];
      const s1 = es.rate.scadenze?.[1];
      const d0 = s0 ? daysUntil(s0.data) : -1;
      const d1 = s1 ? daysUntil(s1.data) : -1;
      const nextCol = d0 >= 0 ? 1 : (d1 >= 0 ? 2 : 0);

      const righeRateVis = es.rate.righe.filter(r => civIds.has(r.unitaId));
      const totRatePrev = CondoAudit.sum(righeRateVis.map(r => r.totalePreventivo));
      const totRateSaldo = CondoAudit.sum(righeRateVis.map(r => r.saldoPrec));
      const totRateDov = CondoAudit.sum(righeRateVis.map(r => r.totaleDovuto));
      const totRate1 = CondoAudit.sum(righeRateVis.map(r => r.rata1));
      const totRate2 = CondoAudit.sum(righeRateVis.map(r => r.rata2));

      rateCardHtml = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Piano Rate ${esc(es.anno)}${state.civico !== "ALL" ? ` — Civ. ${esc(state.civico)}` : ""} &amp; Coordinate Bancarie</h3>
              <p class="card-desc">Banca: <strong>${esc(appData.condominio.banca)}</strong> · IBAN: <code>${esc(getIban())}</code> ${!unlockedData ? `<span class="text-muted">(sblocca Area Condòmini per IBAN completo)</span>` : ""}</p>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Unità</th>
                  <th>Condomino</th>
                  <th class="num">Preventivo</th>
                  <th class="num">Saldo Prec.</th>
                  <th class="num">Totale Dovuto</th>
                  <th class="num ${nextCol === 1 ? "col-next-rata" : ""}">1ª Rata (${esc(formatItDate(s0?.data || ""))}) ${nextCol === 1 ? `<span class="badge-count badge-info">PROSSIMA</span>` : ""}</th>
                  <th class="num ${nextCol === 2 ? "col-next-rata" : ""}">2ª Rata (${esc(formatItDate(s1?.data || ""))}) ${nextCol === 2 ? `<span class="badge-count badge-info">PROSSIMA</span>` : ""}</th>
                </tr>
              </thead>
              <tbody>
                ${righeRateVis.map(r => `
                  <tr class="${r.unitaId === state.unitaId ? "row-highlight" : ""}">
                    <td><strong>${esc(r.unitaId)}</strong> <span class="badge-count badge-info">${esc(r.ruolo)}</span></td>
                    <td>${esc(displayName(r.unitaId, r.ruolo, r.nome))}</td>
                    <td class="num">${fmt(r.totalePreventivo)}</td>
                    <td class="num ${r.saldoPrec < 0 ? "text-ok" : ""}">${fmtSigned(r.saldoPrec)}</td>
                    <td class="num"><strong>${fmt(r.totaleDovuto)}</strong></td>
                    <td class="num ${nextCol === 1 ? "col-next-rata" : ""}">${fmt(r.rata1)}</td>
                    <td class="num ${nextCol === 2 ? "col-next-rata" : ""}">${fmt(r.rata2)}</td>
                  </tr>
                `).join("")}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="2">${state.civico !== "ALL" ? `Subtotale Civ. ${esc(state.civico)}` : "Totale Condominio"}</td>
                  <td class="num">${fmt(totRatePrev)}</td>
                  <td class="num">${fmtSigned(totRateSaldo)}</td>
                  <td class="num">${fmt(totRateDov)}</td>
                  <td class="num ${nextCol === 1 ? "col-next-rata" : ""}">${fmt(totRate1)}</td>
                  <td class="num ${nextCol === 2 ? "col-next-rata" : ""}">${fmt(totRate2)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      `;
    }

    // Sezione Cassa vs Competenza & Riconciliazione Bancaria (Art. 1130-bis c.c.)
    const esCons25 = appData.esercizi.find(e => e.bilancioPatrimoniale);
    const esPrev26 = appData.esercizi.find(e => e.rate && e.rate.totali);
    let cassaCardHtml = "";
    if (esCons25 && esCons25.bilancioPatrimoniale) {
      const bp = esCons25.bilancioPatrimoniale;
      const saldoCC = (bp.attivo.find(a => /c\/c/i.test(a.voce)) || { importo: 0 }).importo;
      const debForn = (bp.passivo.find(p => /fornitori/i.test(p.voce)) || { importo: 0 }).importo;
      const debCond = (bp.passivo.find(p => /cond/i.test(p.voce)) || { importo: 0 }).importo;
      const impegniReali = CondoAudit.round2(debForn + debCond);
      const avanzoNetto = CondoAudit.round2(bp.totaleAttivo - impegniReali);

      cassaCardHtml = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Cassa vs Competenza &amp; Riconciliazione Bancaria (Art. 1130-bis c.c.)</h3>
              <p class="card-desc">Situazione di cassa al ${esc(bp.data)} e previsione mensile della liquidità sul conto Credem per l'esercizio 2026/27.</p>
            </div>
          </div>

          <div class="recon-grid">
            <div class="recon-box">
              <div class="recon-lbl">Disponibilità Attivo (Cassa)</div>
              <div class="recon-val">${fmt(bp.totaleAttivo)}</div>
              <div class="recon-sub">C/C Credem ${fmt(saldoCC)} + Crediti forn. ${fmt(bp.totaleAttivo - saldoCC)}</div>
            </div>
            <div class="recon-box">
              <div class="recon-lbl">Impegni Effettivi (Passivo)</div>
              <div class="recon-val">${fmt(impegniReali)}</div>
              <div class="recon-sub">Fatture da pagare ${fmt(debForn)} + Crediti condòmini ${fmt(debCond)}</div>
            </div>
            <div class="recon-box highlight">
              <div class="recon-lbl">Avanzo Netto di Cassa Reale</div>
              <div class="recon-val text-ok">${fmtSigned(avanzoNetto)}</div>
              <div class="recon-sub">282,78 € ("Disavanzo cassa") + 50,00 € vendita tosaerba</div>
            </div>
            <div class="recon-box">
              <div class="recon-lbl">Incasso Rate 2025/26</div>
              <div class="recon-val text-ok">100%</div>
              <div class="recon-sub">${fmt(esCons25.totaliRipartoDichiarato.anticipiPagati)} incassati · Morosità 0,00 €</div>
            </div>
          </div>

          <div class="grid-2" style="margin-bottom:14px">
            <div class="table-wrap">
              <table>
                <thead><tr><th>Bilancio Patrimoniale — Attivo (${esc(bp.data)})</th><th class="num">Importo</th></tr></thead>
                <tbody>
                  ${bp.attivo.map(a => `<tr><td>${esc(a.voce)}</td><td class="num">${fmt(a.importo)}</td></tr>`).join("")}
                </tbody>
                <tfoot><tr><td>Totale Attivo</td><td class="num">${fmt(bp.totaleAttivo)}</td></tr></tfoot>
              </table>
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Bilancio Patrimoniale — Passivo (${esc(bp.data)})</th><th class="num">Importo</th></tr></thead>
                <tbody>
                  ${bp.passivo.map(p => `<tr><td>${esc(p.voce)}</td><td class="num">${fmt(p.importo)}</td></tr>`).join("")}
                </tbody>
                <tfoot><tr><td>Totale Passivo</td><td class="num">${fmt(bp.totalePassivo)}</td></tr></tfoot>
              </table>
            </div>
          </div>

          <div>
            <h4 style="margin:6px 0 4px;font-size:14px">Calendario Flussi di Cassa Stimati 2026/2027 (Entrate Rate vs Uscite Ricorrenti)</h4>
            <p class="card-desc" style="margin-bottom:10px">Simula l'andamento del saldo c/c partendo da ${fmt(saldoCC)} con pagamento dei ${fmt(debForn)} di fatture pregresse e incasso regolare delle 2 rate.</p>
            <div class="chart-box"><canvas id="chart-cashflow"></canvas></div>
          </div>
        </div>
      `;
    }

    const scopeSuffix = state.unitaId !== "ALL"
      ? ` — Unità ${esc(state.unitaId)}`
      : (state.civico !== "ALL" ? ` — Civ. ${esc(state.civico)}` : "");

    el.innerHTML = `
      ${buildRateScadenzeBanner()}
      ${unitBannerHtml}
      ${(state.unitaId !== "ALL" || state.civico !== "ALL") ? unitKpiHtml : condKpiHtml}
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Composizione Spese ${esc(es.anno)}${scopeSuffix}</h3>
              <p class="card-desc">Peso percentuale delle tabelle di riparto</p>
            </div>
          </div>
          <div class="chart-box"><canvas id="chart-cat-doughnut"></canvas></div>
        </div>
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">${isCons ? "Preventivo vs Consuntivo" : "Spese Preventivate"} per Categoria${scopeSuffix}</h3>
              <p class="card-desc">Confronto immediato degli importi per tabella</p>
            </div>
          </div>
          <div class="chart-box"><canvas id="chart-prev-cons"></canvas></div>
        </div>
      </div>
      ${rateCardHtml}
      ${cassaCardHtml}
    `;

    document.getElementById("btn-reset-unit")?.addEventListener("click", () => {
      state.unitaId = "ALL";
      savePrefs();
      renderAll();
    });
    document.getElementById("btn-reset-civico")?.addEventListener("click", () => {
      state.civico = "ALL";
      state.unitaId = "ALL";
      savePrefs();
      renderAll();
    });
    document.getElementById("btn-unlock-from-rate")?.addEventListener("click", openUnlockModal);
    document.getElementById("btn-copy-iban")?.addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(getIban()).then(() => showToast("IBAN copiato negli appunti!"));
      } else {
        showToast("IBAN: " + getIban());
      }
    });
    document.getElementById("link-goto-audit")?.addEventListener("click", (ev) => {
      ev.preventDefault();
      switchTab("verifica");
    });
    document.getElementById("link-goto-gestione")?.addEventListener("click", (ev) => {
      ev.preventDefault();
      switchTab("gestione");
    });

    CondoCharts.renderCategoryDoughnut("chart-cat-doughnut", es, appData, state.unitaId, state.civico);
    CondoCharts.renderPrevVsConsBar("chart-prev-cons", es, appData, state.unitaId, state.civico);

    if (esCons25 && esCons25.bilancioPatrimoniale) {
      const bp = esCons25.bilancioPatrimoniale;
      const saldoCC = (bp.attivo.find(a => /c\/c/i.test(a.voce)) || { importo: 2753.50 }).importo;
      const debForn = (bp.passivo.find(p => /fornitori/i.test(p.voce)) || { importo: 716.61 }).importo;
      CondoCharts.renderCashFlowChart("chart-cashflow", saldoCC, debForn, esPrev26 ? esPrev26.rate.totali : null);
    }
  }

  // ==================== TAB 2: VERIFICA RIPARTO (AUDIT) ====================
  function renderVerifica(es, auditRes) {
    const el = document.getElementById("tab-verifica");
    const icons = { ok: "✓", warn: "!", error: "✕" };
    const civIds = getFilteredUnitIds();
    const confrontoVis = auditRes.confrontoRiparto.filter(r => civIds.has(r.unitaId));
    const unitsVis = getFilteredUnits();

    el.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Esito Verifica Automatica — ${esc(es.anno)} (${es.tipo === "consuntivo" ? "Consuntivo" : "Preventivo"})</h3>
            <p class="card-desc">Controllo indipendente di quadrature, millesimi, separazione P/I, continuità saldi e anomalie sui movimenti.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap" class="no-print">
            <button class="btn btn-sm" id="btn-export-riparto-csv">Esporta Riparto CSV</button>
            <button class="btn btn-primary btn-sm" onclick="window.print()">Stampa Report Assemblea</button>
          </div>
        </div>
        <div class="check-list">
          ${auditRes.checks.map(c => `
            <div class="check-item ${c.stato}">
              <div class="check-icon">${icons[c.stato]}</div>
              <div class="check-body">
                <h4>${esc(c.categoria)} — ${esc(c.titolo)}</h4>
                <p>${esc(c.dettaglio)}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Ricalcolo Indipendente del Riparto per Unità${state.civico !== "ALL" ? ` — Civ. ${esc(state.civico)}` : ""}</h3>
            <p class="card-desc">Confronto tra le quote dichiarate dall'amministratore e il ricalcolo applicando direttamente le tabelle millesimali.${state.civico !== "ALL" ? ` Visualizzate le unità del Civ. ${esc(state.civico)} (i controlli generali sopra restano sull'intero condominio).` : ""}</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Unità</th>
                <th>Condomino</th>
                <th class="num">Totale Dichiarato</th>
                <th class="num">Totale Ricalcolato</th>
                <th class="num">Differenza</th>
                <th class="num">Arr. Dich.</th>
                <th class="num">Saldo Finale</th>
                <th>Esito</th>
              </tr>
            </thead>
            <tbody>
              ${confrontoVis.map(r => {
                const badgeCls = r.stato === "ok" ? "badge-ok" : (r.stato === "warn" ? "badge-warn" : "badge-err");
                const badgeLbl = r.stato === "ok" ? "OK" : (r.stato === "warn" ? "Arr." : "Verifica");
                return `
                  <tr class="${r.unitaId === state.unitaId ? "row-highlight" : ""}">
                    <td><strong>${esc(r.unitaId)}</strong> <span class="badge-count badge-info">${esc(r.ruolo)}</span></td>
                    <td>${esc(displayName(r.unitaId, r.ruolo, r.nome))}</td>
                    <td class="num">${fmt(r.totaleDichiarato)}</td>
                    <td class="num">${fmt(r.totaleTeorico)}</td>
                    <td class="num ${Math.abs(r.diff) > 0.05 ? "text-err" : (Math.abs(r.diff) > 0 ? "text-warn" : "text-ok")}">${fmtSigned(r.diff)}</td>
                    <td class="num text-muted">${fmt(r.arrDichiarato)}</td>
                    <td class="num ${r.saldoDichiarato < 0 ? "text-ok" : ""}"><strong>${fmtSigned(r.saldoDichiarato)}</strong></td>
                    <td><span class="badge-count ${badgeCls}">${badgeLbl}</span></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Tabelle Millesimali di Riferimento</h3>
            <p class="card-desc">Basi di riparto utilizzate dal motore di verifica (Unità 1 e 8 = Civ. 44; Unità 2-7, 9-10 = Civ. 46).</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Unità</th>
                <th>Civ.</th>
                <th>Condomino</th>
                <th class="num">Prop. Gen.</th>
                <th class="num">Parti Ug.</th>
                <th class="num">Prop. C.46</th>
                <th class="num">Gest. Gen.</th>
                <th class="num">Gest. C.46</th>
                <th class="num">Scala C.44</th>
                <th class="num">Scala C.46</th>
              </tr>
            </thead>
            <tbody>
              ${unitsVis.map(u => `
                <tr class="${u.id === state.unitaId ? "row-highlight" : ""}">
                  <td><strong>${esc(u.codice)}</strong></td>
                  <td>${esc(u.civico)}</td>
                  <td>${esc(displayName(u.id, "P", u.proprietario))}${u.inquilino ? ` <span class="text-muted">/ ${esc(displayName(u.id, "I", u.inquilino))}</span>` : ""}</td>
                  <td class="num">${u.millesimi.prop_generali}</td>
                  <td class="num">${u.millesimi.parti_uguali}</td>
                  <td class="num">${u.millesimi.prop_civ46 || "—"}</td>
                  <td class="num">${u.millesimi.gest_generali}</td>
                  <td class="num">${u.millesimi.gest_civ46 || "—"}</td>
                  <td class="num">${u.millesimi.scala_civ44 || "—"}</td>
                  <td class="num">${u.millesimi.scala_civ46 || "—"}</td>
                </tr>
              `).join("")}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="3">Totale Basi</td>
                <td class="num">1000</td>
                <td class="num">9</td>
                <td class="num">1000</td>
                <td class="num">1000</td>
                <td class="num">1000</td>
                <td class="num">1000</td>
                <td class="num">1000</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;

    document.getElementById("btn-export-riparto-csv")?.addEventListener("click", () => {
      CondoIO.exportRipartoCsv(es, !unlockedData);
      showToast("File CSV del riparto esportato!");
    });
  }

  // ==================== TAB 3: SPESE & MOVIMENTI ====================
  function renderSpese(es) {
    const el = document.getElementById("tab-spese");
    const isCons = es.tipo === "consuntivo";
    const catsVisible = (es.categorie || []).filter(c => isTabellaForCivico(c.tabellaId, state.civico));

    const allMovs = [];
    const fornitoriSet = new Set();
    catsVisible.forEach(cat => {
      (cat.voci || []).forEach(voce => {
        (voce.movimenti || []).forEach(m => {
          const info = getMovInfo(m);
          if (info.fornitore) fornitoriSet.add(info.fornitore);
          allMovs.push({
            ...m,
            fornitore: info.fornitore,
            descrizione: info.descrizione,
            categoria: cat.nome,
            tabellaId: cat.tabellaId,
            voce: voce.nome
          });
        });
      });
    });

    const hasScopeQuota = state.unitaId !== "ALL" || state.civico !== "ALL";
    const scopeQuotaLabel = state.unitaId !== "ALL" ? `Quota Unità ${state.unitaId}` : `Quota Civ. ${state.civico}`;
    const scopeShortLabel = state.unitaId !== "ALL" ? `Quota U.${state.unitaId}` : `Quota C.${state.civico}`;

    function quotaScopeForAmount(tabellaId, amount) {
      if (!hasScopeQuota || !amount) return null;
      const mult = getScopeMultiplierForTable(es, tabellaId);
      return CondoAudit.round2(amount * mult);
    }

    const q = state.searchQuery.trim().toLowerCase();
    const filteredMovs = allMovs.filter(m => {
      if (state.filterTabella !== "ALL" && m.tabellaId !== state.filterTabella) return false;
      if (state.filterFornitore !== "ALL" && m.fornitore !== state.filterFornitore) return false;
      if (q) {
        const hay = `${m.descrizione} ${m.fornitore} ${m.voce} ${m.categoria} ${m.nMov} ${m.nDoc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    el.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Riepilogo Categorie &amp; Voci di Spesa — ${esc(es.anno)}${state.civico !== "ALL" ? ` (Civ. ${esc(state.civico)})` : ""}</h3>
            <p class="card-desc">${hasScopeQuota ? `Mostra solo le categorie pertinenti e la <strong>${esc(scopeQuotaLabel)}</strong> su ciascuna voce.` : "Seleziona un civico o la tua unità in alto per vedere la quota su ogni singola voce."}</p>
          </div>
          ${allMovs.length > 0 ? `<button class="btn btn-sm" id="btn-export-mov-csv">Esporta Movimenti CSV</button>` : ""}
        </div>

        ${catsVisible.map(cat => {
          const valCat = isCons ? cat.consuntivo : cat.preventivo;
          const scostCat = isCons ? CondoAudit.round2((cat.preventivo || 0) - (cat.consuntivo || 0)) : null;
          const quotaCat = quotaScopeForAmount(cat.tabellaId, valCat);
          return `
            <details class="cat-block" open>
              <summary class="cat-summary">
                <span>${esc(cat.nome)}</span>
                <span class="cat-summary-metrics">
                  <span class="text-muted">Prev: ${fmt(cat.preventivo)}</span>
                  ${isCons ? `<span>Cons: <strong>${fmt(cat.consuntivo)}</strong></span>` : ""}
                  ${isCons ? `<span class="${scostCat >= 0 ? "text-ok" : "text-err"}">(${fmtSigned(scostCat)})</span>` : ""}
                  ${hasScopeQuota ? `<span class="badge-count badge-info">${esc(scopeShortLabel)}: ${fmt(quotaCat || 0)}</span>` : ""}
                </span>
              </summary>
              <div class="cat-details">
                <div class="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Voce di Spesa</th>
                        <th class="num">Preventivo</th>
                        ${isCons ? `<th class="num">Consuntivo</th><th class="num">Scostamento</th><th class="num">N. Mov.</th>` : ""}
                        ${hasScopeQuota ? `<th class="num">${esc(scopeQuotaLabel)}</th>` : ""}
                      </tr>
                    </thead>
                    <tbody>
                      ${(cat.voci || []).map(v => {
                        const valV = isCons ? v.consuntivo : v.preventivo;
                        const scV = isCons ? CondoAudit.round2((v.preventivo || 0) - (v.consuntivo || 0)) : null;
                        const qV = quotaScopeForAmount(cat.tabellaId, valV);
                        return `
                          <tr>
                            <td>${esc(v.nome)}</td>
                            <td class="num">${fmt(v.preventivo)}</td>
                            ${isCons ? `<td class="num"><strong>${fmt(v.consuntivo)}</strong></td>
                            <td class="num ${scV >= 0 ? "text-ok" : "text-err"}">${fmtSigned(scV)}</td>
                            <td class="num text-muted">${(v.movimenti || []).length}</td>` : ""}
                            ${hasScopeQuota ? `<td class="num"><strong>${fmt(qV || 0)}</strong></td>` : ""}
                          </tr>
                        `;
                      }).join("")}
                    </tbody>
                  </table>
                </div>
              </div>
            </details>
          `;
        }).join("")}
      </div>

      ${allMovs.length > 0 ? `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Registro Dettagliato Movimenti e Fatture (${filteredMovs.length} di ${allMovs.length})</h3>
            <p class="card-desc">Totale filtrato: <strong>${fmt(CondoAudit.sum(filteredMovs.map(m => m.importo)))}</strong></p>
          </div>
        </div>
        <div class="filters-bar">
          <input type="text" id="input-search-mov" class="input search-input" placeholder="Cerca descrizione, fornitore, n. documento..." value="${esc(state.searchQuery)}" />
          <select id="select-filter-tab" class="select-field">
            <option value="ALL">Tutte le categorie</option>
            ${catsVisible.map(c => `<option value="${esc(c.tabellaId)}" ${state.filterTabella === c.tabellaId ? "selected" : ""}>${esc(c.nome)}</option>`).join("")}
          </select>
          <select id="select-filter-forn" class="select-field">
            <option value="ALL">Tutti i fornitori</option>
            ${Array.from(fornitoriSet).sort().map(f => `<option value="${esc(f)}" ${state.filterFornitore === f ? "selected" : ""}>${esc(f)}</option>`).join("")}
          </select>
        </div>
        <div class="table-wrap" style="max-height:480px;overflow-y:auto">
          <table>
            <thead>
              <tr>
                <th>Data</th>
                <th>N.Doc</th>
                <th>Fornitore</th>
                <th>Voce</th>
                <th>Descrizione</th>
                <th class="num">Importo</th>
                ${hasScopeQuota ? `<th class="num">${esc(scopeShortLabel)}</th>` : ""}
              </tr>
            </thead>
            <tbody>
              ${filteredMovs.map(m => {
                const qM = quotaScopeForAmount(m.tabellaId, m.importo);
                return `
                  <tr>
                    <td style="white-space:nowrap">${esc(m.dataMov)}</td>
                    <td class="text-muted">${esc(m.nDoc || m.nMov)}</td>
                    <td><strong>${esc(m.fornitore || "—")}</strong></td>
                    <td class="text-muted">${esc(m.voce)}</td>
                    <td>${esc(m.descrizione)}</td>
                    <td class="num"><strong>${fmt(m.importo)}</strong></td>
                    ${hasScopeQuota ? `<td class="num text-muted">${fmt(qM || 0)}</td>` : ""}
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>` : `
      <div class="card">
        <p class="text-muted" style="margin:0">Questo esercizio è un <strong>Preventivo</strong> (non contiene ancora movimenti di spesa effettivi). Seleziona <strong>2025-2026 · Cons.</strong> in alto per esplorare i movimenti.</p>
      </div>`}
    `;

    document.getElementById("btn-export-mov-csv")?.addEventListener("click", () => {
      CondoIO.exportMovimentiCsv(es);
      showToast("Movimenti esportati in CSV!");
    });
    document.getElementById("input-search-mov")?.addEventListener("input", (ev) => {
      state.searchQuery = ev.target.value;
      renderSpese(es);
      const inp = document.getElementById("input-search-mov");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
    document.getElementById("select-filter-tab")?.addEventListener("change", (ev) => {
      state.filterTabella = ev.target.value;
      renderSpese(es);
    });
    document.getElementById("select-filter-forn")?.addEventListener("change", (ev) => {
      state.filterFornitore = ev.target.value;
      renderSpese(es);
    });
  }

  // ==================== TAB 4: SCADENZARIO & IMPIANTI ====================
  function renderScadenzario() {
    const el = document.getElementById("tab-scadenzario");
    const list = [...getFilteredScadenzario()].sort((a, b) => a.prossimaScadenza.localeCompare(b.prossimaScadenza));

    el.innerHTML = `
      ${buildRateScadenzeBanner()}
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Scadenzario Obblighi di Legge, Impianti e Contratti${state.civico !== "ALL" ? ` — Civ. ${esc(state.civico)}` : ""}</h3>
            <p class="card-desc">Monitoraggio delle verifiche periodiche (DPR 462/01, estintori, polizza AXA, spurgo, verde) ${state.civico !== "ALL" ? `filtrate per il Civ. ${esc(state.civico)} e le parti comuni.` : "ricavate dai documenti del condominio."}</p>
          </div>
        </div>

        <div class="scad-grid">
          ${list.map(s => {
            const d = daysUntil(s.prossimaScadenza);
            const cls = d < 0 ? "err" : (d <= 60 ? "warn" : "ok");
            const badgeCls = d < 0 ? "badge-err" : (d <= 60 ? "badge-warn" : "badge-ok");
            const statusText = d < 0 ? `Scaduto da ${Math.abs(d)} gg` : (d === 0 ? "Scade oggi" : (d <= 60 ? `Tra ${d} giorni` : `Tra ${Math.round(d / 30)} mesi`));
            return `
              <div class="scad-card ${cls}">
                <div>
                  <div class="scad-meta" style="margin-bottom:8px">
                    <span class="badge-count ${badgeCls}">${esc(statusText)}</span>
                    ${s.obbligoLegge ? `<span class="badge-count badge-err">Obbligo di Legge</span>` : `<span class="badge-count badge-info">${esc(s.categoria)}</span>`}
                    <span class="badge-count" style="background:#f1f5f9;color:#475569">${esc(s.civico)}</span>
                  </div>
                  <h4 style="margin:0 0 6px;font-size:14.5px">${esc(s.titolo)}</h4>
                  <p style="margin:0 0 8px;font-size:12.5px;color:var(--text-muted)">${esc(s.note || "")}</p>
                  <div style="font-size:12.5px;display:grid;grid-template-columns:1fr 1fr;gap:4px">
                    <div><span class="text-muted">Fornitore:</span> <strong>${esc(s.fornitore)}</strong></div>
                    <div><span class="text-muted">Scadenza:</span> <strong>${esc(s.prossimaScadenza)}</strong></div>
                    <div><span class="text-muted">Ultimo:</span> ${esc(s.ultimoIntervento || "—")}</div>
                    <div><span class="text-muted">Ultimo costo:</span> ${s.ultimoCosto ? fmt(s.ultimoCosto) : "—"}</div>
                  </div>
                </div>
                <div style="display:flex;justify-content:space-between;gap:8px;padding-top:8px;border-top:1px solid var(--border)" class="no-print">
                  <button class="btn btn-sm btn-scad-done" data-id="${esc(s.id)}">✓ Segna eseguito (+${s.cadenzaMesi}m)</button>
                  <button class="btn btn-danger btn-sm btn-scad-del" data-id="${esc(s.id)}">Elimina</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card no-print">
        <div class="card-header">
          <div>
            <h3 class="card-title">+ Aggiungi Scadenza / Impianto / Contratto</h3>
            <p class="card-desc">Aggiungi un nuovo controllo periodico o contratto da monitorare (salvato nell'archivio locale).</p>
          </div>
        </div>
        <form id="form-add-scad">
          <div class="form-grid">
            <div class="field">
              <label for="s-titolo">Titolo obbligo / contratto</label>
              <input type="text" id="s-titolo" class="input" placeholder="es. Controllo cancello automatico" required />
            </div>
            <div class="field">
              <label for="s-fornitore">Fornitore</label>
              <input type="text" id="s-fornitore" class="input" placeholder="es. Ditta Rossi" required />
            </div>
            <div class="field">
              <label for="s-civico">Ambito / Civico</label>
              <input type="text" id="s-civico" class="input" value="Tutti" />
            </div>
            <div class="field">
              <label for="s-scadenza">Prossima Scadenza</label>
              <input type="date" id="s-scadenza" class="input" required />
            </div>
            <div class="field">
              <label for="s-cadenza">Cadenza (mesi)</label>
              <input type="number" id="s-cadenza" class="input" min="1" max="120" value="12" required />
            </div>
            <div class="field">
              <label for="s-costo">Ultimo Costo (€)</label>
              <input type="number" step="0.01" id="s-costo" class="input" value="0" />
            </div>
          </div>
          <div class="form-grid">
            <div class="field" style="grid-column:1 / -1">
              <label for="s-note">Note / Riferimenti normativi</label>
              <input type="text" id="s-note" class="input" placeholder="Dettagli contratto, frequenza, preavviso disdetta..." />
            </div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
            <label class="toggle-pill"><input type="checkbox" id="s-legge" /> È un obbligo di legge / sicurezza</label>
            <button type="submit" class="btn btn-primary">Aggiungi allo Scadenzario</button>
          </div>
        </form>
      </div>
    `;

    document.getElementById("btn-unlock-from-rate")?.addEventListener("click", openUnlockModal);
    document.getElementById("btn-copy-iban")?.addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(getIban()).then(() => showToast("IBAN copiato negli appunti!"));
      } else {
        showToast("IBAN: " + getIban());
      }
    });

    document.querySelectorAll(".btn-scad-done").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = appData.scadenzario.find(x => x.id === btn.dataset.id);
        if (!item) return;
        const today = new Date();
        const next = new Date(today);
        next.setMonth(next.getMonth() + (Number(item.cadenzaMesi) || 12));
        item.ultimoIntervento = today.toISOString().slice(0, 10);
        item.prossimaScadenza = next.toISOString().slice(0, 10);
        saveData();
        updateScadenzarioBadge();
        showToast(`"${item.titolo}" rinnovato al ${item.prossimaScadenza}!`);
        renderScadenzario();
      });
    });

    document.querySelectorAll(".btn-scad-del").forEach(btn => {
      btn.addEventListener("click", () => {
        appData.scadenzario = appData.scadenzario.filter(x => x.id !== btn.dataset.id);
        saveData();
        updateScadenzarioBadge();
        showToast("Voce rimossa dallo scadenzario.");
        renderScadenzario();
      });
    });

    document.getElementById("form-add-scad")?.addEventListener("submit", (ev) => {
      ev.preventDefault();
      appData.scadenzario.push({
        id: "scad-" + Date.now().toString(36),
        titolo: document.getElementById("s-titolo").value.trim(),
        categoria: document.getElementById("s-legge").checked ? "Sicurezza / Obbligo di Legge" : "Contratto / Manutenzione",
        fornitore: document.getElementById("s-fornitore").value.trim(),
        civico: document.getElementById("s-civico").value.trim() || "Tutti",
        cadenzaMesi: parseInt(document.getElementById("s-cadenza").value, 10) || 12,
        ultimoIntervento: new Date().toISOString().slice(0, 10),
        prossimaScadenza: document.getElementById("s-scadenza").value,
        ultimoCosto: parseFloat(document.getElementById("s-costo").value) || 0,
        obbligoLegge: document.getElementById("s-legge").checked,
        note: document.getElementById("s-note").value.trim()
      });
      saveData();
      updateScadenzarioBadge();
      showToast("Scadenza aggiunta!");
      renderScadenzario();
    });
  }

  // ==================== TAB 5: SIMULATORE & QUORUM ====================
  function renderSimulatore() {
    const el = document.getElementById("tab-simulatore");
    const sim = state.simLavoro;
    const simTabs = appData.tabelle.filter(t => (t.competenza === "P" || /scala/i.test(t.id)) && isTabellaForCivico(t.id, state.civico));
    if (!simTabs.some(t => t.id === sim.tabellaId)) {
      sim.tabellaId = state.civico === "44" ? "prop_civ44" : (state.civico === "46" ? "prop_civ46" : "prop_generali");
    }
    const tabDef = appData.tabelle.find(t => t.id === sim.tabellaId) || simTabs[0] || appData.tabelle[0];

    // Calcolo quote lavori straordinari
    const righeSim = appData.unita.map(u => {
      const mill = (u.millesimi && u.millesimi[tabDef.id]) || 0;
      const quota = tabDef.base > 0 ? CondoAudit.round2((sim.importo * mill) / tabDef.base) : 0;
      const rata = sim.rate > 0 ? CondoAudit.round2(quota / sim.rate) : quota;
      const detrazTot = CondoAudit.round2(quota * (sim.detrazionePct / 100));
      const detrazAnnua = CondoAudit.round2(detrazTot / 10);
      const costoNetto = CondoAudit.round2(quota - detrazTot);
      return { u, mill, quota, rata, detrazAnnua, costoNetto };
    }).filter(r => r.mill > 0);

    // Calcolo Quorum Assembleari (Intero condominio: 9 teste / prop_generali; Condominio Parziale Art. 1123 c.3: Civ.44 = 2 teste / prop_civ44, Civ.46 = 7 teste / prop_civ46)
    const isParziale = state.civico !== "ALL";
    const quorumMillKey = state.civico === "44" ? "prop_civ44" : (state.civico === "46" ? "prop_civ46" : "prop_generali");
    const unitsQuorum = getFilteredUnits();
    const gruppiMap = new Map();
    unitsQuorum.forEach(u => {
      const gId = u.ownerGroupId || `G${u.id}`;
      const mVal = Number((u.millesimi && u.millesimi[quorumMillKey]) || 0);
      if (!gruppiMap.has(gId)) {
        gruppiMap.set(gId, {
          gId,
          unitaIds: [u.codice],
          nome: displayName(u.id, "P", u.proprietario),
          millesimi: mVal
        });
      } else {
        const g = gruppiMap.get(gId);
        g.unitaIds.push(u.codice);
        g.millesimi += mVal;
      }
    });
    const teste = Array.from(gruppiMap.values());
    const totTeste = teste.length;

    let presentiTeste = 0, presentiMill = 0;
    let favTeste = 0, favMill = 0;
    let contrTeste = 0, contrMill = 0;

    teste.forEach(t => {
      const st = state.quorumVoti[t.gId] || { presenza: "assente", voto: "ast" };
      if (st.presenza !== "assente") {
        presentiTeste++;
        presentiMill += t.millesimi;
        if (st.voto === "fav") { favTeste++; favMill += t.millesimi; }
        else if (st.voto === "contr") { contrTeste++; contrMill += t.millesimi; }
      }
    });

    // Regole Art. 1136 c.c.
    const rules = {
      ord2: {
        label: "2ª Convocazione Ordinaria (Art. 1136 c.3)",
        costTeste: Math.ceil(totTeste / 3), // 3 su 9
        costMill: 333.34,
        appTeste: Math.floor(presentiTeste / 2) + 1,
        appMill: 333.34,
        desc: "Costituzione: ≥ 1/3 dei condòmini (3/9) e ≥ 333,34 millesimi. Approvazione: maggioranza degli intervenuti e almeno 1/3 del valore (333,34 mill.)."
      },
      straord: {
        label: "Lavori Straordinari Notevole Entità / Nomina Amm. (Art. 1136 c.2-4)",
        costTeste: Math.ceil(totTeste / 3),
        costMill: 333.34,
        appTeste: Math.floor(presentiTeste / 2) + 1,
        appMill: 500,
        desc: "Richiede sempre la maggioranza degli intervenuti in assemblea che rappresentino almeno la metà del valore dell'edificio (500 millesimi)."
      },
      innov: {
        label: "Innovazioni (Art. 1120 / 1136 c.5)",
        costTeste: Math.ceil(totTeste / 3),
        costMill: 333.34,
        appTeste: Math.floor(presentiTeste / 2) + 1,
        appMill: 666.67,
        desc: "Richiede la maggioranza degli intervenuti e almeno i due terzi del valore dell'edificio (666,67 millesimi)."
      },
      unanim: {
        label: "Modifica Tabelle / Regolamento Contrattuale (Unanimità)",
        costTeste: totTeste,
        costMill: 1000,
        appTeste: totTeste,
        appMill: 1000,
        desc: "Richiede il consenso unanime di tutti i partecipanti al condominio (9/9 teste e 1000/1000 millesimi)."
      }
    };
    const r = rules[state.quorumTipo] || rules.straord;
    const costituita = presentiTeste >= r.costTeste && presentiMill >= r.costMill;
    const approvata = costituita && favTeste >= r.appTeste && favMill >= r.appMill;

    el.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">1. Simulatore Spese Straordinarie &amp; Detrazioni Fiscali</h3>
            <p class="card-desc">Stima subito quanto costerebbe un lavoro straordinario a ciascun proprietario in base alla tabella di riparto scelta.</p>
          </div>
        </div>
        <div class="form-grid">
          <div class="field">
            <label for="sim-desc">Descrizione Intervento</label>
            <input type="text" id="sim-desc" class="input" value="${esc(sim.descrizione)}" />
          </div>
          <div class="field">
            <label for="sim-importo">Importo Preventivo (€)</label>
            <input type="number" step="100" min="0" id="sim-importo" class="input" value="${sim.importo}" />
          </div>
          <div class="field">
            <label for="sim-tab">Tabella di Riparto</label>
            <select id="sim-tab" class="select-field">
              ${simTabs.map(t => `<option value="${esc(t.id)}" ${sim.tabellaId === t.id ? "selected" : ""}>${esc(t.nome)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="sim-rate">N. Rate</label>
            <input type="number" min="1" max="24" id="sim-rate" class="input" value="${sim.rate}" />
          </div>
          <div class="field">
            <label for="sim-detr">Detrazione Fiscale (10 anni)</label>
            <select id="sim-detr" class="select-field">
              <option value="0" ${sim.detrazionePct === 0 ? "selected" : ""}>Nessuna (0%)</option>
              <option value="36" ${sim.detrazionePct === 36 ? "selected" : ""}>Bonus Casa 36%</option>
              <option value="50" ${sim.detrazionePct === 50 ? "selected" : ""}>Bonus Ristrutturazione 50%</option>
            </select>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Unità</th>
                <th>Proprietario</th>
                <th class="num">${tabDef.base === 9 ? "Quota" : "Millesimi"}</th>
                <th class="num">Quota Totale</th>
                <th class="num">Rata (${sim.rate}x)</th>
                <th class="num">Recupero IRPEF/anno</th>
                <th class="num">Costo Netto Finale</th>
              </tr>
            </thead>
            <tbody>
              ${righeSim.map(row => `
                <tr class="${row.u.id === state.unitaId ? "row-highlight" : ""}">
                  <td><strong>${esc(row.u.codice)}</strong> <span class="text-muted">Civ.${esc(row.u.civico)}</span></td>
                  <td>${esc(displayName(row.u.id, "P", row.u.proprietario))}</td>
                  <td class="num">${row.mill} / ${tabDef.base}</td>
                  <td class="num"><strong>${fmt(row.quota)}</strong></td>
                  <td class="num">${fmt(row.rata)}</td>
                  <td class="num text-ok">${sim.detrazionePct > 0 ? `${fmt(row.detrazAnnua)}/anno` : "—"}</td>
                  <td class="num"><strong>${fmt(row.costoNetto)}</strong></td>
                </tr>
              `).join("")}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="3">Totale Intervento</td>
                <td class="num">${fmt(CondoAudit.sum(righeSim.map(x => x.quota)))}</td>
                <td class="num">${fmt(CondoAudit.sum(righeSim.map(x => x.rata)))}</td>
                <td class="num text-ok">${sim.detrazionePct > 0 ? `${fmt(CondoAudit.sum(righeSim.map(x => x.detrazAnnua)))}/anno` : "—"}</td>
                <td class="num">${fmt(CondoAudit.sum(righeSim.map(x => x.costoNetto)))}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">2. Calcolatore Quorum Assembleari ${isParziale ? `— Condominio Parziale Civ. ${esc(state.civico)} (Art. 1123 c.3)` : "(Art. 1136 c.c.)"} &amp; Deleghe</h3>
            <p class="card-desc">${isParziale
              ? `Modalità <strong>Condominio Parziale Civ. ${esc(state.civico)}</strong>: partecipano al voto solo i proprietari interessati (<strong>${totTeste} teste</strong>, <strong>1.000 millesimi parziali</strong> di proprietà Civ. ${esc(state.civico)}).`
              : `Nota legale: le Unità 9 e 10 appartengono allo stesso proprietario e contano come <strong>1 sola testa</strong> (totale condominio: <strong>9 teste</strong> e <strong>1.000 millesimi</strong>).`}</p>
          </div>
          <select id="select-quorum-tipo" class="select-field" style="max-width:360px">
            ${Object.entries(rules).map(([k, v]) => `<option value="${k}" ${state.quorumTipo === k ? "selected" : ""}>${esc(v.label)}</option>`).join("")}
          </select>
        </div>
        <p class="text-muted" style="font-size:12.5px;margin-top:0">${esc(r.desc)}</p>

        <div class="quorum-box">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px">
            <div>
              <strong>Esito Simulazione:</strong>
              ${approvata
                ? `<span class="badge-count badge-ok" style="font-size:13px;padding:4px 10px">✓ DELIBERA APPROVATA</span>`
                : (!costituita
                  ? `<span class="badge-count badge-err" style="font-size:13px;padding:4px 10px">✕ ASSEMBLEA NON VALIDAMENTE COSTITUITA</span>`
                  : `<span class="badge-count badge-err" style="font-size:13px;padding:4px 10px">✕ QUORUM DELIBERATIVO NON RAGGIUNTO</span>`)}
            </div>
            <div style="font-size:12.5px">
              Presenti: <strong>${presentiTeste}/${totTeste} teste</strong> (min. ${r.costTeste}) · <strong>${presentiMill}/1000 mill.</strong> (min. ${r.costMill})
            </div>
          </div>

          <div class="grid-2" style="margin-bottom:0">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12.5px">
                <span>Teste Favorevoli: <strong>${favTeste}</strong> su ${presentiTeste} presenti</span>
                <span>Richieste: <strong>≥ ${r.appTeste}</strong></span>
              </div>
              <div class="progress-track">
                <div class="progress-fill ${favTeste >= r.appTeste && costituita ? "ok" : "err"}" style="width:${Math.min(100, (favTeste / Math.max(1, r.appTeste)) * 100)}%"></div>
              </div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12.5px">
                <span>Millesimi Favorevoli: <strong>${favMill}</strong> / 1000</span>
                <span>Richiesti: <strong>≥ ${r.appMill}</strong></span>
              </div>
              <div class="progress-track">
                <div class="progress-fill ${favMill >= r.appMill && costituita ? "ok" : "err"}" style="width:${Math.min(100, (favMill / r.appMill) * 100)}%"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Testa (Unità)</th>
                <th>Proprietario</th>
                <th class="num">Millesimi Gen.</th>
                <th>Presenza</th>
                <th>Voto</th>
              </tr>
            </thead>
            <tbody>
              ${teste.map(t => {
                const st = state.quorumVoti[t.gId] || { presenza: "assente", voto: "ast" };
                const isMine = t.unitaIds.includes(state.unitaId);
                return `
                  <tr class="${isMine ? "row-highlight" : ""}">
                    <td><strong>Unità ${esc(t.unitaIds.join(" + "))}</strong></td>
                    <td>${esc(t.nome)}</td>
                    <td class="num"><strong>${t.millesimi}</strong></td>
                    <td>
                      <select class="select-field q-pres" data-gid="${esc(t.gId)}" style="padding:4px 8px;font-size:12.5px">
                        <option value="presente" ${st.presenza === "presente" ? "selected" : ""}>Presente</option>
                        <option value="delega" ${st.presenza === "delega" ? "selected" : ""}>Per Delega</option>
                        <option value="assente" ${st.presenza === "assente" ? "selected" : ""}>Assente</option>
                      </select>
                    </td>
                    <td>
                      <select class="select-field q-voto" data-gid="${esc(t.gId)}" style="padding:4px 8px;font-size:12.5px" ${st.presenza === "assente" ? "disabled" : ""}>
                        <option value="fav" ${st.voto === "fav" ? "selected" : ""}>Favorevole</option>
                        <option value="contr" ${st.voto === "contr" ? "selected" : ""}>Contrario</option>
                        <option value="ast" ${st.voto === "ast" ? "selected" : ""}>Astenuto</option>
                      </select>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Bindings simulatore (preserva focus durante la digitazione)
    function reRenderSimKeepFocus(elId) {
      renderSimulatore();
      const target = document.getElementById(elId);
      if (target) {
        target.focus();
        try { target.setSelectionRange(target.value.length, target.value.length); } catch (_) {}
      }
    }
    document.getElementById("sim-desc")?.addEventListener("change", ev => { state.simLavoro.descrizione = ev.target.value; });
    document.getElementById("sim-importo")?.addEventListener("input", ev => { state.simLavoro.importo = parseFloat(ev.target.value) || 0; reRenderSimKeepFocus("sim-importo"); });
    document.getElementById("sim-tab")?.addEventListener("change", ev => { state.simLavoro.tabellaId = ev.target.value; renderSimulatore(); });
    document.getElementById("sim-rate")?.addEventListener("input", ev => { state.simLavoro.rate = Math.max(1, parseInt(ev.target.value, 10) || 1); reRenderSimKeepFocus("sim-rate"); });
    document.getElementById("sim-detr")?.addEventListener("change", ev => { state.simLavoro.detrazionePct = parseInt(ev.target.value, 10) || 0; renderSimulatore(); });

    // Bindings quorum
    document.getElementById("select-quorum-tipo")?.addEventListener("change", ev => { state.quorumTipo = ev.target.value; renderSimulatore(); });
    document.querySelectorAll(".q-pres").forEach(sel => {
      sel.addEventListener("change", ev => {
        const g = sel.dataset.gid;
        state.quorumVoti[g].presenza = ev.target.value;
        if (ev.target.value === "assente") state.quorumVoti[g].voto = "ast";
        else if (state.quorumVoti[g].voto === "ast") state.quorumVoti[g].voto = "fav";
        renderSimulatore();
      });
    });
    document.querySelectorAll(".q-voto").forEach(sel => {
      sel.addEventListener("change", ev => {
        state.quorumVoti[sel.dataset.gid].voto = ev.target.value;
        renderSimulatore();
      });
    });
  }

  // ==================== STATISTICHE SPESE RICORRENTI ====================
  const RECURRING_VOICES = [
    { id: "assicurazione", label: "Assicurazione fabbricato", tipo: "Fissa", match: /assicurazione/i },
    { id: "pulizia", label: "Pulizia scala", tipo: "Fissa", match: /pulizia\s+scal/i },
    { id: "amministrazione", label: "Amministrazione fabbricato", tipo: "Fissa", match: /amministrazione\s+fabbricato/i },
    { id: "energia", label: "Energia elettrica", tipo: "Variabile", match: /energia\s+elettrica/i },
    { id: "spurgo", label: "Spurgo fosse biologiche", tipo: "Variabile", match: /spurgo/i },
    { id: "verde", label: "Manutenzione del verde", tipo: "Variabile", match: /verde/i },
    { id: "fiscali", label: "Adempimenti fiscali & Privacy", tipo: "Fissa", match: /adempimenti\s+fiscali/i },
    { id: "banca", label: "Oneri bancari Credem", tipo: "Fissa", match: /oneri\s+bancari/i },
    { id: "acqua", label: "Acqua", tipo: "Variabile", match: /^acqua$/i },
    { id: "reperibilita", label: "Servizio reperibilità H24", tipo: "Fissa", match: /reperibilit/i }
  ];

  function computeRecurringStats(sortedEsercizi) {
    const labels = sortedEsercizi.map(e => `${e.anno} (${e.tipo === "consuntivo" ? "Cons." : "Prev."})`);
    const totScopePerYear = sortedEsercizi.map(e => {
      if (state.unitaId !== "ALL") {
        return CondoAudit.sum((e.ripartoDichiarato || []).filter(r => r.unitaId === state.unitaId).map(r => r.totaleUnita));
      }
      if (state.civico !== "ALL") {
        const civIds = getFilteredUnitIds();
        return CondoAudit.sum((e.ripartoDichiarato || []).filter(r => civIds.has(r.unitaId)).map(r => r.totaleUnita));
      }
      return e.tipo === "consuntivo" ? Number(e.totaleConsuntivo || 0) : Number(e.totalePreventivo || 0);
    });

    const stats = RECURRING_VOICES.map(def => {
      const values = [];
      const prevConsDiffs = [];

      sortedEsercizi.forEach(e => {
        let sumVal = 0;
        let sumPrev = 0;
        let sumCons = 0;
        let hasConsVsPrev = false;

        (e.categorie || []).forEach(cat => {
          if (!isTabellaForCivico(cat.tabellaId, state.civico)) return;
          const mult = getScopeMultiplierForTable(e, cat.tabellaId);
          if (mult <= 0) return;

          (cat.voci || []).forEach(v => {
            if (/stornat|2019-2022/i.test(v.nome || "")) return;
            if (!def.match.test(v.nome || "")) return;
            const raw = e.tipo === "consuntivo" ? Number(v.consuntivo || 0) : Number(v.preventivo || 0);
            sumVal += raw * mult;

            if (e.tipo === "consuntivo" && Number(v.preventivo || 0) > 0 && v.consuntivo !== null) {
              sumPrev += Number(v.preventivo || 0) * mult;
              sumCons += Number(v.consuntivo || 0) * mult;
              hasConsVsPrev = true;
            }
          });
        });

        values.push(CondoAudit.round2(sumVal));
        if (hasConsVsPrev) {
          prevConsDiffs.push(CondoAudit.round2(sumCons - sumPrev));
        }
      });

      const nonZero = values.map((v, idx) => ({ v, anno: sortedEsercizi[idx].anno })).filter(x => x.v !== 0);
      if (nonZero.length === 0) return null;

      const media = CondoAudit.round2(values.reduce((a, b) => a + b, 0) / values.length);
      const mensile = CondoAudit.round2(media / 12);
      const minObj = nonZero.reduce((a, b) => (b.v < a.v ? b : a));
      const maxObj = nonZero.reduce((a, b) => (b.v > a.v ? b : a));

      const firstPos = nonZero.find(x => x.v > 0);
      const lastVal = values[values.length - 1];
      const varPct = (firstPos && firstPos.v > 0 && lastVal > 0)
        ? CondoAudit.round2(((lastVal - firstPos.v) / firstPos.v) * 100)
        : null;

      const avgTotScope = totScopePerYear.reduce((a, b) => a + b, 0) / Math.max(1, totScopePerYear.length);
      const pesoPct = avgTotScope > 0 ? CondoAudit.round2((media / avgTotScope) * 100) : 0;

      const avgPrevConsDiff = prevConsDiffs.length > 0
        ? CondoAudit.round2(prevConsDiffs.reduce((a, b) => a + b, 0) / prevConsDiffs.length)
        : null;

      return {
        ...def,
        values,
        media,
        mensile,
        minObj,
        maxObj,
        firstVal: firstPos ? firstPos.v : 0,
        lastVal,
        varPct,
        pesoPct,
        avgPrevConsDiff
      };
    }).filter(Boolean);

    // Calcolo Fisse vs Variabili sull'ultimo esercizio (e media)
    const lastIdx = sortedEsercizi.length - 1;
    const totLast = totScopePerYear[lastIdx] || 0;
    const fisseLast = CondoAudit.round2(stats.filter(s => s.tipo === "Fissa").reduce((a, s) => a + Math.max(0, s.values[lastIdx] || 0), 0));
    const varLast = CondoAudit.round2(Math.max(0, totLast - fisseLast));
    const fissePct = totLast > 0 ? CondoAudit.round2((fisseLast / totLast) * 100) : 0;
    const varPctSplit = CondoAudit.round2(100 - fissePct);

    return { labels, stats, totLast, fisseLast, varLast, fissePct, varPctSplit, lastAnno: sortedEsercizi[lastIdx]?.anno || "" };
  }

  // ==================== TAB 6: STORICO & ANALISI ====================
  function renderStorico() {
    const el = document.getElementById("tab-storico");
    const sorted = [...appData.esercizi].sort((a, b) => a.anno.localeCompare(b.anno));
    const tabList = appData.tabelle.filter(t => isTabellaForCivico(t.id, state.civico));
    const unitsVis = getFilteredUnits();
    const civIds = getFilteredUnitIds();
    const lastTwo = sorted.length >= 2 ? [sorted[sorted.length - 2], sorted[sorted.length - 1]] : null;
    const firstLast = sorted.length >= 3 ? [sorted[0], sorted[sorted.length - 1]] : null;
    function shortAnno(a) {
      const p = String(a || "").split("-");
      return p.length === 2 ? `${p[0].slice(2)}/${p[1].slice(2)}` : a;
    }
    function deltaCellHtml(vPrev, vCurr) {
      const diff = CondoAudit.round2(vCurr - vPrev);
      const pct = vPrev > 0 ? ((diff / vPrev) * 100).toFixed(1) : null;
      const cls = diff > 0 ? "text-err" : (diff < 0 ? "text-ok" : "text-muted");
      return `<td class="num ${cls}">${fmtSigned(diff)}${pct !== null ? ` <span style="font-size:11px">(${Number(pct) > 0 ? "+" : ""}${pct}%)</span>` : ""}</td>`;
    }
    const scopeTitle = state.unitaId !== "ALL"
      ? `— Unità ${esc(state.unitaId)}`
      : (state.civico !== "ALL" ? `— Civ. ${esc(state.civico)}` : "— Totale Condominio");

    const rec = computeRecurringStats(sorted);
    // Assicura che ci siano voci selezionate valide per lo scope corrente
    const validIds = new Set(rec.stats.map(s => s.id));
    let activeRecIds = state.recurringSelected.filter(id => validIds.has(id));
    if (activeRecIds.length === 0 && rec.stats.length > 0) {
      activeRecIds = rec.stats.slice(0, 4).map(s => s.id);
      state.recurringSelected = activeRecIds;
    }

    const sortedStats = [...rec.stats].sort((a, b) => {
      if (state.recurringSort === "rincaro") return (b.varPct ?? -999) - (a.varPct ?? -999);
      if (state.recurringSort === "media") return b.media - a.media;
      return b.pesoPct - a.pesoPct;
    });

    const topRincaro = [...rec.stats].filter(s => s.varPct !== null).sort((a, b) => b.varPct - a.varPct)[0];
    const topPeso = [...rec.stats].sort((a, b) => b.pesoPct - a.pesoPct)[0];

    el.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Andamento Storico ${scopeTitle}</h3>
              <p class="card-desc">Confronto Preventivo vs Consuntivo negli esercizi archiviati</p>
            </div>
          </div>
          <div class="chart-box"><canvas id="chart-storico-trend"></canvas></div>
        </div>
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Evoluzione Spese per Categoria${state.civico !== "ALL" ? ` — Civ. ${esc(state.civico)}` : ""}</h3>
              <p class="card-desc">Composizione storica delle tabelle di riparto${state.civico !== "ALL" ? ` a carico del Civ. ${esc(state.civico)}` : ""}</p>
            </div>
          </div>
          <div class="chart-box"><canvas id="chart-storico-cat"></canvas></div>
        </div>
      </div>

      <!-- NUOVO BLOCCO: STATISTICHE SPESE RICORRENTI (1 + 2 + 4) -->
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Statistiche Spese Ricorrenti Principali ${scopeTitle}</h3>
            <p class="card-desc">Analisi 2021–2027 delle voci che si ripetono ogni anno: media, min/max, costo mensile, rincari e scostamento medio tra preventivo e consuntivo.</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <label for="select-rec-sort" style="font-size:12px;font-weight:600;color:var(--text-muted)">Ordina per:</label>
            <select id="select-rec-sort" class="select-field" style="padding:5px 9px;font-size:12.5px">
              <option value="peso" ${state.recurringSort === "peso" ? "selected" : ""}>Peso % sul bilancio</option>
              <option value="rincaro" ${state.recurringSort === "rincaro" ? "selected" : ""}>Top rincari (% 2021→27)</option>
              <option value="media" ${state.recurringSort === "media" ? "selected" : ""}>Media annua (€)</option>
            </select>
          </div>
        </div>

        <div class="recon-grid">
          <div class="recon-box">
            <div class="recon-lbl">Spese Fisse Strutturali (${esc(rec.lastAnno)})</div>
            <div class="recon-val">${rec.fissePct.toFixed(1)}% <span style="font-size:13px;font-weight:600;color:var(--text-muted)">(${fmt(rec.fisseLast)})</span></div>
            <div class="recon-sub">Assicurazione, Amministrazione, Pulizie, Fiscali, Banca, Reperib.</div>
          </div>
          <div class="recon-box">
            <div class="recon-lbl">Variabili &amp; Manutenzioni (${esc(rec.lastAnno)})</div>
            <div class="recon-val">${rec.varPctSplit.toFixed(1)}% <span style="font-size:13px;font-weight:600;color:var(--text-muted)">(${fmt(rec.varLast)})</span></div>
            <div class="recon-sub">Luce, Acqua, Verde, Spurgo, Manutenzioni ordinarie</div>
          </div>
          ${topPeso ? `
          <div class="recon-box">
            <div class="recon-lbl">Voce più pesante</div>
            <div class="recon-val" style="font-size:16px">${esc(topPeso.label)}</div>
            <div class="recon-sub">Media ${fmt(topPeso.media)}/anno (<strong>${topPeso.pesoPct.toFixed(1)}%</strong> del totale)</div>
          </div>` : ""}
          ${topRincaro ? `
          <div class="recon-box" style="background:var(--warn-soft);border-color:#fde68a">
            <div class="recon-lbl">Maggiore Rincaro Storico</div>
            <div class="recon-val text-warn" style="font-size:16px">${esc(topRincaro.label)} (${topRincaro.varPct > 0 ? "+" : ""}${topRincaro.varPct.toFixed(1)}%)</div>
            <div class="recon-sub">Da ${fmt(topRincaro.firstVal)} a ${fmt(topRincaro.lastVal)}</div>
          </div>` : ""}
        </div>

        <div class="table-wrap" style="margin-bottom:18px">
          <table class="sticky-col-2">
            <thead>
              <tr>
                <th>Voce Ricorrente</th>
                <th>Tipo</th>
                <th class="num">Media / Anno</th>
                <th class="num">Costo / Mese</th>
                <th class="num">Peso %</th>
                <th class="num">Min → Max</th>
                <th class="num">Trend 2021→27</th>
                <th class="num">Scost. Medio Cons-Prev</th>
              </tr>
            </thead>
            <tbody>
              ${sortedStats.map(s => {
                const varCls = s.varPct === null ? "text-muted" : (s.varPct >= 15 ? "text-err" : (s.varPct > 0 ? "text-warn" : "text-ok"));
                const varTxt = s.varPct === null ? "—" : `${s.varPct > 0 ? "+" : ""}${s.varPct.toFixed(1)}%`;
                const scostCls = s.avgPrevConsDiff === null ? "text-muted" : (s.avgPrevConsDiff > 20 ? "text-err" : (s.avgPrevConsDiff < -20 ? "text-ok" : "text-muted"));
                const scostTxt = s.avgPrevConsDiff === null ? "—" : fmtSigned(s.avgPrevConsDiff);
                return `
                  <tr>
                    <td><strong>${esc(s.label)}</strong></td>
                    <td><span class="badge-count ${s.tipo === "Fissa" ? "badge-info" : "badge-ok"}">${esc(s.tipo)}</span></td>
                    <td class="num"><strong>${fmt(s.media)}</strong></td>
                    <td class="num text-muted">${fmt(s.mensile)}</td>
                    <td class="num">${s.pesoPct.toFixed(1)}%</td>
                    <td class="num" style="font-size:12px">${fmt(s.minObj.v)} <span class="text-muted">(${esc(s.minObj.anno.slice(2, 4))})</span> → ${fmt(s.maxObj.v)} <span class="text-muted">(${esc(s.maxObj.anno.slice(2, 4))})</span></td>
                    <td class="num ${varCls}"><strong>${varTxt}</strong></td>
                    <td class="num ${scostCls}" title="Positivo = spesa media superiore al preventivo; Negativo = risparmio medio">${scostTxt}</td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>

        <div class="card-header" style="margin-bottom:8px">
          <div>
            <h4 style="margin:0;font-size:14.5px">Confronto Andamento per Singola Voce ${scopeTitle}</h4>
            <p class="card-desc">Clicca sulle voci per aggiungerle o rimuoverle dal grafico. Usa <strong>Base 100</strong> per confrontare la velocità di crescita %.</p>
          </div>
          <div class="mode-switch" role="group" aria-label="Modalità grafico voci">
            <button type="button" id="btn-rec-eur" class="${state.recurringMode === "eur" ? "active" : ""}">Importi (€)</button>
            <button type="button" id="btn-rec-b100" class="${state.recurringMode === "base100" ? "active" : ""}">Base 100 (%)</button>
          </div>
        </div>
        <div class="chip-bar">
          ${rec.stats.map(s => `
            <button type="button" class="voice-chip ${activeRecIds.includes(s.id) ? "active" : ""}" data-vid="${esc(s.id)}">
              ${activeRecIds.includes(s.id) ? "✓ " : ""}${esc(s.label)}
            </button>
          `).join("")}
        </div>
        <div class="chart-box"><canvas id="chart-recurring-voices"></canvas></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Tabella Comparativa Multi-Anno per Categoria${state.civico !== "ALL" ? ` (Quota Civ. ${esc(state.civico)})` : ""}</h3>
            <p class="card-desc">Aggiungi gli anni precedenti nella scheda "+ Aggiungi Storico" per estendere automaticamente questa analisi.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="sticky-col-1">
            <thead>
              <tr>
                <th>Categoria / Tabella</th>
                ${sorted.map(e => `<th class="num">${esc(e.anno)}<br><span style="font-weight:400;text-transform:none">${e.tipo === "consuntivo" ? "Consuntivo" : "Preventivo"}</span></th>`).join("")}
                ${lastTwo ? `<th class="num">Δ vs anno prec.<br><span style="font-weight:400;text-transform:none">${esc(shortAnno(lastTwo[0].anno))} → ${esc(shortAnno(lastTwo[1].anno))}</span></th>` : ""}
              </tr>
            </thead>
            <tbody>
              ${tabList.map(t => {
                const vals = sorted.map(e => {
                  const cats = (e.categorie || []).filter(c => c.tabellaId === t.id);
                  const raw = cats.reduce((acc, cat) => acc + (e.tipo === "consuntivo" ? Number(cat.consuntivo || 0) : Number(cat.preventivo || 0)), 0);
                  const mult = state.civico !== "ALL" ? (() => {
                    const savedUnit = state.unitaId;
                    state.unitaId = "ALL";
                    const m = getScopeMultiplierForTable(e, t.id);
                    state.unitaId = savedUnit;
                    return m;
                  })() : 1;
                  return CondoAudit.round2(raw * mult);
                });
                const varLastCell = lastTwo ? deltaCellHtml(vals[vals.length - 2], vals[vals.length - 1]) : "";
                return `
                  <tr>
                    <td><strong>${esc(t.nome)}</strong></td>
                    ${vals.map(v => `<td class="num ${v < 0 ? "text-ok" : ""}">${v !== 0 ? fmt(v) : "—"}</td>`).join("")}
                    ${varLastCell}
                  </tr>
                `;
              }).join("")}
            </tbody>
            <tfoot>
              <tr>
                <td>${state.civico !== "ALL" ? `Totale a carico Civ. ${esc(state.civico)}` : "Totale Gestione"}</td>
                ${sorted.map(e => {
                  if (state.civico !== "ALL") {
                    const totC = CondoAudit.sum((e.ripartoDichiarato || []).filter(r => civIds.has(r.unitaId)).map(r => r.totaleUnita));
                    return `<td class="num">${fmt(totC)}</td>`;
                  }
                  return `<td class="num">${fmt(e.tipo === "consuntivo" ? e.totaleConsuntivo : e.totalePreventivo)}</td>`;
                }).join("")}
                ${(() => {
                  if (!lastTwo) return "";
                  const calcTot = (e) => state.civico !== "ALL"
                    ? CondoAudit.sum((e.ripartoDichiarato || []).filter(r => civIds.has(r.unitaId)).map(r => r.totaleUnita))
                    : (e.tipo === "consuntivo" ? e.totaleConsuntivo : e.totalePreventivo);
                  return deltaCellHtml(calcTot(lastTwo[0]), calcTot(lastTwo[1]));
                })()}
              </tr>
            </tfoot>
          </table>
        </div>
        <div style="margin-top:12px;padding:10px 13px;background:#eff6ff;border-left:3px solid var(--primary);border-radius:6px;font-size:12.5px;line-height:1.55;color:var(--text)">
          <strong>Nota storica (storno 2019–2023):</strong> nel <strong>2021-2022</strong>, <em>Pulizia scala</em> (1.365,18 €) e <em>Manutenzione verde</em> (488,00 €) erano state addebitate in <strong>SPESE GENERALI DI GESTIONE</strong> (2.794,18 €), facendole pagare anche al Civ. 44. Nell'assemblea del <strong>20/09/2023 (Punto 1)</strong> i proprietari del Civ. 44 hanno contestato l'addebito e l'assemblea ha deliberato lo <strong>storno retroattivo (2019–2023)</strong>: per questo nel <strong>2022-2023</strong> compaiono un credito di <strong>-1.246,14 €</strong> su <em>Spese Gestione Civ. 44</em> e il corrispondente riaddebito su <em>Spese Gestione Civ. 46</em> (3.158,72 €); da allora Pulizia scala e Manutenzione verde gravano esclusivamente sul Civ. 46.
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Confronto Storico per Singola Unità${state.civico !== "ALL" ? ` — Civ. ${esc(state.civico)}` : ""}</h3>
            <p class="card-desc">Quota annua totale (somma Proprietario + Inquilino per unità) negli esercizi caricati.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="sticky-col-unit">
            <thead>
              <tr>
                <th>Unità</th>
                <th>Condomino</th>
                ${sorted.map(e => `<th class="num">${esc(e.anno)} (${e.tipo === "consuntivo" ? "Cons." : "Prev."})</th>`).join("")}
                ${lastTwo ? `<th class="num">Δ vs anno prec.<br><span style="font-weight:400;text-transform:none">${esc(shortAnno(lastTwo[0].anno))} → ${esc(shortAnno(lastTwo[1].anno))}</span></th>` : ""}
              </tr>
            </thead>
            <tbody>
              ${unitsVis.map(u => {
                const vals = sorted.map(e => {
                  const rows = (e.ripartoDichiarato || []).filter(r => r.unitaId === u.id);
                  return CondoAudit.sum(rows.map(r => r.totaleUnita));
                });
                return `
                  <tr class="${u.id === state.unitaId ? "row-highlight" : ""}">
                    <td><strong>${esc(u.codice)}</strong></td>
                    <td>${esc(displayName(u.id, "P", u.proprietario))}</td>
                    ${vals.map(v => `<td class="num">${fmt(v)}</td>`).join("")}
                    ${lastTwo ? deltaCellHtml(vals[vals.length - 2], vals[vals.length - 1]) : ""}
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    CondoCharts.renderStoricoTrend("chart-storico-trend", appData.esercizi, state.unitaId, appData, state.civico);
    CondoCharts.renderStoricoCategorie("chart-storico-cat", appData.esercizi, appData, state.civico);
    CondoCharts.renderRecurringVoicesChart(
      "chart-recurring-voices",
      rec.labels,
      rec.stats.filter(s => activeRecIds.includes(s.id)),
      state.recurringMode
    );

    document.getElementById("select-rec-sort")?.addEventListener("change", (ev) => {
      state.recurringSort = ev.target.value;
      renderStorico();
    });
    document.getElementById("btn-rec-eur")?.addEventListener("click", () => {
      state.recurringMode = "eur";
      renderStorico();
    });
    document.getElementById("btn-rec-b100")?.addEventListener("click", () => {
      state.recurringMode = "base100";
      renderStorico();
    });
    document.querySelectorAll(".voice-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        const vid = btn.dataset.vid;
        if (state.recurringSelected.includes(vid)) {
          if (state.recurringSelected.length > 1) {
            state.recurringSelected = state.recurringSelected.filter(x => x !== vid);
          }
        } else {
          state.recurringSelected = [...state.recurringSelected, vid];
        }
        renderStorico();
      });
    });
  }

  // ==================== TAB 7: CONTATTI AMMINISTRATORE ====================
  function renderContatti() {
    const el = document.getElementById("tab-contatti");
    const c = appData.condominio;
    const lista = appData.contattiAmministratore || window.CONDO_INITIAL_DATA.contattiAmministratore || [];
    const emergenza = lista.find(x => x.emergenza);
    const altri = lista.filter(x => !x.emergenza);

    function telHref(t) {
      return "tel:" + String(t).replace(/[^+\d]/g, "");
    }

    el.innerHTML = `
      ${emergenza ? `
      <div class="check-item error" style="margin-bottom:18px;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div style="display:flex;align-items:flex-start;gap:12px">
          <div class="check-icon">!</div>
          <div class="check-body">
            <h4>Pronto Intervento &amp; Reperibilità H24 — ${esc(emergenza.nome)}</h4>
            <p>${esc(emergenza.ruolo)}</p>
          </div>
        </div>
        <a href="${esc(telHref(emergenza.telefoni[0]))}" class="btn btn-danger" style="text-decoration:none;font-weight:700">
          Chiama H24: ${esc(emergenza.telefoni[0])}
        </a>
      </div>` : ""}

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Studio di Amministrazione</div>
          <div class="kpi-value" style="font-size:18px">${esc(c.amministratore)}</div>
          <div class="kpi-sub">${esc(c.indirizzoAmministratore)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Orari Ufficio</div>
          <div class="kpi-value" style="font-size:16px">Lun – Ven · 09:00 – 12:30</div>
          <div class="kpi-sub">Pomeriggio su appuntamento · Tel. <a href="tel:059254846" style="color:var(--primary);font-weight:600">${esc(c.telAmministratore || "059/254846")}</a></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Sito Web &amp; Info Generiche</div>
          <div class="kpi-value" style="font-size:16px"><a href="${esc(c.sitoAmministratore || "https://www.studiologica2.it")}" target="_blank" rel="noopener" style="color:var(--primary);text-decoration:none">www.studiologica2.it ↗</a></div>
          <div class="kpi-sub"><a href="mailto:info@studiologica2.it" style="color:var(--text-muted)">info@studiologica2.it</a></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Coordinate Versamento Rate</div>
          <div class="kpi-value" style="font-size:15px">${esc(c.banca)}</div>
          <div class="kpi-sub"><code>${esc(getIban())}</code> ${!unlockedData ? "(sblocca Area Condòmini)" : ""}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Rubrica Collaboratori per Competenza — Studio Logica 2</h3>
            <p class="card-desc">Contatti diretti suddivisi per ambito (clicca su email o telefono per scrivere o chiamare direttamente).</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Referente / Ufficio</th>
                <th>Competenza</th>
                <th>Email</th>
                <th>Telefono</th>
              </tr>
            </thead>
            <tbody>
              ${altri.map(item => `
                <tr>
                  <td><strong>${esc(item.nome)}</strong></td>
                  <td>${esc(item.ruolo)}</td>
                  <td>${item.email ? `<a href="mailto:${esc(item.email)}" style="color:var(--primary);text-decoration:none;font-weight:500">${esc(item.email)}</a>` : "<span class='text-muted'>—</span>"}</td>
                  <td style="white-space:nowrap">
                    ${(item.telefoni || []).map(t => `<a href="${esc(telHref(t))}" style="color:var(--text);text-decoration:none;font-weight:600;display:block">${esc(t)}</a>`).join("")}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ==================== TAB 8: GESTIONE STORICO ====================
  function renderGestione() {
    const el = document.getElementById("tab-gestione");

    el.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">1. Importa PDF Studio Logica 2 (Automatico)</h3>
              <p class="card-desc">Carica un file <code>SPESE CONS.</code> o <code>SPESE PREV.</code> degli anni precedenti: l'app legge i totali per categoria e precompila il modulo qui sotto.</p>
            </div>
          </div>
          <label class="dropzone" for="input-pdf-file" id="pdf-dropzone">
            <div style="font-weight:700;margin-bottom:4px">Clicca per selezionare un PDF di Studio Logica 2</div>
            <div class="text-muted" style="font-size:12.5px">Elaborato interamente nel tuo browser (nessun caricamento su server)</div>
            <input type="file" id="input-pdf-file" accept=".pdf" style="display:none" />
          </label>
          <div id="pdf-parse-status" style="margin-top:10px;font-size:12.5px"></div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Backup &amp; Condivisione su GitHub (GDPR Safe)</h3>
              <p class="card-desc">L'archivio esportato è sempre anonimizzato e sicuro per essere caricato in un repository GitHub pubblico.</p>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px">
            <button class="btn btn-primary" id="btn-export-json">Esporta Archivio JSON</button>
            <label class="btn" for="input-import-json" style="cursor:pointer">
              Importa Archivio JSON
              <input type="file" id="input-import-json" accept=".json" style="display:none" />
            </label>
            <button class="btn btn-danger" id="btn-reset-data">Ripristina Dati Iniziali</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Esercizio</th><th>Tipo</th><th class="num">Totale</th><th class="num">Azione</th></tr></thead>
              <tbody>
                ${[...appData.esercizi].sort((a, b) => b.anno.localeCompare(a.anno)).map(e => {
                  const isBase = ["2021-2022-ord", "2022-2023-ord", "2023-2024-ord", "2024-2025-ord", "2025-2026-ord", "2026-2027-ord"].includes(e.id);
                  const tot = e.tipo === "consuntivo" ? e.totaleConsuntivo : e.totalePreventivo;
                  return `
                    <tr>
                      <td><strong>${esc(e.anno)}</strong> <span class="text-muted">${esc(e.gestione || "Ordinaria")}</span></td>
                      <td>${e.tipo === "consuntivo" ? "Consuntivo" : "Preventivo"}</td>
                      <td class="num">${fmt(tot)}</td>
                      <td class="num">
                        ${isBase ? `<span class="text-muted" style="font-size:11.5px">Base</span>` : `<button class="btn btn-danger btn-sm btn-del-es" data-id="${esc(e.id)}">Elimina</button>`}
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">2. Aggiungi Esercizio Storico (es. 2024-2025, 2023-2024 o Gestione Straordinaria)</h3>
            <p class="card-desc">Inserisci i totali per categoria: l'app calcola automaticamente il riparto teorico per tutte le 10 unità e aggiorna subito i grafici storici.</p>
          </div>
        </div>
        <form id="form-add-esercizio">
          <div class="form-grid">
            <div class="field">
              <label for="f-anno">Anno Esercizio (es. 2024-2025)</label>
              <input type="text" id="f-anno" class="input" placeholder="2024-2025" required pattern="\\d{4}-\\d{4}" />
            </div>
            <div class="field">
              <label for="f-tipo">Tipo Rendiconto</label>
              <select id="f-tipo" class="select-field">
                <option value="consuntivo">Consuntivo</option>
                <option value="preventivo">Preventivo</option>
              </select>
            </div>
            <div class="field">
              <label for="f-gestione">Gestione</label>
              <input type="text" id="f-gestione" class="input" value="Ordinaria" placeholder="Ordinaria / Straordinaria" />
            </div>
            <div class="field">
              <label for="f-prev-tot">Totale Preventivo (€, opzionale se Cons.)</label>
              <input type="number" step="0.01" id="f-prev-tot" class="input" placeholder="10000.00" />
            </div>
          </div>

          <h4 style="margin:12px 0 8px;font-size:13.5px">Importi per Tabella di Riparto (€)</h4>
          <div class="form-grid">
            ${appData.tabelle.map(t => `
              <div class="field">
                <label for="f-cat-${esc(t.id)}">${esc(t.nome)}</label>
                <input type="number" step="0.01" min="0" id="f-cat-${esc(t.id)}" class="input f-cat-input" data-tab="${esc(t.id)}" value="0" />
              </div>
            `).join("")}
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:14px;padding-top:12px;border-top:1px solid var(--border)">
            <div style="font-size:14px">Totale calcolato dalle categorie: <strong id="f-tot-live">0,00 €</strong></div>
            <button type="submit" class="btn btn-primary">Salva Esercizio nello Storico</button>
          </div>
        </form>
      </div>
    `;

    function updateFormLiveTotal() {
      let tot = 0;
      document.querySelectorAll(".f-cat-input").forEach(inp => { tot += parseFloat(inp.value) || 0; });
      document.getElementById("f-tot-live").textContent = fmt(tot);
    }
    document.querySelectorAll(".f-cat-input").forEach(inp => inp.addEventListener("input", updateFormLiveTotal));

    document.getElementById("input-pdf-file")?.addEventListener("change", async (ev) => {
      const file = ev.target.files?.[0];
      if (!file) return;
      const statusEl = document.getElementById("pdf-parse-status");
      statusEl.innerHTML = `<span class="text-muted">Lettura PDF in corso...</span>`;
      try {
        const parsed = await CondoIO.parseStudioLogicaSpesePdf(file);
        if (parsed.anno) document.getElementById("f-anno").value = parsed.anno;
        document.getElementById("f-tipo").value = parsed.tipo;
        document.getElementById("f-gestione").value = parsed.gestione || "Ordinaria";
        if (parsed.totalePreventivo) document.getElementById("f-prev-tot").value = parsed.totalePreventivo;
        document.querySelectorAll(".f-cat-input").forEach(inp => { inp.value = "0"; });
        parsed.categorie.forEach(c => {
          const inp = document.getElementById(`f-cat-${c.tabellaId}`);
          if (inp) {
            const val = parsed.tipo === "consuntivo" ? (c.consuntivo ?? c.preventivo) : c.preventivo;
            inp.value = String(val || 0);
          }
        });
        updateFormLiveTotal();
        statusEl.innerHTML = `<span class="text-ok"><strong>PDF letto!</strong> Rilevato ${esc(parsed.anno || "anno da completare")} (${esc(parsed.tipo)}), ${parsed.categorie.length} categorie estratte.</span>`;
        showToast("PDF importato nel modulo! Verifica e salva.");
      } catch (err) {
        statusEl.innerHTML = `<span class="text-err">Errore lettura PDF: ${esc(err.message)}</span>`;
      }
      ev.target.value = "";
    });

    document.getElementById("form-add-esercizio")?.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const anno = document.getElementById("f-anno").value.trim();
      const tipo = document.getElementById("f-tipo").value;
      const gestione = document.getElementById("f-gestione").value.trim() || "Ordinaria";
      const prevTotInput = parseFloat(document.getElementById("f-prev-tot").value);

      const categorie = [];
      let sumCat = 0;
      appData.tabelle.forEach(t => {
        const val = CondoAudit.round2(parseFloat(document.getElementById(`f-cat-${t.id}`).value) || 0);
        if (val > 0) {
          sumCat = CondoAudit.round2(sumCat + val);
          categorie.push({
            tabellaId: t.id,
            nome: t.nome,
            preventivo: val,
            consuntivo: tipo === "consuntivo" ? val : null,
            voci: [{ nome: "Totale voce storica", preventivo: val, consuntivo: tipo === "consuntivo" ? val : null, movimenti: [] }]
          });
        }
      });

      if (sumCat <= 0) {
        showToast("Inserisci almeno un importo maggiore di 0.");
        return;
      }

      const [startYear, endYear] = anno.split("-");
      const newEs = {
        id: `${anno}-${tipo}-${gestione.toLowerCase().replace(/[^a-z0-9]/g, "")}-${Date.now().toString(36)}`,
        anno,
        tipo,
        gestione,
        dal: `${startYear}-09-01`,
        al: `${endYear}-08-31`,
        totalePreventivo: !isNaN(prevTotInput) && prevTotInput > 0 ? prevTotInput : sumCat,
        totaleConsuntivo: tipo === "consuntivo" ? sumCat : null,
        totaleSpesePersonali: 0,
        totaleGenerale: sumCat,
        categorie,
        spesePersonali: [],
        ripartoDichiarato: [],
        bilancioPatrimoniale: null
      };

      const { righeTeoriche } = CondoAudit.calcolaRipartoTeorico(appData, newEs);
      newEs.ripartoDichiarato = righeTeoriche.map(r => ({
        unitaId: r.unitaId,
        ruolo: r.ruolo,
        nome: r.nome,
        quote: r.quote,
        arr: 0,
        spPers: 0,
        totaleUnita: r.totaleTeorico,
        saldoPrec: 0,
        anticipiPagati: 0,
        saldoFinale: r.totaleTeorico
      }));
      newEs.totaliRipartoDichiarato = { totaleUnita: sumCat, saldoPrec: 0, anticipiPagati: 0, saldoFinale: sumCat };

      appData.esercizi.push(newEs);
      state.esercizioId = newEs.id;
      saveData();
      savePrefs();
      showToast(`Esercizio ${anno} aggiunto allo storico!`);
      renderAll();
    });

    document.getElementById("btn-export-json")?.addEventListener("click", () => {
      CondoIO.exportJson(appData);
      showToast("Archivio JSON anonimizzato esportato!");
    });

    document.getElementById("input-import-json")?.addEventListener("change", async (ev) => {
      const file = ev.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!parsed.esercizi || !Array.isArray(parsed.esercizi)) throw new Error("Struttura JSON non valida.");
        appData = parsed;
        state.esercizioId = appData.esercizi[0].id;
        saveData();
        savePrefs();
        showToast("Archivio JSON importato!");
        renderAll();
      } catch (err) {
        showToast("Errore importazione JSON: " + err.message);
      }
      ev.target.value = "";
    });

    document.getElementById("btn-reset-data")?.addEventListener("click", () => {
      if (!confirm("Ripristinare i dati iniziali (2025-2026 e 2026-2027) eliminando le aggiunte locali?")) return;
      localStorage.removeItem(STORAGE_DATA_KEY);
      appData = JSON.parse(JSON.stringify(window.CONDO_INITIAL_DATA));
      state.esercizioId = appData.esercizi[0].id;
      savePrefs();
      showToast("Dati iniziali ripristinati.");
      renderAll();
    });

    document.querySelectorAll(".btn-del-es").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        appData.esercizi = appData.esercizi.filter(e => e.id !== id);
        if (state.esercizioId === id) state.esercizioId = appData.esercizi[0].id;
        saveData();
        savePrefs();
        showToast("Esercizio eliminato.");
        renderAll();
      });
    });
  }

  // ==================== TAB 9: GUIDA ALL'USO ====================
  function renderGuida() {
    const el = document.getElementById("tab-guida");

    el.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Guida all'uso di CondoCheck — Condominio TERMINAL</h3>
            <p class="card-desc">Manuale completo per leggere i bilanci, verificare la correttezza delle quote, simulare assemblee e gestire lo storico.</p>
          </div>
          <button class="btn btn-sm no-print" onclick="window.print()">Stampa Guida</button>
        </div>

        <div class="unit-banner" style="margin-bottom:16px">
          <div>
            <h2 style="font-size:15.5px">Inizia in 30 secondi</h2>
            <p>1) Scegli il <strong>Civico</strong> (<em>Tutti</em>, <em>Solo Civ. 44</em> o <em>Solo Civ. 46</em>) e l'<strong>Esercizio</strong> in alto · 2) Seleziona <strong>La mia Unità</strong> per personalizzare tabelle e grafici · 3) Clicca <strong>🔒 Area Condòmini</strong> e inserisci la password condominiale per vedere nominativi reali e IBAN completo.</p>
          </div>
        </div>

        <details class="cat-block" open>
          <summary class="cat-summary"><span>1. Barra superiore: Filtro Civico, Selettori, Privacy GDPR e Installazione App</span></summary>
          <div class="cat-details" style="font-size:13.5px">
            <ul style="margin:0;padding-left:18px;line-height:1.7">
              <li><strong>Selettore Civico (<code>Tutti | Solo Civ. 44 | Solo Civ. 46</code>)</strong>: permette di isolare i dati del proprio civico (<strong>Civ. 44</strong> = Unità 1 e 8, 267/1000 generali; <strong>Civ. 46</strong> = Unità 2–7 e 9–10, 733/1000 generali). Tutte le schede si adattano automaticamente: nasconde le spese e le scadenze dell'altro civico, calcola i subtotali del civico (spese esclusive + quota spese comuni) e attiva il <em>Condominio Parziale</em> nel Simulatore Quorum.</li>
              <li><strong>Selettore Esercizio</strong>: permette di passare tra tutti gli esercizi archiviati (dal <strong>2021-2022</strong> al <strong>2026-2027</strong>).</li>
              <li><strong>Selettore "La mia Unità"</strong>: si filtra automaticamente sul civico scelto; selezionando la tua unità, KPI, grafici, banner rate e colonne quote in <em>Spese &amp; Movimenti</em> mostrano i tuoi importi esatti e la tua riga viene evidenziata in azzurro.</li>
              <li><strong>🔒 Area Condòmini (Privacy GDPR)</strong>: per tutelare la privacy su GitHub Pages, nel codice pubblico non è presente alcun cognome né l'IBAN completo. I dati sensibili sono cifrati (AES-256) e vengono decifrati <strong>solo temporaneamente nella memoria del tuo browser</strong> inserendo la password condominiale. Cliccando di nuovo <em>🔓 Area Sbloccata</em> puoi ribloccare subito la vista.</li>
              <li><strong>📲 Installa App (PWA)</strong>: se non hai ancora installato l'app sul telefono o sul PC, compare questo pulsante blu per aggiungerla come app <strong>Terminal</strong> alla schermata Home (funziona anche offline).</li>
            </ul>
          </div>
        </details>

        <details class="cat-block" open>
          <summary class="cat-summary"><span>2. Panoramica &amp; Cassa (Art. 1130-bis c.c.)</span></summary>
          <div class="cat-details" style="font-size:13.5px">
            <ul style="margin:0;padding-left:18px;line-height:1.7">
              <li><strong>Banner Scadenze Rate Correnti</strong>: sempre visibile in cima, evidenzia le date di scadenza dell'esercizio in corso (es. <em>1ª Rata 31/10/2026</em> e <em>2ª Rata 31/03/2027</em>), i giorni mancanti, l'importo esatto per la tua unità (o il totale condominio) e il tasto rapido <em>Copia IBAN</em>.</li>
              <li><strong>KPI e Grafici</strong>: mostrano il totale delle spese, il risparmio/scostamento rispetto al preventivo, lo stato della verifica contabile e due grafici interattivi (composizione percentuale per tabella e confronto Preventivo vs Consuntivo).</li>
              <li><strong>Piano Rate</strong> (negli esercizi preventivi): riepilogo delle rate con evidenziazione della colonna della prossima scadenza.</li>
              <li><strong>Cassa vs Competenza &amp; Flussi di Cassa</strong>: riconcilia l'Attivo di cassa (saldo c/c Credem + crediti) con gli impegni effettivi (debiti verso fornitori e condòmini), calcola l'<em>Avanzo netto di cassa reale</em> e mostra il grafico mensile dei flussi stimati 2026/27 per verificare che il conto resti sempre in attivo.</li>
            </ul>
          </div>
        </details>

        <details class="cat-block">
          <summary class="cat-summary"><span>3. Verifica Riparto (Audit Contabile Indipendente)</span></summary>
          <div class="cat-details" style="font-size:13.5px">
            <p style="margin-top:0">È il cuore di controllo dell'app: esegue verifiche matematiche indipendenti sui numeri dell'amministratore e assegna un semaforo (<strong>✓ OK</strong>, <strong>! Avviso</strong>, <strong>✕ Errore</strong>):</p>
            <ul style="margin:0;padding-left:18px;line-height:1.7">
              <li><strong>Tabelle Millesimali</strong>: controlla che le basi sommino esattamente a 1000 millesimi (o 9/10 quote per Parti Uguali).</li>
              <li><strong>Quadratura Spese</strong>: risomma ogni singola fattura/movimento verificando che coincida al centesimo con i subtotali di voce, categoria e totale gestione.</li>
              <li><strong>Ricalcolo Indipendente del Riparto</strong>: ricalcola la quota di ogni unità e separa correttamente <strong>Proprietario (P)</strong> e <strong>Inquilino (I)</strong> (es. Unità 7), segnalando scostamenti oltre la soglia di arrotondamento (±0,05 €). Gestisce anche le variazioni storiche (es. Parti Uguali su 10 quote nel 2022–2024 vs 9 quote dal 2025).</li>
              <li><strong>Continuità Saldi &amp; Rate</strong>: controlla che il saldo finale del consuntivo coincida con il saldo iniziale riportato nell'esercizio successivo e che la somma delle rate corrisponda al totale dovuto.</li>
              <li><strong>Analisi Anomalie</strong>: segnala automaticamente rincari anomali dei canoni ricorrenti (es. pulizie scala, bolli bancari) e sovrapposizioni di date nelle bollette delle utenze (es. acqua).</li>
              <li><strong>Esporta / Stampa</strong>: puoi scaricare il riparto in formato CSV (Excel) oppure cliccare <em>Stampa Report Assemblea</em> per ottenere una versione pulita pronta su carta o PDF.</li>
            </ul>
          </div>
        </details>

        <details class="cat-block">
          <summary class="cat-summary"><span>4. Spese &amp; Movimenti</span></summary>
          <div class="cat-details" style="font-size:13.5px">
            <ul style="margin:0;padding-left:18px;line-height:1.7">
              <li><strong>Riepilogo gerarchico</strong>: clicca sul titolo di una categoria per aprirla o chiuderla e confrontare Preventivo, Consuntivo, Scostamento e la <strong>Quota della tua unità</strong> su ogni singola voce.</li>
              <li><strong>Registro Dettagliato Fatture</strong> (negli esercizi consuntivi): permette di cercare istantaneamente per parola chiave (es. <em>"AXA"</em>, <em>"pulizie"</em>, <em>"estintore"</em>, numero documento), filtrare per categoria o fornitore e scaricare l'elenco filtrato in CSV.</li>
            </ul>
          </div>
        </details>

        <details class="cat-block">
          <summary class="cat-summary"><span>5. Scadenzario &amp; Impianti</span></summary>
          <div class="cat-details" style="font-size:13.5px">
            <ul style="margin:0;padding-left:18px;line-height:1.7">
              <li>Raccoglie sia le <strong>scadenze delle rate</strong> sia gli <strong>obblighi di legge, impianti e contratti</strong> (verifica messa a terra DPR 462/01 quinquennale, estintori semestrali, rinnovo polizza AXA, spurgo fosse, manutenzione verde, adempimenti fiscali).</li>
              <li>Il bordo superiore colorato indica lo stato: <strong class="text-err">Rosso</strong> = scaduto, <strong class="text-warn">Giallo</strong> = in scadenza entro 60 giorni, <strong class="text-ok">Verde</strong> = regolare.</li>
              <li>Cliccando <strong>✓ Segna eseguito (+rinnova)</strong> la scadenza viene automaticamente aggiornata al ciclo successivo in base alla cadenza in mesi. In fondo puoi aggiungere nuove scadenze personalizzate.</li>
            </ul>
          </div>
        </details>

        <details class="cat-block">
          <summary class="cat-summary"><span>6. Simulatore Lavori Straordinari &amp; Calcolatore Quorum (Art. 1136 c.c.)</span></summary>
          <div class="cat-details" style="font-size:13.5px">
            <ul style="margin:0;padding-left:18px;line-height:1.7">
              <li><strong>Simulatore Spese Straordinarie</strong>: inserisci l'importo di un preventivo (es. rifacimento cancello, tinteggiatura, tetto), scegli la tabella millesimale applicabile, il numero di rate e l'eventuale detrazione fiscale (36% o 50% in 10 anni). L'app calcola subito quota totale, singola rata, recupero IRPEF annuo e costo netto effettivo per ogni unità.</li>
              <li><strong>Calcolatore Quorum Assembleari &amp; Condominio Parziale</strong>: scegli il tipo di delibera (<em>2ª Convocazione Ordinaria</em>, <em>Lavori Straordinari / Nomina Amm.</em>, <em>Innovazioni</em>, <em>Unanimità</em>) e imposta Presenza/Delega/Assenza e Voto. Sull'intero condominio conta le <strong>9 teste effettive</strong> (Unità 9 + 10 = 1 sola testa, 149 millesimi); selezionando <strong>Solo Civ. 44</strong> o <strong>Solo Civ. 46</strong> passa automaticamente alla modalità <strong>Condominio Parziale (Art. 1123 c. 3 c.c.)</strong> (Civ. 44 = 2 teste / 1000 mill.; Civ. 46 = 7 teste / 1000 mill.).</li>
            </ul>
          </div>
        </details>

        <details class="cat-block">
          <summary class="cat-summary"><span>7. Storico &amp; Analisi e + Aggiungi Storico</span></summary>
          <div class="cat-details" style="font-size:13.5px">
            <ul style="margin:0;padding-left:18px;line-height:1.7">
              <li><strong>Storico &amp; Analisi + Statistiche Spese Ricorrenti</strong>: confronta graficamente e numericamente tutti gli esercizi archiviati (dal <strong>2021-2022</strong> al <strong>2026-2027</strong>), sia per totale condominio, sia per civico o singola unità. Include il cruscotto dedicato alle <strong>voci ricorrenti principali</strong> (media annua, costo mensile, min/max, peso %, rincaro storico, divisione <em>Fisse vs Variabili</em>, scostamento medio Preventivo/Consuntivo e grafico a linee selezionabile con vista <strong>Importi €</strong> o <strong>Base 100</strong>).</li>
              <li><strong>Importazione PDF Studio Logica 2</strong> (in <em>+ Aggiungi Storico</em>): trascina o seleziona un PDF <code>SPESE CONS.</code> o <code>SPESE PREV.</code> degli anni precedenti; l'app estrae i totali direttamente nel browser e precompila il modulo di inserimento.</li>
              <li><strong>Inserimento manuale &amp; Condivisione JSON</strong>: puoi inserire qualsiasi esercizio storico o straordinario; le aggiunte restano salvate nel tuo browser. Per condividerle con tutti gli altri condòmini su GitHub Pages, clicca <strong>Esporta Archivio JSON</strong> (sempre anonimizzato) e aggiorna <code>data/initial-data.js</code> nel repository.</li>
            </ul>
          </div>
        </details>

        <details class="cat-block">
          <summary class="cat-summary"><span>8. Contatti Amministratore &amp; Emergenze H24</span></summary>
          <div class="cat-details" style="font-size:13.5px">
            <p style="margin:0;line-height:1.7">Raccoglie sede, orari di ufficio e la rubrica completa di <strong>Studio Logica 2 SRL</strong> suddivisa per competenza (manutenzioni/sinistri, versamenti, solleciti/subentri, fornitori). In alto è evidenziato in rosso il pulsante <strong>Chiama H24</strong> per le emergenze urgenti di pronto intervento.</p>
          </div>
        </details>

        <details class="cat-block">
          <summary class="cat-summary"><span>9. Glossario Rapido &amp; Domande Frequenti (FAQ)</span></summary>
          <div class="cat-details" style="font-size:13.5px">
            <ul style="margin:0;padding-left:18px;line-height:1.7">
              <li><strong>Cosa significa un saldo con il segno meno (es. <code>-154,02 €</code>)?</strong> Nella contabilità condominiale di Studio Logica 2 il segno <strong>meno (-)</strong> indica un <strong>credito a tuo favore</strong> (hai versato più di quanto effettivamente speso a consuntivo). Viene scalato automaticamente dalla 1ª rata dell'anno successivo.</li>
              <li><strong>Differenza tra Preventivo e Consuntivo</strong>: il <em>Preventivo</em> è la stima delle spese per l'anno che inizia (su cui si calcolano le rate); il <em>Consuntivo</em> è il bilancio reale a fine anno (31 agosto) basato sulle fatture effettive.</li>
              <li><strong>Proprietario (P) vs Inquilino (I)</strong>: se un appartamento è in affitto (es. Unità 7), le spese di <em>Proprietà</em> (assicurazione, amministrazione, manutenzioni straordinarie) spettano al Proprietario (P), mentre le spese di <em>Gestione e Scala</em> (pulizie, luce, acqua, verde, spurgo) spettano all'Inquilino (I).</li>
              <li><strong>Come so quando ci sono nuovi dati o aggiornamenti?</strong> Quando viene pubblicata una nuova versione su GitHub Pages, in basso appare automaticamente il banner scuro <strong>"Nuova versione disponibile!"</strong>: basta cliccare <strong>Aggiorna ora</strong>.</li>
            </ul>
          </div>
        </details>
      </div>
    `;
  }

  // ==================== NAVIGAZIONE & MODALE PASSWORD ====================
  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".nav-tab").forEach(b => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach(p => {
      p.classList.toggle("active", p.id === `tab-${tabId}`);
    });
    renderActiveTab();
  }

  function renderActiveTab() {
    const es = getCurrentEsercizio();
    const prevEs = getPreviousEsercizio(es);
    const auditRes = CondoAudit.auditEsercizio(appData, es, prevEs);
    updateAuditBadge(auditRes);
    updateScadenzarioBadge();

    if (state.activeTab === "panoramica") renderPanoramica(es, auditRes);
    else if (state.activeTab === "verifica") renderVerifica(es, auditRes);
    else if (state.activeTab === "spese") renderSpese(es);
    else if (state.activeTab === "scadenzario") renderScadenzario();
    else if (state.activeTab === "simulatore") renderSimulatore();
    else if (state.activeTab === "storico") renderStorico();
    else if (state.activeTab === "contatti") renderContatti();
    else if (state.activeTab === "gestione") renderGestione();
    else if (state.activeTab === "guida") renderGuida();
  }

  function renderAll() {
    populateHeaderSelectors();
    renderActiveTab();
  }

  function openUnlockModal() {
    const modal = document.getElementById("modal-unlock");
    const inp = document.getElementById("input-unlock-pass");
    const err = document.getElementById("unlock-error");
    err.textContent = "";
    inp.value = "";
    modal.classList.add("open");
    setTimeout(() => inp.focus(), 50);
  }

  function closeUnlockModal() {
    document.getElementById("modal-unlock").classList.remove("open");
  }

  function init() {
    if (window.pdfjsLib) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
    }

    appData = loadData();
    loadPrefs();

    document.getElementById("select-civico")?.addEventListener("change", (ev) => {
      state.civico = ev.target.value;
      state.filterTabella = "ALL";
      const unitsVis = getFilteredUnits();
      if (state.unitaId !== "ALL" && !unitsVis.some(u => u.id === state.unitaId)) {
        state.unitaId = "ALL";
      }
      savePrefs();
      renderAll();
    });

    document.getElementById("select-esercizio").addEventListener("change", (ev) => {
      state.esercizioId = ev.target.value;
      state.searchQuery = "";
      state.filterTabella = "ALL";
      state.filterFornitore = "ALL";
      savePrefs();
      renderActiveTab();
    });

    document.getElementById("select-unita").addEventListener("change", (ev) => {
      state.unitaId = ev.target.value;
      savePrefs();
      renderActiveTab();
    });

    document.getElementById("btn-open-guida")?.addEventListener("click", () => {
      switchTab("guida");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("btn-privacy-lock").addEventListener("click", () => {
      if (unlockedData) {
        unlockedData = null;
        showToast("Area Condòmini bloccata (vista anonimizzata attiva).");
        renderAll();
      } else {
        openUnlockModal();
      }
    });

    document.getElementById("btn-unlock-cancel").addEventListener("click", closeUnlockModal);
    document.getElementById("modal-unlock").addEventListener("click", (ev) => {
      if (ev.target.id === "modal-unlock") closeUnlockModal();
    });

    document.getElementById("form-unlock").addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const pass = document.getElementById("input-unlock-pass").value;
      const errEl = document.getElementById("unlock-error");
      errEl.textContent = "";
      try {
        unlockedData = await CondoCrypto.unlock(pass, window.CONDO_ENCRYPTED_SENSITIVE);
        closeUnlockModal();
        showToast("Area Condòmini sbloccata per questa sessione.");
        renderAll();
      } catch (err) {
        errEl.textContent = err.message || "Password non corretta.";
      }
    });

    document.querySelectorAll(".nav-tab").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    renderAll();
  }

  window.addEventListener("DOMContentLoaded", init);
})();
