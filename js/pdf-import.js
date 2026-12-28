/**
 * Modulo di Importazione / Esportazione (PDF Studio Logica 2 lato browser via pdf.js, JSON, CSV)
 */
window.CondoIO = (function () {
  function parseItNumber(str) {
    if (typeof str === "number") return str;
    if (!str) return 0;
    const cleaned = String(str).replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, "");
    const n = parseFloat(cleaned);
    return isNaN(n) ? 0 : n;
  }

  function mapCategoriaToTabella(nome) {
    const u = nome.toUpperCase();
    if (u.includes("PARTI UGUALI")) return "parti_uguali";
    if (u.includes("PROPRIETA") && u.includes("44")) return "prop_civ44";
    if (u.includes("PROPRIETA") && u.includes("46")) return "prop_civ46";
    if (u.includes("PROPRIETA")) return "prop_generali";
    if (u.includes("GESTIONE") && u.includes("44")) return "gest_civ44";
    if (u.includes("GESTIONE") && u.includes("46")) return "gest_civ46";
    if (u.includes("GENERALI") && u.includes("GESTIONE")) return "gest_generali";
    if (u.includes("SCALA") && u.includes("44")) return "scala_civ44";
    if (u.includes("SCALA") && u.includes("46")) return "scala_civ46";
    return "prop_generali";
  }

  /**
   * Estrae testo da un PDF usando pdf.js (caricato da CDN)
   */
  async function extractPdfLines(file) {
    if (!window.pdfjsLib) {
      throw new Error("Libreria PDF.js non disponibile offline. Usa l'inserimento manuale o importa un JSON.");
    }
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const allLines = [];

    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const textContent = await page.getTextContent();
      // Raggruppa gli elementi per coordinata Y simile
      const rows = new Map();
      textContent.items.forEach(item => {
        const y = Math.round(item.transform[5] / 3) * 3;
        if (!rows.has(y)) rows.set(y, []);
        rows.get(y).push({ x: item.transform[4], str: item.str });
      });
      const sortedY = Array.from(rows.keys()).sort((a, b) => b - a);
      sortedY.forEach(y => {
        const line = rows.get(y)
          .sort((a, b) => a.x - b.x)
          .map(i => i.str)
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();
        if (line) allLines.push(line);
      });
    }
    return allLines;
  }

  /**
   * Parser euristico per PDF "SPESE CONS." / "SPESE PREV." di Studio Logica 2
   */
  async function parseStudioLogicaSpesePdf(file) {
    const lines = await extractPdfLines(file);
    const fullText = lines.join("\n");

    const annoMatch = fullText.match(/GESTIONE\s+(ORDINARIA|STRAORDINARIA[^\n]*?)\s+(\d{4})[\/\-](\d{4})/i);
    const anno = annoMatch ? `${annoMatch[2]}-${annoMatch[3]}` : "";
    const gestione = annoMatch && /STRAORDINARIA/i.test(annoMatch[1]) ? "Straordinaria" : "Ordinaria";
    const isCons = /PREVENTIVO E CONSUNTIVO/i.test(fullText) || /Consuntivo/i.test(fullText);

    const dateMatch = fullText.match(/(\d{2})\/(\d{2})\/(\d{4})\s*-\s*(\d{2})\/(\d{2})\/(\d{4})/);
    const dal = dateMatch ? `${dateMatch[3]}-${dateMatch[2]}-${dateMatch[1]}` : "";
    const al = dateMatch ? `${dateMatch[6]}-${dateMatch[5]}-${dateMatch[4]}` : "";

    const categorie = [];
    let currentCat = null;

    const catHeaderRegex = /^(SPESE\s+[A-Z0-9' .]+)$/;
    const totCatRegex = /Totale\s+Spesa\s*-+>\s*([\d.,]+)(?:\s+([\d.,]+))?/i;

    for (const line of lines) {
      if (catHeaderRegex.test(line) && !/Totale/i.test(line)) {
        currentCat = {
          tabellaId: mapCategoriaToTabella(line),
          nome: line.trim(),
          preventivo: 0,
          consuntivo: isCons ? 0 : null,
          voci: []
        };
        categorie.push(currentCat);
        continue;
      }

      const totMatch = line.match(totCatRegex);
      if (totMatch && currentCat) {
        currentCat.preventivo = parseItNumber(totMatch[1]);
        if (isCons && totMatch[2]) {
          currentCat.consuntivo = parseItNumber(totMatch[2]);
        }
        continue;
      }
    }

    const totGestMatch = fullText.match(/Totale\s+Spese\s+Gestione\s*:?\s*([\d.,]+)(?:\s+([\d.,]+))?/i);
    const totalePreventivo = totGestMatch ? parseItNumber(totGestMatch[1]) : categorie.reduce((a, c) => a + c.preventivo, 0);
    const totaleConsuntivo = isCons
      ? (totGestMatch && totGestMatch[2] ? parseItNumber(totGestMatch[2]) : categorie.reduce((a, c) => a + (c.consuntivo || 0), 0))
      : null;

    return {
      anno,
      gestione,
      tipo: isCons ? "consuntivo" : "preventivo",
      dal,
      al,
      totalePreventivo: Math.round(totalePreventivo * 100) / 100,
      totaleConsuntivo: totaleConsuntivo !== null ? Math.round(totaleConsuntivo * 100) / 100 : null,
      categorie,
      righeEstratte: lines.length
    };
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function exportJson(data) {
    const filename = `condominio-terminal-storico-${new Date().toISOString().slice(0, 10)}.json`;
    downloadFile(filename, JSON.stringify(data, null, 2), "application/json;charset=utf-8");
  }

  function exportMovimentiCsv(esercizio) {
    const headers = ["Anno", "Categoria", "Voce", "N.Mov", "Data Mov", "N.Doc", "Data Doc", "Fornitore", "Descrizione", "Importo"];
    const rows = [headers.join(";")];
    (esercizio.categorie || []).forEach(cat => {
      (cat.voci || []).forEach(voce => {
        (voce.movimenti || []).forEach(m => {
          const vals = [
            esercizio.anno,
            cat.nome,
            voce.nome,
            m.nMov || "",
            m.dataMov || "",
            m.nDoc || "",
            m.dataDoc || "",
            m.fornitore || "",
            `"${(m.descrizione || "").replace(/"/g, '""')}"`,
            String(m.importo).replace(".", ",")
          ];
          rows.push(vals.join(";"));
        });
      });
    });
    downloadFile(`movimenti-${esercizio.anno}.csv`, "\uFEFF" + rows.join("\n"), "text/csv;charset=utf-8");
  }

  function exportRipartoCsv(esercizio, anonymize) {
    const headers = ["Unita", "Ruolo", "Condomino", "Totale Unita", "Saldo Prec", "Anticipi Pagati", "Saldo Finale"];
    const rows = [headers.join(";")];
    (esercizio.ripartoDichiarato || []).forEach(r => {
      const nome = anonymize ? `Unità ${r.unitaId} (${r.ruolo})` : r.nome;
      rows.push([
        r.unitaId,
        r.ruolo,
        `"${nome}"`,
        String(r.totaleUnita).replace(".", ","),
        String(r.saldoPrec).replace(".", ","),
        String(r.anticipiPagati || 0).replace(".", ","),
        String(r.saldoFinale).replace(".", ",")
      ].join(";"));
    });
    downloadFile(`riparto-${esercizio.anno}-${esercizio.tipo}.csv`, "\uFEFF" + rows.join("\n"), "text/csv;charset=utf-8");
  }

  return {
    parseItNumber,
    parseStudioLogicaSpesePdf,
    exportJson,
    exportMovimentiCsv,
    exportRipartoCsv
  };
})();
