/**
 * Gestione grafici interattivi con Chart.js
 */
window.CondoCharts = (function () {
  const instances = {};

  function destroy(id) {
    if (instances[id]) {
      instances[id].destroy();
      delete instances[id];
    }
  }

  const PALETTE = [
    "#1d4ed8", "#0d9488", "#d97706", "#7c3aed",
    "#e11d48", "#0284c7", "#16a34a", "#64748b"
  ];

  function getScopeMultiplier(data, esercizio, unitaId, civico, tabellaId) {
    if (!data) return 1;
    const isAllUnits = !unitaId || unitaId === "ALL";
    const isAllCiv = !civico || civico === "ALL";
    if (isAllUnits && isAllCiv) return 1;

    const overrides = (esercizio && esercizio.millesimiOverride) || {};
    function getMill(u) {
      if (overrides[tabellaId] && overrides[tabellaId][u.id] !== undefined) {
        return Number(overrides[tabellaId][u.id]);
      }
      return Number((u.millesimi && u.millesimi[tabellaId]) || 0);
    }

    const totalBase = (data.unita || []).reduce((acc, u) => acc + getMill(u), 0);
    if (totalBase <= 0) return 0;

    const targetUnits = !isAllUnits
      ? (data.unita || []).filter(u => u.id === unitaId)
      : (data.unita || []).filter(u => u.civico === civico);

    const sumTarget = targetUnits.reduce((acc, u) => acc + getMill(u), 0);
    return sumTarget / totalBase;
  }

  function renderCategoryDoughnut(canvasId, esercizio, data, unitaId, civico) {
    if (!window.Chart) return;
    destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const isCons = esercizio.tipo === "consuntivo";
    const items = (esercizio.categorie || []).map(c => {
      const mult = getScopeMultiplier(data, esercizio, unitaId, civico, c.tabellaId);
      const raw = isCons ? (c.consuntivo || 0) : (c.preventivo || 0);
      return {
        label: c.nome.replace(/^SPESE\s+(DI\s+)?/i, ""),
        val: Math.round(raw * mult * 100) / 100
      };
    }).filter(x => x.val > 0);

    const labels = items.map(x => x.label);
    const values = items.map(x => x.val);

    instances[canvasId] = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels,
        datasets: [{
          data: values,
          backgroundColor: PALETTE.slice(0, items.length),
          borderWidth: 2,
          borderColor: "#ffffff"
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "right", labels: { boxWidth: 12, font: { size: 11.5 } } },
          tooltip: {
            callbacks: {
              label: (item) => {
                const total = values.reduce((a, b) => a + b, 0);
                const pct = total > 0 ? ((item.raw / total) * 100).toFixed(1) : 0;
                return ` ${item.label}: ${item.raw.toLocaleString("it-IT", { minimumFractionDigits: 2 })} € (${pct}%)`;
              }
            }
          }
        }
      }
    });
  }

  function renderPrevVsConsBar(canvasId, esercizio, data, unitaId, civico) {
    if (!window.Chart) return;
    destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const cats = (esercizio.categorie || []).filter(c => {
      const mult = getScopeMultiplier(data, esercizio, unitaId, civico, c.tabellaId);
      return mult > 0;
    });
    const labels = cats.map(c => c.nome.replace(/^SPESE\s+(DI\s+)?/i, "").replace("PROPRIETA'", "PROP."));
    const prevVals = cats.map(c => Math.round((c.preventivo || 0) * getScopeMultiplier(data, esercizio, unitaId, civico, c.tabellaId) * 100) / 100);
    const consVals = cats.map(c => c.consuntivo !== null && c.consuntivo !== undefined
      ? Math.round(c.consuntivo * getScopeMultiplier(data, esercizio, unitaId, civico, c.tabellaId) * 100) / 100
      : null);

    const datasets = [
      {
        label: "Preventivo",
        data: prevVals,
        backgroundColor: "rgba(29, 78, 216, 0.78)",
        borderRadius: 5
      }
    ];

    if (esercizio.tipo === "consuntivo") {
      datasets.push({
        label: "Consuntivo",
        data: consVals,
        backgroundColor: "rgba(13, 148, 136, 0.85)",
        borderRadius: 5
      });
    }

    instances[canvasId] = new Chart(ctx, {
      type: "bar",
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "top" },
          tooltip: {
            callbacks: {
              label: (i) => ` ${i.dataset.label}: ${Number(i.raw || 0).toLocaleString("it-IT", { minimumFractionDigits: 2 })} €`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: (v) => v.toLocaleString("it-IT") + " €" }
          }
        }
      }
    });
  }

  function renderStoricoTrend(canvasId, esercizi, selectedUnitId, data, civico) {
    if (!window.Chart) return;
    destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const sorted = [...esercizi].sort((a, b) => a.anno.localeCompare(b.anno));
    const labels = sorted.map(e => `${e.anno} (${e.tipo === "consuntivo" ? "Cons." : "Prev."})`);

    const civUnitIds = (data && civico && civico !== "ALL")
      ? new Set((data.unita || []).filter(u => u.civico === civico).map(u => u.id))
      : null;

    let prevData, consData, title;
    if (selectedUnitId && selectedUnitId !== "ALL") {
      title = `Spesa Unità ${selectedUnitId}`;
      prevData = sorted.map(e => {
        if (e.tipo === "preventivo") {
          const rows = (e.ripartoDichiarato || []).filter(r => r.unitaId === selectedUnitId);
          return Math.round(rows.reduce((a, r) => a + (r.totaleUnita || 0), 0) * 100) / 100;
        }
        return null;
      });
      consData = sorted.map(e => {
        if (e.tipo === "consuntivo") {
          const rows = (e.ripartoDichiarato || []).filter(r => r.unitaId === selectedUnitId);
          return Math.round(rows.reduce((a, r) => a + (r.totaleUnita || 0), 0) * 100) / 100;
        }
        return null;
      });
    } else if (civUnitIds) {
      title = `Totale Civ. ${civico}`;
      prevData = sorted.map(e => {
        if (e.tipo === "preventivo") {
          const rows = (e.ripartoDichiarato || []).filter(r => civUnitIds.has(r.unitaId));
          return Math.round(rows.reduce((a, r) => a + (r.totaleUnita || 0), 0) * 100) / 100;
        }
        return null;
      });
      consData = sorted.map(e => {
        if (e.tipo === "consuntivo") {
          const rows = (e.ripartoDichiarato || []).filter(r => civUnitIds.has(r.unitaId));
          return Math.round(rows.reduce((a, r) => a + (r.totaleUnita || 0), 0) * 100) / 100;
        }
        return null;
      });
    } else {
      title = "Totale Condominio";
      prevData = sorted.map(e => e.totalePreventivo || null);
      consData = sorted.map(e => e.tipo === "consuntivo" ? (e.totaleConsuntivo || null) : null);
    }

    instances[canvasId] = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: `${title} - Preventivo`,
            data: prevData,
            backgroundColor: "rgba(29, 78, 216, 0.72)",
            borderRadius: 6
          },
          {
            label: `${title} - Consuntivo`,
            data: consData,
            backgroundColor: "rgba(5, 150, 105, 0.85)",
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "top" },
          tooltip: {
            callbacks: {
              label: (i) => i.raw !== null
                ? ` ${i.dataset.label}: ${Number(i.raw).toLocaleString("it-IT", { minimumFractionDigits: 2 })} €`
                : ""
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: (v) => v.toLocaleString("it-IT") + " €" }
          }
        }
      }
    });
  }

  function renderStoricoCategorie(canvasId, esercizi, data, civico) {
    if (!window.Chart) return;
    destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const sorted = [...esercizi].sort((a, b) => a.anno.localeCompare(b.anno));
    const labels = sorted.map(e => `${e.anno} (${e.tipo === "consuntivo" ? "Cons." : "Prev."})`);

    const allTabIds = [
      { id: "prop_generali", label: "Prop. Generali" },
      { id: "parti_uguali", label: "Parti Uguali" },
      { id: "parti_uguali_civ46", label: "Parti Ug. Civ.46" },
      { id: "prop_civ44", label: "Prop. Civ. 44" },
      { id: "prop_civ46", label: "Prop. Civ. 46" },
      { id: "gest_generali", label: "Gest. Generali" },
      { id: "gest_civ44", label: "Gest. Civ. 44" },
      { id: "gest_civ46", label: "Gest. Civ. 46" },
      { id: "scala_civ44", label: "Scala Civ. 44" },
      { id: "scala_civ46", label: "Scala Civ. 46" }
    ].filter(t => {
      if (civico === "44" && t.id.includes("civ46")) return false;
      if (civico === "46" && t.id.includes("civ44")) return false;
      return sorted.some(e => {
        const cat = (e.categorie || []).find(c => c.tabellaId === t.id);
        return cat && ((e.tipo === "consuntivo" ? (cat.consuntivo || 0) : (cat.preventivo || 0)) !== 0);
      });
    });

    const datasets = allTabIds.map((t, idx) => ({
      label: t.label,
      data: sorted.map(e => {
        const mult = getScopeMultiplier(data, e, "ALL", civico, t.id);
        const cats = (e.categorie || []).filter(c => c.tabellaId === t.id);
        const raw = cats.reduce((acc, cat) => acc + (e.tipo === "consuntivo" ? (cat.consuntivo || 0) : (cat.preventivo || 0)), 0);
        return Math.round(raw * mult * 100) / 100;
      }),
      backgroundColor: PALETTE[idx % PALETTE.length],
      borderRadius: 4
    }));

    instances[canvasId] = new Chart(ctx, {
      type: "bar",
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12 } },
          tooltip: {
            callbacks: {
              label: (i) => ` ${i.dataset.label}: ${Number(i.raw || 0).toLocaleString("it-IT", { minimumFractionDigits: 2 })} €`
            }
          }
        },
        scales: {
          x: { stacked: true },
          y: {
            stacked: true,
            beginAtZero: true,
            ticks: { callback: (v) => v.toLocaleString("it-IT") + " €" }
          }
        }
      }
    });
  }

  /**
   * Calendario Flussi di Cassa Stimati 2026/27 (Entrate Rate vs Uscite Ricorrenti + Curva Saldo c/c)
   */
  function renderCashFlowChart(canvasId, saldoIniziale, debitiFornitori, rateTotali) {
    if (!window.Chart) return;
    destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const mesi = ["Set 26", "Ott 26", "Nov 26", "Dic 26", "Gen 27", "Feb 27", "Mar 27", "Apr 27", "Mag 27", "Giu 27", "Lug 27", "Ago 27"];
    const r1 = Number(rateTotali?.rata1 || 3563.24);
    const r2 = Number(rateTotali?.rata2 || 4681.00);
    const entrate = [0, r1, 0, 0, 0, 0, r2, 0, 0, 0, 0, 0];

    // Uscite stimate mensili basate sul preventivo 2026/27 + liquidazione debiti fornitori residui a Set/Ott
    const debSet = Math.round((debitiFornitori || 716.61) * 100) / 100;
    const uscite = [
      Math.round((debSet + 167 + 75 + 12) * 100) / 100,       // Set: debiti prec + pulizie + reperib + banca
      Math.round((1680 + 167 + 182 + 35 + 12) * 100) / 100,   // Ott: AXA + pulizie + luce + acqua + banca
      Math.round((167 + 85 + 12) * 100) / 100,                // Nov: pulizie + hub fatture + banca
      Math.round((592.5 + 167 + 182 + 12) * 100) / 100,       // Dic: 1° sem amm + pulizie + luce + banca
      Math.round((462 + 610 + 167 + 35 + 12) * 100) / 100,    // Gen: spurgo + verde + pulizie + acqua + banca
      Math.round((330 + 167 + 182 + 72 + 12) * 100) / 100,    // Feb: estintori + pulizie + luce + privacy + banca
      Math.round((167 + 100 + 12) * 100) / 100,               // Mar: pulizie + manut. stimate + banca
      Math.round((167 + 182 + 65 + 35 + 12) * 100) / 100,     // Apr: pulizie + luce + CUP + acqua + banca
      Math.round((610 + 423 + 167 + 12) * 100) / 100,         // Mag: verde + ademp. fiscali + pulizie + banca
      Math.round((592.5 + 167 + 182 + 100 + 12) * 100) / 100, // Giu: 2° sem amm + pulizie + luce + manut + banca
      Math.round((167 + 35 + 100 + 12) * 100) / 100,          // Lug: pulizie + acqua + manut + banca
      Math.round((288 + 167 + 185 + 12) * 100) / 100          // Ago: spurgo cucine + pulizie + luce + banca
    ];

    const saldoCurva = [];
    let running = Number(saldoIniziale || 2753.50);
    for (let i = 0; i < mesi.length; i++) {
      running = Math.round((running + entrate[i] - uscite[i]) * 100) / 100;
      saldoCurva.push(running);
    }

    instances[canvasId] = new Chart(ctx, {
      data: {
        labels: mesi,
        datasets: [
          {
            type: "bar",
            label: "Entrate (Rate)",
            data: entrate,
            backgroundColor: "rgba(5, 150, 105, 0.72)",
            borderRadius: 4,
            order: 2
          },
          {
            type: "bar",
            label: "Uscite Stimate",
            data: uscite,
            backgroundColor: "rgba(225, 29, 72, 0.65)",
            borderRadius: 4,
            order: 2
          },
          {
            type: "line",
            label: "Saldo c/c Stimato",
            data: saldoCurva,
            borderColor: "#1d4ed8",
            backgroundColor: "rgba(29, 78, 216, 0.12)",
            borderWidth: 2.5,
            pointRadius: 3.5,
            tension: 0.25,
            fill: false,
            order: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "top" },
          tooltip: {
            callbacks: {
              label: (i) => ` ${i.dataset.label}: ${Number(i.raw || 0).toLocaleString("it-IT", { minimumFractionDigits: 2 })} €`
            }
          }
        },
        scales: {
          y: {
            ticks: { callback: (v) => v.toLocaleString("it-IT") + " €" }
          }
        }
      }
    });
  }

  /**
   * Grafico a linee multi-anno per singole voci ricorrenti (Importi € o Indice Base 100)
   */
  function renderRecurringVoicesChart(canvasId, labels, seriesList, mode) {
    if (!window.Chart) return;
    destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const isBase100 = mode === "base100";
    const datasets = seriesList.map((s, idx) => {
      let dataVals = s.values;
      if (isBase100) {
        const firstPos = s.values.find(v => v > 0);
        dataVals = s.values.map(v => (firstPos && v > 0) ? Math.round((v / firstPos) * 1000) / 10 : null);
      }
      const color = PALETTE[idx % PALETTE.length];
      return {
        label: s.label,
        data: dataVals,
        borderColor: color,
        backgroundColor: color,
        borderWidth: 2.5,
        pointRadius: 4,
        tension: 0.22,
        fill: false,
        spanGaps: true
      };
    });

    instances[canvasId] = new Chart(ctx, {
      type: "line",
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11.5 } } },
          tooltip: {
            callbacks: {
              label: (i) => {
                if (i.raw === null || i.raw === undefined) return "";
                return isBase100
                  ? ` ${i.dataset.label}: ${Number(i.raw).toFixed(1)} (Base 100)`
                  : ` ${i.dataset.label}: ${Number(i.raw).toLocaleString("it-IT", { minimumFractionDigits: 2 })} €`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: !isBase100,
            ticks: {
              callback: (v) => isBase100 ? v : v.toLocaleString("it-IT") + " €"
            }
          }
        }
      }
    });
  }

  return {
    renderCategoryDoughnut,
    renderPrevVsConsBar,
    renderStoricoTrend,
    renderStoricoCategorie,
    renderCashFlowChart,
    renderRecurringVoicesChart
  };
})();
