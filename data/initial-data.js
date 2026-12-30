/**
 * Dataset iniziale pubblico ANONIMIZZATO (GDPR-compliant per GitHub Pages)
 * Condominio TERMINAL (Via Martin L. King 44-46, Nonantola MO)
 * I nominativi reali e l'IBAN completo sono cifrati in CONDO_ENCRYPTED_SENSITIVE (AES-256-CBC / PBKDF2)
 * e vengono decifrati esclusivamente in memoria inserendo la password dell'area condòmini.
 */
window.CONDO_ENCRYPTED_SENSITIVE = {
  alg: "AES-256-CBC",
  kdf: "PBKDF2-SHA256",
  iterations: 100000,
  salt: "CfhpbindDeKoRVFvk1jSfw==",
  iv: "LxnrT7QcZUToRFhtajXXdQ==",
  data: "xu06Vm24Sdj35JUCgmTeLusUB7E093e0tDTYi9GkeTs0+XAsrrhtN5HWr6Q5NJYknHVdr0tt7k2268kE+0GWEOW5v+9z88TzkBxKppeMTwvfrk12mg+ZeVJT+CsTx5a2vd0qKZLwRaZDbRAV9m3tmQkaj+4HOdFD1buJS24Jbm1BMwwyx7PNnk3q4wt8tJ0/0XeCSQ3HN5tZexyhmNW1wyQUE+7P/xhYwU21RVfJW8iZLjPyrSSmLCVcR2QfJN+TGzykNKNR2BxQVoRzQ0DCn9OcIHwCm1RMTur87M2gKvkvrE35phmS69YkpSjc6gWfvKalbJsJRMFvBu2WDFpMyYVJvXxgobdnoZn4Injx6RAF3KXJKyMV7AwNNgouVw0UXdC5jTsS29myRyG49N1ySm+rTggFd1yp/cZ7JfANhOsOQZWyWZtD6vtHsPMGfU8pBsf3dUeUeYyWWZvtrCKe8lQ19qvLdN2iaVe/ZUrvyjqEnwkQM4k5Pg0PKIT7JNrhBCeJevR9wtg1lAka0gKzULQMqgL/1gxiz8PXaQgeRfAPviYk+p6eaJYLQ+J+DY3QtUChxcAGuzDgHfgIhvVxci40I7q39glcRPrPCrAQxRyQS1R3BJ7AZc+F7m66uzRV9tiY0/aHHFX2OxuSx+ytKUdJlyn7GQEsk10bdfpd/6G55hPsqBYA2Q4wmG/54Ko6M3JXBrP12wdM05/ziZ6zF2DKD1E6Q6TN2Rev9mv6++0Iqcxa/+1xo2cIE34oVfq4tc5XNtR0ErX30vRfbbIxMq6M3I/n1zjZue3+xmdPSWnIR/kqWq+Jw1bF41ZBuml8LOg3GFL0/c8Bow+FD4jO5oxjZJO3AzHDT/HPoAqpDlQempLRB+JQJsVV5pvXkWnI6u2xt14lVhVZ4XeB8Z69SuEWg6mkRifc5/q6pyDHIiGgq9y5aEopm7vtrn9g0H8vE/PBVMLRORvp4/XGNbeWrpUb3yJ5lKgjs9yHjR4L/wrc9xOybANQPoJ3LSk6BH7VUVIScGU5szgaxQm7PHul0PHz0j2mA3Fm16uJDMyaaMkaa+f6OdqkAH6M9kyfYiK85wRbq27ENIdItnVpK+7RWvNWFszRJLrEvobAO4Qa5BGe8nVheOPEZboDiCvWVZcQsI2k4DHwmS0SqExLDFHLKTEN43dli7tD/fNjIjDZ8yi3Um4l4QM99odkOpnTMNzh"
};

window.CONDO_INITIAL_DATA = {
  schemaVersion: 2,
  condominio: {
    codice: "348",
    nome: "Condominio TERMINAL",
    indirizzo: "Via Martin L. King, 44-46",
    cap: "41015",
    citta: "Nonantola (MO)",
    codiceFiscale: "94081220363",
    amministratore: "Studio Logica 2 SRL",
    indirizzoAmministratore: "Viale V. Reiter n. 34, 41121 Modena (MO)",
    sitoAmministratore: "https://www.studiologica2.it",
    telAmministratore: "059/254846",
    orariAmministratore: "Dal lunedì al venerdì 09:00–12:30 (pomeriggio su appuntamento)",
    banca: "Banca Credem",
    iban: "IT13 **** **** **** **** 1536"
  },

  contattiAmministratore: [
    { nome: "Silvano Sighinolfi", ruolo: "Responsabile manutenzioni e SERVIZIO REPERIBILITÀ H 24 per richieste urgenti di pronto intervento", email: "", telefoni: ["338/3141470"], emergenza: true },
    { nome: "Segreteria di Studio Logica 2", ruolo: "Comunicazioni generiche o richiesta di interventi", email: "info@studiologica2.it", telefoni: ["059/254846", "334/1110043"], emergenza: false },
    { nome: "Cinzia Ruscelli", ruolo: "Amministratrice", email: "cinzia@studiologica2.it", telefoni: ["347/2820792"], emergenza: false },
    { nome: "Mirco Sighinolfi", ruolo: "Amministratore", email: "mircosighi@studiologica2.it", telefoni: ["059/254846"], emergenza: false },
    { nome: "Fabrizio Ruscelli", ruolo: "Amministratore", email: "fabrizio@studiologica2.it", telefoni: ["335/5411460"], emergenza: false },
    { nome: "Simion", ruolo: "Amministratore — Responsabile solleciti e subentri", email: "simion@studiologica2.it", telefoni: ["351/8499385"], emergenza: false },
    { nome: "Ayoub", ruolo: "Amministratore — Manutenzioni & Sinistri", email: "ayoub@studiologica2.it", telefoni: ["388/1646818"], emergenza: false },
    { nome: "Samantha", ruolo: "Versamenti Condomini", email: "versamenti@studiologica2.it", telefoni: ["059/254846"], emergenza: false },
    { nome: "Lorena", ruolo: "Amministratrice", email: "lorena@studiologica2.it", telefoni: ["344/0463321"], emergenza: false },
    { nome: "Stefano Cantoni", ruolo: "Amministratore", email: "stefano@studiologica2.it", telefoni: ["342/5191450"], emergenza: false },
    { nome: "Amministrazione Studio Logica 2", ruolo: "Invio fatture, bolle accompagnatorie e documenti fornitori del Condominio", email: "amministrazione@studiologica2.it", telefoni: ["333/2872160"], emergenza: false }
  ],

  /**
   * Anagrafica unità immobiliari (anonimizzata in versione pubblica)
   * ownerGroupId identifica le "teste" effettive in assemblea (Unità 9 e 10 = stesso proprietario -> 9 teste totali).
   */
  unita: [
    {
      id: "1", codice: "1", civico: "44", ownerGroupId: "G1",
      proprietario: "Unità 1", inquilino: null, tipo: "P=I",
      millesimi: { prop_generali: 128, parti_uguali: 1, parti_uguali_civ46: 0, prop_civ44: 476, prop_civ46: 0, gest_generali: 128, gest_civ44: 476, gest_civ46: 0, scala_civ44: 451, scala_civ46: 0 }
    },
    {
      id: "2", codice: "2", civico: "46", ownerGroupId: "G2",
      proprietario: "Unità 2", inquilino: null, tipo: "P=I",
      millesimi: { prop_generali: 118, parti_uguali: 1, parti_uguali_civ46: 1, prop_civ44: 0, prop_civ46: 162, gest_generali: 118, gest_civ44: 0, gest_civ46: 162, scala_civ44: 0, scala_civ46: 118 }
    },
    {
      id: "3", codice: "3", civico: "46", ownerGroupId: "G3",
      proprietario: "Unità 3", inquilino: null, tipo: "P=I",
      millesimi: { prop_generali: 60, parti_uguali: 1, parti_uguali_civ46: 1, prop_civ44: 0, prop_civ46: 82, gest_generali: 60, gest_civ44: 0, gest_civ46: 82, scala_civ44: 0, scala_civ46: 36 }
    },
    {
      id: "4", codice: "4", civico: "46", ownerGroupId: "G4",
      proprietario: "Unità 4", inquilino: null, tipo: "P=I",
      millesimi: { prop_generali: 97, parti_uguali: 1, parti_uguali_civ46: 1, prop_civ44: 0, prop_civ46: 132, gest_generali: 97, gest_civ44: 0, gest_civ46: 132, scala_civ44: 0, scala_civ46: 125 }
    },
    {
      id: "5", codice: "5", civico: "46", ownerGroupId: "G5",
      proprietario: "Unità 5", inquilino: null, tipo: "P=I",
      millesimi: { prop_generali: 80, parti_uguali: 1, parti_uguali_civ46: 1, prop_civ44: 0, prop_civ46: 110, gest_generali: 80, gest_civ44: 0, gest_civ46: 110, scala_civ44: 0, scala_civ46: 81 }
    },
    {
      id: "6", codice: "6", civico: "46", ownerGroupId: "G6",
      proprietario: "Unità 6", inquilino: null, tipo: "P=I",
      millesimi: { prop_generali: 129, parti_uguali: 1, parti_uguali_civ46: 1, prop_civ44: 0, prop_civ46: 175, gest_generali: 129, gest_civ44: 0, gest_civ46: 175, scala_civ44: 0, scala_civ46: 227 }
    },
    {
      id: "7", codice: "7", civico: "46", ownerGroupId: "G7",
      proprietario: "Unità 7 (Proprietario)", inquilino: "Unità 7 (Inquilino)", tipo: "P/I",
      millesimi: { prop_generali: 100, parti_uguali: 1, parti_uguali_civ46: 1, prop_civ44: 0, prop_civ46: 136, gest_generali: 100, gest_civ44: 0, gest_civ46: 136, scala_civ44: 0, scala_civ46: 162 }
    },
    {
      id: "8", codice: "8", civico: "44", ownerGroupId: "G8",
      proprietario: "Unità 8", inquilino: null, tipo: "P=I",
      millesimi: { prop_generali: 139, parti_uguali: 1, parti_uguali_civ46: 0, prop_civ44: 524, prop_civ46: 0, gest_generali: 139, gest_civ44: 524, gest_civ46: 0, scala_civ44: 549, scala_civ46: 0 }
    },
    {
      id: "9", codice: "9", civico: "46", ownerGroupId: "G9",
      proprietario: "Unità 9", inquilino: null, tipo: "P=I",
      millesimi: { prop_generali: 36, parti_uguali: 1, parti_uguali_civ46: 1, prop_civ44: 0, prop_civ46: 49, gest_generali: 36, gest_civ44: 0, gest_civ46: 49, scala_civ44: 0, scala_civ46: 108 }
    },
    {
      id: "10", codice: "10", civico: "46", ownerGroupId: "G9",
      proprietario: "Unità 10 (stesso prop. U.9)", inquilino: null, tipo: "P=I",
      millesimi: { prop_generali: 113, parti_uguali: 0, parti_uguali_civ46: 1, prop_civ44: 0, prop_civ46: 154, gest_generali: 113, gest_civ44: 0, gest_civ46: 154, scala_civ44: 0, scala_civ46: 143 }
    }
  ],

  tabelle: [
    { id: "prop_generali", nome: "SPESE DI PROPRIETA' GENERALI", base: 1000, competenza: "P", civico: "Tutti" },
    { id: "parti_uguali", nome: "SPESE PROPRIETA' PARTI UGUALI", base: 9, competenza: "P", civico: "Tutti (9 quote; 10 nel 2022-24)" },
    { id: "parti_uguali_civ46", nome: "PROPRIETA' PARTI UGUALI CIV. 46 (Antenna)", base: 8, competenza: "P", civico: "46 (8 quote)" },
    { id: "prop_civ44", nome: "SPESE PROPRIETA' CIV. 44", base: 1000, competenza: "P", civico: "44" },
    { id: "prop_civ46", nome: "SPESE PROPRIETA' CIV. 46", base: 1000, competenza: "P", civico: "46" },
    { id: "gest_generali", nome: "SPESE GENERALI DI GESTIONE", base: 1000, competenza: "I", civico: "Tutti" },
    { id: "gest_civ44", nome: "SPESE GESTIONE CIV. 44", base: 1000, competenza: "I", civico: "44" },
    { id: "gest_civ46", nome: "SPESE GESTIONE CIV. 46", base: 1000, competenza: "I", civico: "46" },
    { id: "scala_civ44", nome: "SPESE SCALA CIV. 44", base: 1000, competenza: "I", civico: "44" },
    { id: "scala_civ46", nome: "SPESE SCALA CIV. 46", base: 1000, competenza: "I", civico: "46" }
  ],

  /**
   * Scadenzario Obblighi di Legge, Impianti e Contratti (da documentazione reale 2025/26)
   */
  scadenzario: [
    {
      id: "scad-verde",
      titolo: "Manutenzione del Verde (1° intervento annuale)",
      categoria: "Contratto / Manutenzione",
      fornitore: "Cottafava",
      civico: "Civ. 46",
      cadenzaMesi: 6,
      ultimoIntervento: "2026-05-11",
      prossimaScadenza: "2027-01-15",
      ultimoCosto: 400.00,
      obbligoLegge: false,
      note: "Potatura cespugli ed estirpazione erbacce su ghiaia e autobloccanti (2 interventi/anno: gennaio e maggio)."
    },
    {
      id: "scad-spurgo",
      titolo: "Spurgo Fosse Biologiche",
      categoria: "Impianti / Manutenzione",
      fornitore: "Pierli",
      civico: "Tutti",
      cadenzaMesi: 12,
      ultimoIntervento: "2026-01-26",
      prossimaScadenza: "2027-01-31",
      ultimoCosto: 462.00,
      obbligoLegge: false,
      note: "Servizio completo fosse biologiche (gennaio) + spurgo cucine e degrassatori ad agosto (286,00 €)."
    },
    {
      id: "scad-estintori",
      titolo: "Controllo Semestrale Estintori (UNI 9994)",
      categoria: "Sicurezza / Obbligo di Legge",
      fornitore: "GIBI",
      civico: "Civ. 44 (n.1) + Civ. 46 (n.2)",
      cadenzaMesi: 6,
      ultimoIntervento: "2026-08-31",
      prossimaScadenza: "2027-02-28",
      ultimoCosto: 325.74,
      obbligoLegge: true,
      note: "Fornitura, posa e controllo semestrale: 108,58 € Civ. 44 + 217,16 € Civ. 46."
    },
    {
      id: "scad-fiscali",
      titolo: "Adempimenti Fiscali (CU / Mod. 770) & Privacy",
      categoria: "Fiscale / Obbligo di Legge",
      fornitore: "Studio Logica 2 / Gestirsi",
      civico: "Tutti",
      cadenzaMesi: 12,
      ultimoIntervento: "2026-05-07",
      prossimaScadenza: "2027-03-16",
      ultimoCosto: 578.28,
      obbligoLegge: true,
      note: "Include Hub fatture elettroniche (85,40 €), informativa privacy (71,98 €) e Decreto Bersani / adempimenti fiscali (420,90 €)."
    },
    {
      id: "scad-axa",
      titolo: "Rinnovo Polizza Globale Fabbricati",
      categoria: "Assicurazione",
      fornitore: "AXA",
      civico: "Tutti",
      cadenzaMesi: 12,
      ultimoIntervento: "2025-09-22",
      prossimaScadenza: "2027-09-22",
      ultimoCosto: 1678.50,
      obbligoLegge: false,
      note: "Verificare eventuale termine di disdetta (di norma 60 giorni prima, entro il 24/07) per confrontare nuovi preventivi."
    },
    {
      id: "scad-messa-terra",
      titolo: "Verifica Periodica Impianto di Messa a Terra (DPR 462/01)",
      categoria: "Sicurezza / Obbligo di Legge",
      fornitore: "Eurocert",
      civico: "Civ. 46",
      cadenzaMesi: 60,
      ultimoIntervento: "2026-07-08",
      prossimaScadenza: "2031-07-08",
      ultimoCosto: 259.05,
      obbligoLegge: true,
      note: "Ispezione periodica quinquennale obbligatoria per legge. Verbale del 08/07/2026 (fattura n. 46579)."
    }
  ],

  esercizi: [
    {
      id: "2021-2022-ord",
      anno: "2021-2022",
      tipo: "consuntivo",
      gestione: "Ordinaria",
      dal: "2021-09-01",
      al: "2022-08-31",
      totalePreventivo: 8000.00,
      totaleConsuntivo: 9257.27,
      totaleSpesePersonali: -2217.75,
      totaleGenerale: 7039.52,
      millesimiOverride: { parti_uguali: { "10": 1 } },
      categorie: [
        {
          tabellaId: "prop_generali",
          nome: "SPESE DI PROPRIETA' GENERALI",
          preventivo: 2290.00,
          consuntivo: 2350.94,
          voci: [
            {
              nome: "Assicurazione fabbricato",
              preventivo: 1450.00,
              consuntivo: 1500.00,
              movimenti: [
                { nMov: "240", dataMov: "2021-09-23", nDoc: "240", dataDoc: "2021-09-23", fornitore: "ASSICURAZIONE", descrizione: "POLIZZA GLOBALE FABBRICATI 22.09.2021 - 22.09.2022", importo: 1500.00 }
              ]
            },
            {
              nome: "Manutenzioni proprietà",
              preventivo: 690.00,
              consuntivo: 715.00,
              movimenti: [
                { nMov: "190", dataMov: "2022-06-10", nDoc: "46", dataDoc: "2022-03-02", fornitore: "EDILFIORE", descrizione: "EDILFIORE - ACQUISTO E POSA IN OPERA LUCERNARIO, TEGOLE E ANGOLARE", importo: 715.00 }
              ]
            },
            {
              nome: "Oneri bancari Credem",
              preventivo: 150.00,
              consuntivo: 135.94,
              movimenti: [
                { nMov: "123-275", dataMov: "2022-08-31", nDoc: "123-275", dataDoc: "2022-08-31", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO + ONERI BANCARI AL NETTO RIMBORSO ONERI CREDEM (-88,22 €)", importo: 135.94 }
              ]
            }
          ]
        },
        {
          tabellaId: "parti_uguali",
          nome: "SPESE PROPRIETA' PARTI UGUALI",
          preventivo: 1550.00,
          consuntivo: 2089.72,
          voci: [
            {
              nome: "Amministrazione fabbricato",
              preventivo: 1100.00,
              consuntivo: 1098.00,
              movimenti: [
                { nMov: "186", dataMov: "2021-12-02", nDoc: "540", dataDoc: "2021-12-01", fornitore: "STUDIO LOGICA 2", descrizione: "COMPENSO AMMINISTRATORE 1° SEMESTRE 2021/2022", importo: 549.00 },
                { nMov: "187", dataMov: "2022-06-06", nDoc: "684", dataDoc: "2022-06-03", fornitore: "STUDIO LOGICA 2", descrizione: "COMPENSO AMMINISTRATORE 2° SEMESTRE 2021/2022", importo: 549.00 }
              ]
            },
            {
              nome: "Adempimenti fiscali",
              preventivo: 450.00,
              consuntivo: 991.72,
              movimenti: [
                { nMov: "188", dataMov: "2021-09-01", nDoc: "61", dataDoc: "2020-10-14", fornitore: "STUDIO LEGALE MTP", descrizione: "STUDIO LEGALE MTP - INFORMATIVA PRIVACY CONDOMINIO", importo: 534.22 },
                { nMov: "193", dataMov: "2022-02-28", nDoc: "18084", dataDoc: "2022-01-31", fornitore: "GESTIRSI", descrizione: "GESTIRSI - CANONE INFORMATIVA PRIVACY 2022", importo: 67.10 },
                { nMov: "189", dataMov: "2022-05-09", nDoc: "217", dataDoc: "2022-04-28", fornitore: "STUDIO LOGICA 2", descrizione: "DECRETO BERSANI ED ADEMPIMENTI FISCALI 2021/2022", importo: 390.40 }
              ]
            }
          ]
        },
        {
          tabellaId: "prop_civ44",
          nome: "SPESE PROPRIETA' CIV. 44",
          preventivo: 100.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 100.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "prop_civ46",
          nome: "SPESE PROPRIETA' CIV. 46",
          preventivo: 100.00,
          consuntivo: 550.00,
          voci: [
            {
              nome: "Manutenzioni",
              preventivo: 100.00,
              consuntivo: 550.00,
              movimenti: [
                { nMov: "191", dataMov: "2022-02-16", nDoc: "23/A", dataDoc: "2020-02-05", fornitore: "TELESERVICE", descrizione: "TELESERVICE - SOSTITUZIONE SCHEDA ELETTRONICA, FOTOCELLULE E LAMPEGGIANTE", importo: 550.00 }
              ]
            }
          ]
        },
        {
          tabellaId: "gest_generali",
          nome: "SPESE GENERALI DI GESTIONE",
          preventivo: 2560.00,
          consuntivo: 2794.18,
          voci: [
            {
              nome: "Spurgo fosse biologiche",
              preventivo: 500.00,
              consuntivo: 880.00,
              movimenti: [
                { nMov: "195", dataMov: "2022-01-13", nDoc: "401", dataDoc: "2021-09-27", fornitore: "PIERLI", descrizione: "PIERLI MIRCO - SPURGO CUCINE E DEGRASSATORI", importo: 220.00 },
                { nMov: "197", dataMov: "2022-03-30", nDoc: "105", dataDoc: "2022-01-31", fornitore: "PIERLI", descrizione: "PIERLI MIRCO - SERVIZIO COMPLETO PULIZIA FOSSE BIOLOGICHE", importo: 385.00 },
                { nMov: "199", dataMov: "2022-08-31", nDoc: "413", dataDoc: "2022-07-22", fornitore: "PIERLI", descrizione: "PIERLI MIRCO - SPURGO CUCINE E DEGRASSATORI", importo: 275.00 }
              ]
            },
            {
              nome: "Pulizia scale",
              preventivo: 1500.00,
              consuntivo: 1365.18,
              movimenti: [
                { nMov: "200-263", dataMov: "2022-08-31", nDoc: "1177-X", dataDoc: "2022-08-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE SETTEMBRE 2021 - AGOSTO 2022 (11 MESI x 115,90 € + OTTOBRE 90,28 €)", importo: 1365.18 }
              ]
            },
            {
              nome: "Manutenzione verde",
              preventivo: 500.00,
              consuntivo: 488.00,
              movimenti: [
                { nMov: "274", dataMov: "2022-08-31", nDoc: "512", dataDoc: "2022-10-06", fornitore: "IL FAGGIO", descrizione: "IL FAGGIO - POTATURA SIEPE E CESPUGLI + MANUTENZIONE AIUOLE", importo: 488.00 }
              ]
            },
            {
              nome: "Servizio reperibilità",
              preventivo: 0.00,
              consuntivo: 61.00,
              movimenti: [
                { nMov: "213", dataMov: "2021-09-20", nDoc: "153", dataDoc: "2021-09-15", fornitore: "STUDIO LOGICA 2", descrizione: "SERVIZIO REPERIBILITA' 24 ORE E FESTIVI", importo: 61.00 }
              ]
            },
            { nome: "Manutenzioni", preventivo: 60.00, consuntivo: 0.00, movimenti: [] }
          ]
        },
        {
          tabellaId: "gest_civ44",
          nome: "SPESE GESTIONE CIV. 44",
          preventivo: 100.00,
          consuntivo: 172.15,
          voci: [
            {
              nome: "Manutenzioni",
              preventivo: 100.00,
              consuntivo: 172.15,
              movimenti: [
                { nMov: "212", dataMov: "2022-08-31", nDoc: "10761", dataDoc: "2022-03-04", fornitore: "EUROCERT", descrizione: "EUROCERT - VERIFICA BIENNALE CANCELLI DEL 28.02.2022", importo: 172.15 }
              ]
            }
          ]
        },
        {
          tabellaId: "gest_civ46",
          nome: "SPESE GESTIONE CIV. 46",
          preventivo: 350.00,
          consuntivo: 318.70,
          voci: [
            {
              nome: "Acqua",
              preventivo: 250.00,
              consuntivo: -130.29,
              movimenti: [
                { nMov: "241", dataMov: "2022-04-29", nDoc: "241", dataDoc: "2022-04-29", fornitore: "HERA / ACQUA", descrizione: "ACQUA 18.11.2021 - 15.03.2022", importo: 52.98 },
                { nMov: "265", dataMov: "2021-09-01", nDoc: "265", dataDoc: "2022-09-01", fornitore: "HERA / ACQUA", descrizione: "STORNO BOLLETTE ACQUA 21.11.2020 - 28.02.2021", importo: -212.93 },
                { nMov: "266", dataMov: "2022-08-31", nDoc: "53657", dataDoc: "2022-09-14", fornitore: "HERA / ACQUA", descrizione: "ACQUA 25.05.2022 - 31.08.2022", importo: 29.66 }
              ]
            },
            {
              nome: "Manutenzioni",
              preventivo: 100.00,
              consuntivo: 448.99,
              movimenti: [
                { nMov: "210", dataMov: "2021-11-17", nDoc: "166", dataDoc: "2021-10-29", fornitore: "FRANCHINI FABRIZIO", descrizione: "FRANCHINI FABRIZIO - REGISTRAZIONE MOLLA CHIUDIPORTA SUL RETRO", importo: 30.00 },
                { nMov: "211", dataMov: "2022-06-27", nDoc: "659", dataDoc: "2022-01-13", fornitore: "EUROCERT", descrizione: "EUROCERT - VERIFICA BIENNALE CANCELLI DEL 11.01.2022", importo: 172.15 },
                { nMov: "214", dataMov: "2022-05-26", nDoc: "30", dataDoc: "2022-02-15", fornitore: "SGS", descrizione: "SGS - SOSTITUZIONE FARO LUCE ESTERNA CON CREPUSCOLARE E SENSORE", importo: 106.04 },
                { nMov: "216", dataMov: "2022-06-10", nDoc: "96", dataDoc: "2022-05-30", fornitore: "SGS", descrizione: "SGS - SOSTITUZIONE FARO LUCE ESTERNA LATO NORD CON CREPUSCOLARE", importo: 140.80 }
              ]
            }
          ]
        },
        {
          tabellaId: "scala_civ44",
          nome: "SPESE SCALA CIV. 44",
          preventivo: 100.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 100.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "scala_civ46",
          nome: "SPESE SCALA CIV. 46",
          preventivo: 850.00,
          consuntivo: 981.58,
          voci: [
            {
              nome: "Energia elettrica",
              preventivo: 750.00,
              consuntivo: 981.58,
              movimenti: [
                { nMov: "267", dataMov: "2022-08-31", nDoc: "2969042", dataDoc: "2021-11-12", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA SETTEMBRE - OTTOBRE 2021", importo: 147.59 },
                { nMov: "268", dataMov: "2022-08-31", nDoc: "2091123", dataDoc: "2022-01-13", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA NOVEMBRE - DICEMBRE 2021", importo: 133.55 },
                { nMov: "217", dataMov: "2022-03-30", nDoc: "2248304", dataDoc: "2022-04-04", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA GENNAIO - FEBBRAIO 2022", importo: 150.25 },
                { nMov: "218", dataMov: "2022-06-01", nDoc: "2435520", dataDoc: "2022-05-12", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA MARZO - APRILE 2022", importo: 164.89 },
                { nMov: "264", dataMov: "2022-08-08", nDoc: "2581909", dataDoc: "2022-07-12", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA MAGGIO - GIUGNO 2022", importo: 151.15 },
                { nMov: "269", dataMov: "2022-08-31", nDoc: "2793816", dataDoc: "2022-09-12", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA LUGLIO - AGOSTO 2022", importo: 234.15 }
              ]
            },
            { nome: "Manutenzioni", preventivo: 100.00, consuntivo: 0.00, movimenti: [] }
          ]
        }
      ],
      spesePersonali: [
        { nMov: "231", dataMov: "2022-03-15", unitaId: "1", ruolo: "P", condomino: "Unità 1", descrizione: "POSTALI - DICHIARAZIONE SOSTITUTIVA 36% 2021", importo: 2.60 },
        { nMov: "232+219", dataMov: "2022-04-12", unitaId: "2", ruolo: "P", condomino: "Unità 2", descrizione: "POSTALI + CERTIFICAZIONE DETRAZIONI FISCALI 2021", importo: 27.00 },
        { nMov: "228-220", dataMov: "2022-04-12", unitaId: "3", ruolo: "P", condomino: "Unità 3", descrizione: "POSTALI + CERTIFICAZIONE DETRAZIONI FISCALI 2021", importo: 35.05 },
        { nMov: "234+221", dataMov: "2022-04-12", unitaId: "4", ruolo: "P", condomino: "Unità 4", descrizione: "POSTALI + CERTIFICAZIONE DETRAZIONI FISCALI 2021", importo: 27.00 },
        { nMov: "235+222", dataMov: "2022-04-12", unitaId: "5", ruolo: "P(a)", condomino: "Unità 5 (Ex-P)", descrizione: "POSTALI + CERTIFICAZIONE DETRAZIONI FISCALI 2021", importo: 27.00 },
        { nMov: "236+224+272", dataMov: "2022-08-31", unitaId: "6", ruolo: "P", condomino: "Unità 6", descrizione: "DETRAZIONI 2021 (+27,00 €) + GIROCONTO CREDITO ALLUVIONE (-1.210,00 €)", importo: -1183.00 },
        { nMov: "237+225", dataMov: "2022-04-12", unitaId: "7", ruolo: "P", condomino: "Unità 7 (P)", descrizione: "POSTALI + CERTIFICAZIONE DETRAZIONI FISCALI 2021", importo: 27.00 },
        { nMov: "238", dataMov: "2022-03-15", unitaId: "8", ruolo: "P", condomino: "Unità 8", descrizione: "POSTALI - DICHIARAZIONE SOSTITUTIVA 36% 2021", importo: 2.60 },
        { nMov: "239+273", dataMov: "2022-08-31", unitaId: "9", ruolo: "P", condomino: "Unità 9", descrizione: "POSTALI (+2,60 €) + GIROCONTO CREDITO ALLUVIONE (-1.210,00 €)", importo: -1207.40 },
        { nMov: "226", dataMov: "2022-04-12", unitaId: "10", ruolo: "P", condomino: "Unità 10", descrizione: "ELABORAZIONE E INVIO CERTIFICAZIONE DETRAZIONI FISCALI 2021", importo: 24.40 }
      ],
      ripartoDichiarato: [
        { unitaId: "1", ruolo: "P", nome: "Unità 1", quote: { prop_generali: 300.92, parti_uguali: 208.97, gest_generali: 357.66, gest_civ44: 81.94 }, arr: 0, spPers: 2.60, totaleUnita: 952.09, saldoPrec: -832.55, anticipiPagati: 83.55, saldoFinale: 35.99 },
        { unitaId: "2", ruolo: "P", nome: "Unità 2", quote: { prop_generali: 277.41, parti_uguali: 208.97, prop_civ46: 89.10, gest_generali: 329.71, gest_civ46: 51.63, scala_civ46: 115.83 }, arr: 0, spPers: 27.00, totaleUnita: 1099.65, saldoPrec: -1427.27, anticipiPagati: 0, saldoFinale: -327.62 },
        { unitaId: "3", ruolo: "P", nome: "Unità 3", quote: { prop_generali: 141.06, parti_uguali: 208.97, prop_civ46: 45.10, gest_generali: 167.65, gest_civ46: 26.13, scala_civ46: 35.34 }, arr: 0, spPers: 35.05, totaleUnita: 659.30, saldoPrec: 40.80, anticipiPagati: 554.30, saldoFinale: 145.80 },
        { unitaId: "4", ruolo: "P", nome: "Unità 4", quote: { prop_generali: 228.04, parti_uguali: 208.97, prop_civ46: 72.60, gest_generali: 271.04, gest_civ46: 42.07, scala_civ46: 122.70 }, arr: -0.01, spPers: 27.00, totaleUnita: 972.41, saldoPrec: -153.08, anticipiPagati: 638.02, saldoFinale: 181.31 },
        { unitaId: "5", ruolo: "P", nome: "Unità 5", quote: { prop_generali: 26.28, parti_uguali: 29.20, prop_civ46: 8.45, gest_generali: 31.23, gest_civ46: 4.90, scala_civ46: 11.11 }, arr: 0, spPers: 0, totaleUnita: 111.17, saldoPrec: 0, anticipiPagati: 0, saldoFinale: 111.17 },
        { unitaId: "5", ruolo: "P(a)", nome: "Unità 5 (Ex-P)", quote: { prop_generali: 161.80, parti_uguali: 179.77, prop_civ46: 52.05, gest_generali: 192.30, gest_civ46: 30.16, scala_civ46: 68.40 }, arr: -0.01, spPers: 27.00, totaleUnita: 711.47, saldoPrec: -123.52, anticipiPagati: 537.83, saldoFinale: 50.12 },
        { unitaId: "6", ruolo: "P", nome: "Unità 6", quote: { prop_generali: 303.27, parti_uguali: 208.97, prop_civ46: 96.25, gest_generali: 360.45, gest_civ46: 55.77, scala_civ46: 222.82 }, arr: 0, spPers: -1183.00, totaleUnita: 64.53, saldoPrec: -221.47, anticipiPagati: 0, saldoFinale: -156.94 },
        { unitaId: "7", ruolo: "P", nome: "Unità 7 (P)", quote: { prop_generali: 235.09, parti_uguali: 208.97, prop_civ46: 74.80 }, arr: 0.01, spPers: 27.00, totaleUnita: 545.87, saldoPrec: -90.61, anticipiPagati: 0, saldoFinale: 455.26 },
        { unitaId: "7", ruolo: "I", nome: "Unità 7 (I)", quote: { gest_generali: 279.42, gest_civ46: 43.34, scala_civ46: 159.02 }, arr: 0, spPers: 0, totaleUnita: 481.78, saldoPrec: -178.13, anticipiPagati: 263.17, saldoFinale: 40.48 },
        { unitaId: "8", ruolo: "P", nome: "Unità 8", quote: { prop_generali: 326.78, parti_uguali: 208.97, gest_generali: 388.39, gest_civ44: 90.21 }, arr: 0, spPers: 2.60, totaleUnita: 1016.95, saldoPrec: -491.57, anticipiPagati: 494.00, saldoFinale: 31.38 },
        { unitaId: "9", ruolo: "P", nome: "Unità 9", quote: { prop_generali: 84.63, parti_uguali: 208.97, prop_civ46: 26.95, gest_generali: 100.59, gest_civ46: 15.62, scala_civ46: 106.01 }, arr: 0, spPers: -1207.40, totaleUnita: -664.63, saldoPrec: 48.38, anticipiPagati: 0, saldoFinale: -616.25 },
        { unitaId: "10", ruolo: "P", nome: "Unità 10", quote: { prop_generali: 265.66, parti_uguali: 208.97, prop_civ46: 84.70, gest_generali: 315.74, gest_civ46: 49.08, scala_civ46: 140.37 }, arr: 0, spPers: 24.40, totaleUnita: 1088.92, saldoPrec: -270.67, anticipiPagati: 0, saldoFinale: 818.25 }
      ],
      totaliRipartoDichiarato: {
        totaleUnita: 7039.52,
        saldoPrec: -3699.69,
        anticipiPagati: 2570.87,
        saldoFinale: 768.96
      },
      bilancioPatrimoniale: null
    },

    {
      id: "2022-2023-ord",
      anno: "2022-2023",
      tipo: "consuntivo",
      gestione: "Ordinaria",
      dal: "2022-09-01",
      al: "2023-08-31",
      totalePreventivo: 8000.00,
      totaleConsuntivo: 9319.95,
      totaleSpesePersonali: 65.90,
      totaleGenerale: 9385.85,
      millesimiOverride: { parti_uguali: { "10": 1 } },
      categorie: [
        {
          tabellaId: "prop_generali",
          nome: "SPESE DI PROPRIETA' GENERALI",
          preventivo: 2300.00,
          consuntivo: 1967.91,
          voci: [
            {
              nome: "Assicurazione fabbricato",
              preventivo: 1450.00,
              consuntivo: 1543.00,
              movimenti: [
                { nMov: "371", dataMov: "2022-10-19", nDoc: "371", dataDoc: "2022-10-19", fornitore: "ASSICURAZIONE", descrizione: "ASSICURAZIONE GLOBALE FABBRICATI 22.09.2022 - 22.09.2023", importo: 1543.00 }
              ]
            },
            {
              nome: "Manutenzioni proprietà",
              preventivo: 700.00,
              consuntivo: 286.00,
              movimenti: [
                { nMov: "372", dataMov: "2023-05-24", nDoc: "71", dataDoc: "2023-05-04", fornitore: "EDILFIORE", descrizione: "EDILFIORE - ACQUISTO E POSA IN OPERA AGHI ANTI PICCIONI CON PIATTAFORMA AEREA", importo: 286.00 }
              ]
            },
            {
              nome: "Oneri bancari Credem",
              preventivo: 150.00,
              consuntivo: 138.91,
              movimenti: [
                { nMov: "313-434", dataMov: "2023-08-30", nDoc: "313-434", dataDoc: "2023-08-30", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO (12 MESI: 100,00 €) + ONERI E COMMISSIONI BANCARIE (38,91 €)", importo: 138.91 }
              ]
            }
          ]
        },
        {
          tabellaId: "parti_uguali",
          nome: "SPESE PROPRIETA' PARTI UGUALI",
          preventivo: 1550.00,
          consuntivo: 1653.10,
          voci: [
            {
              nome: "Amministrazione fabbricato",
              preventivo: 1100.00,
              consuntivo: 1171.20,
              movimenti: [
                { nMov: "374", dataMov: "2022-12-15", nDoc: "1553", dataDoc: "2022-12-09", fornitore: "STUDIO LOGICA 2", descrizione: "COMPENSO AMMINISTRATORE 1° SEMESTRE 2022/2023", importo: 585.60 },
                { nMov: "375", dataMov: "2023-06-05", nDoc: "667", dataDoc: "2023-06-01", fornitore: "STUDIO LOGICA 2", descrizione: "COMPENSO AMMINISTRATORE 2° SEMESTRE 2022/2023", importo: 585.60 }
              ]
            },
            {
              nome: "Adempimenti fiscali",
              preventivo: 450.00,
              consuntivo: 481.90,
              movimenti: [
                { nMov: "377", dataMov: "2023-03-31", nDoc: "30417", dataDoc: "2023-02-04", fornitore: "GESTIRSI", descrizione: "GESTIRSI - CANONE INFORMATIVA PRIVACY 2023", importo: 67.10 },
                { nMov: "376", dataMov: "2023-04-12", nDoc: "155", dataDoc: "2023-04-03", fornitore: "STUDIO LOGICA 2", descrizione: "DECRETO BERSANI ED ADEMPIMENTI FISCALI 2022/2023", importo: 414.80 }
              ]
            }
          ]
        },
        {
          tabellaId: "prop_civ44",
          nome: "SPESE PROPRIETA' CIV. 44",
          preventivo: 100.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 100.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "prop_civ46",
          nome: "SPESE PROPRIETA' CIV. 46",
          preventivo: 100.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 100.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "gest_generali",
          nome: "SPESE GENERALI DI GESTIONE",
          preventivo: 2650.00,
          consuntivo: 832.46,
          voci: [
            {
              nome: "Spurgo fosse biologiche",
              preventivo: 500.00,
              consuntivo: 715.00,
              movimenti: [
                { nMov: "379", dataMov: "2023-02-02", nDoc: "53", dataDoc: "2023-01-31", fornitore: "PIERLI", descrizione: "PIERLI MIRCO - SPURGO FOSSE BIOLOGICHE", importo: 440.00 },
                { nMov: "439", dataMov: "2023-08-24", nDoc: "454", dataDoc: "2023-08-10", fornitore: "PIERLI", descrizione: "PIERLI MIRCO - SPURGO CUCINE E DEGRASSATORI", importo: 275.00 }
              ]
            },
            {
              nome: "Pulizia scale (stornata a Civ. 46)",
              preventivo: 1500.00,
              consuntivo: 0.00,
              movimenti: [
                { nMov: "381-437", dataMov: "2023-08-31", nDoc: "1214-1131", dataDoc: "2023-08-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE SETTEMBRE 2022 - AGOSTO 2023 (12 MESI x 115,90 €)", importo: 1390.80 },
                { nMov: "448", dataMov: "2023-08-31", nDoc: "448", dataDoc: "2023-08-31", fornitore: "STORNO DELIBERA", descrizione: "STORNO SPESE PULIZIE 2022/23 (RIIMPUTATE A SCALA CIV. 46)", importo: -1390.80 }
              ]
            },
            {
              nome: "Manutenzione verde (stornata a Civ. 46)",
              preventivo: 500.00,
              consuntivo: 0.00,
              movimenti: [
                { nMov: "400", dataMov: "2023-01-13", nDoc: "525", dataDoc: "2022-10-11", fornitore: "IL FAGGIO", descrizione: "IL FAGGIO - POTATURA CESPUGLI, DISERBO, DECESPUGLIATURA CORTILE", importo: 488.00 },
                { nMov: "402", dataMov: "2023-01-13", nDoc: "652", dataDoc: "2022-12-02", fornitore: "IL FAGGIO", descrizione: "IL FAGGIO - MANUTENZIONE ANNUA AIUOLE, POTATURA SIEPI E CESPUGLI", importo: 793.00 },
                { nMov: "440", dataMov: "2023-08-30", nDoc: "451", dataDoc: "2023-07-31", fornitore: "IL FAGGIO", descrizione: "IL FAGGIO GIARDINI - PULIZIA MANUALE AIUOLE E POTATURA SIEPI", importo: 488.00 },
                { nMov: "449", dataMov: "2023-08-31", nDoc: "449", dataDoc: "2023-08-31", fornitore: "STORNO DELIBERA", descrizione: "STORNO MANUTENZIONE DEL VERDE 2022/23 (RIIMPUTATA A CIV. 46)", importo: -1769.00 }
              ]
            },
            {
              nome: "Servizio reperibilità",
              preventivo: 50.00,
              consuntivo: 61.00,
              movimenti: [
                { nMov: "404", dataMov: "2022-09-21", nDoc: "1031", dataDoc: "2022-09-16", fornitore: "STUDIO LOGICA 2", descrizione: "SERVIZIO REPERIBILITA' 24 ORE E FESTIVI", importo: 61.00 }
              ]
            },
            {
              nome: "Manutenzioni / COSAP",
              preventivo: 100.00,
              consuntivo: 56.46,
              movimenti: [
                { nMov: "407", dataMov: "2023-02-16", nDoc: "407", dataDoc: "2023-02-16", fornitore: "COMUNE DI NONANTOLA", descrizione: "COSAP 2023", importo: 56.46 }
              ]
            }
          ]
        },
        {
          tabellaId: "gest_civ44",
          nome: "SPESE GESTIONE CIV. 44",
          preventivo: 100.00,
          consuntivo: -1246.14,
          voci: [
            {
              nome: "Storno spese anni precedenti (2019-2022)",
              preventivo: 100.00,
              consuntivo: -1246.14,
              movimenti: [
                { nMov: "452", dataMov: "2023-08-31", nDoc: "452", dataDoc: "2023-08-31", fornitore: "STORNO DELIBERA", descrizione: "STORNO SPESE VERDE E PULIZIA SCALA ANNI 2019-2022 A FAVORE CIV. 44", importo: -1246.14 }
              ]
            }
          ]
        },
        {
          tabellaId: "gest_civ46",
          nome: "SPESE GESTIONE CIV. 46",
          preventivo: 100.00,
          consuntivo: 1912.58,
          voci: [
            {
              nome: "Acqua",
              preventivo: 0.00,
              consuntivo: -181.15,
              movimenti: [
                { nMov: "427", dataMov: "2022-10-24", nDoc: "427", dataDoc: "2022-10-24", fornitore: "HERA / ACQUA", descrizione: "CONGUAGLIO ACQUA (A CREDITO)", importo: -269.80 },
                { nMov: "408", dataMov: "2023-04-27", nDoc: "04495", dataDoc: "2023-03-20", fornitore: "HERA / ACQUA", descrizione: "CONGUAGLIO ACQUA AL 19.11.2022 + ACCONTO AL 15.03.2023", importo: 43.97 },
                { nMov: "438", dataMov: "2023-08-23", nDoc: "29132", dataDoc: "2023-07-13", fornitore: "HERA / ACQUA", descrizione: "ACQUA 19.11.2022 - 31.05.2023", importo: 44.68 }
              ]
            },
            {
              nome: "Manutenzioni",
              preventivo: 100.00,
              consuntivo: 324.73,
              movimenti: [
                { nMov: "409", dataMov: "2022-09-05", nDoc: "409", dataDoc: "2022-09-05", fornitore: "RIMBORSO CONDOMINO", descrizione: "RIMBORSO ACQUISTO FILTRO AUTOCLAVE", importo: 53.00 },
                { nMov: "428", dataMov: "2022-10-17", nDoc: "428", dataDoc: "2022-10-17", fornitore: "RIMBORSO CONDOMINO", descrizione: "RIMBORSO ACQUISTO SCONTRINI PER FILO DA STENDERE", importo: 16.70 },
                { nMov: "410", dataMov: "2023-05-31", nDoc: "104", dataDoc: "2023-05-29", fornitore: "SGS", descrizione: "SGS - RIPARAZIONE IMPIANTO CITOFONICO, SOSTITUZIONE MODULO PARLASCOLTA", importo: 195.03 },
                { nMov: "412", dataMov: "2023-07-27", nDoc: "419", dataDoc: "2023-07-22", fornitore: "FRANCHINI FABRIZIO", descrizione: "FRANCHINI FABRIZIO - RIPARAZIONE PORTA RETRO E PORTA PRINCIPALE", importo: 60.00 }
              ]
            },
            {
              nome: "Manutenzione del verde",
              preventivo: 0.00,
              consuntivo: 1769.00,
              movimenti: [
                { nMov: "451", dataMov: "2023-08-31", nDoc: "451", dataDoc: "2023-08-31", fornitore: "IL FAGGIO", descrizione: "MANUTENZIONE DEL VERDE ANNO 2022/23 (RIIMPUTATA A CIV. 46)", importo: 1769.00 }
              ]
            }
          ]
        },
        {
          tabellaId: "scala_civ44",
          nome: "SPESE SCALA CIV. 44",
          preventivo: 100.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 100.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "scala_civ46",
          nome: "SPESE SCALA CIV. 46",
          preventivo: 1000.00,
          consuntivo: 2211.29,
          voci: [
            {
              nome: "Energia elettrica",
              preventivo: 900.00,
              consuntivo: 820.49,
              movimenti: [
                { nMov: "413", dataMov: "2022-12-05", nDoc: "2963920", dataDoc: "2022-11-11", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA SETTEMBRE - OTTOBRE 2022", importo: 211.69 },
                { nMov: "414", dataMov: "2023-01-02", nDoc: "3044184", dataDoc: "2022-12-12", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA NOVEMBRE 2022", importo: 74.15 },
                { nMov: "415", dataMov: "2023-02-06", nDoc: "2012275", dataDoc: "2023-01-12", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA DICEMBRE 2022", importo: 90.97 },
                { nMov: "416", dataMov: "2023-03-09", nDoc: "2188104", dataDoc: "2023-02-13", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA GENNAIO 2023", importo: 69.26 },
                { nMov: "417", dataMov: "2023-04-06", nDoc: "2216905", dataDoc: "2023-03-13", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA FEBBRAIO 2023", importo: 61.08 },
                { nMov: "418", dataMov: "2023-05-05", nDoc: "2329163", dataDoc: "2023-04-11", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA MARZO 2023", importo: 58.65 },
                { nMov: "419", dataMov: "2023-06-05", nDoc: "2439606", dataDoc: "2023-05-11", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA APRILE 2023", importo: 65.51 },
                { nMov: "420", dataMov: "2023-07-07", nDoc: "2597171", dataDoc: "2023-06-13", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA MAGGIO 2023", importo: 64.93 },
                { nMov: "421", dataMov: "2023-08-01", nDoc: "2712251", dataDoc: "2023-07-08", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA GIUGNO 2023", importo: 61.25 },
                { nMov: "447", dataMov: "2023-08-31", nDoc: "20034455", dataDoc: "2023-08-18", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA LUGLIO 2023", importo: 63.00 }
              ]
            },
            { nome: "Manutenzioni", preventivo: 100.00, consuntivo: 0.00, movimenti: [] },
            {
              nome: "Pulizia scala",
              preventivo: 0.00,
              consuntivo: 1390.80,
              movimenti: [
                { nMov: "450", dataMov: "2023-08-31", nDoc: "450", dataDoc: "2023-08-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIA SCALA 2022/23 (12 MESI x 115,90 € RIIMPUTATA A CIV. 46)", importo: 1390.80 }
              ]
            }
          ]
        },
        {
          tabellaId: "parti_uguali_civ46",
          nome: "PROPRIETA' PARTI UGUALI CIV. 46 (Antenna)",
          preventivo: 0.00,
          consuntivo: 528.00,
          voci: [
            {
              nome: "Manutenzioni antenna",
              preventivo: 0.00,
              consuntivo: 528.00,
              movimenti: [
                { nMov: "422", dataMov: "2023-06-29", nDoc: "41", dataDoc: "2023-05-30", fornitore: "BIAGINI CLAUDIO", descrizione: "BIAGINI CLAUDIO - FORNITURA ED INSTALLAZIONE NUOVA CENTRALINA ELETTRONICA PROGRAMMABILE", importo: 528.00 }
              ]
            }
          ]
        },
        {
          tabellaId: "prop_generali",
          nome: "SPESE ANNI PRECEDENTI (COSAP)",
          preventivo: 0.00,
          consuntivo: 214.61,
          voci: [
            {
              nome: "COSAP 2014/2016/2017",
              preventivo: 0.00,
              consuntivo: 214.61,
              movimenti: [
                { nMov: "405", dataMov: "2022-10-03", nDoc: "405", dataDoc: "2022-10-03", fornitore: "COMUNE DI NONANTOLA", descrizione: "ACCERTAMENTO PER MANCATO PAGAMENTO COSAP ANNO 2014 E 2016", importo: 135.64 },
                { nMov: "406", dataMov: "2022-12-27", nDoc: "406", dataDoc: "2022-12-14", fornitore: "COMUNE DI NONANTOLA", descrizione: "ACCERTAMENTO PER MANCATO PAGAMENTO COSAP ANNO 2017", importo: 78.97 }
              ]
            }
          ]
        },
        {
          tabellaId: "gest_civ46",
          nome: "MANUTENZIONE VERDE E PULIZIA SCALA 2019-2022 (Conguaglio Civ. 46)",
          preventivo: 0.00,
          consuntivo: 1246.14,
          voci: [
            {
              nome: "Spese gestioni 2019-2022",
              preventivo: 0.00,
              consuntivo: 1246.14,
              movimenti: [
                { nMov: "453", dataMov: "2023-08-31", nDoc: "453", dataDoc: "2023-08-31", fornitore: "CONGUAGLIO DELIBERA", descrizione: "SPESE PULIZIA SCALA E MANUTENZIONE VERDE ANNO 2019-2022 (RIADDEBITO CIV. 46)", importo: 1246.14 }
              ]
            }
          ]
        }
      ],
      spesePersonali: [
        { nMov: "426", dataMov: "2023-01-16", unitaId: "3", ruolo: "P", condomino: "Unità 3", descrizione: "POSTALI - INVIO VERBALE + PREV. STR. SCALA / VERBALE + PREV. 2022-23", importo: 4.90 },
        { nMov: "424", dataMov: "2022-10-19", unitaId: "5", ruolo: "P", condomino: "Unità 5", descrizione: "COMPETENZE PER INSERIMENTO E CALCOLO SUBENTRO", importo: 42.70 },
        { nMov: "425", dataMov: "2022-10-19", unitaId: "5", ruolo: "P(a)", condomino: "Unità 5 (Ex-P)", descrizione: "REDAZIONE ED INVIO DICHIARAZIONE REGOLARITA' PAGAMENTI", importo: 18.30 }
      ],
      ripartoDichiarato: [
        { unitaId: "1", ruolo: "P", nome: "Unità 1", quote: { prop_generali: 279.36, parti_uguali: 165.31, gest_generali: 106.55, gest_civ44: -593.16 }, arr: 0, spPers: 0, totaleUnita: -41.94, saldoPrec: 35.99, anticipiPagati: 964.89, saldoFinale: -970.84 },
        { unitaId: "2", ruolo: "P", nome: "Unità 2", quote: { prop_generali: 257.53, parti_uguali: 165.31, parti_uguali_civ46: 66.00, gest_generali: 98.23, gest_civ46: 511.71, scala_civ46: 260.93 }, arr: 0.01, spPers: 0, totaleUnita: 1359.72, saldoPrec: -327.62, anticipiPagati: 561.88, saldoFinale: 470.22 },
        { unitaId: "3", ruolo: "P", nome: "Unità 3", quote: { prop_generali: 130.95, parti_uguali: 165.31, parti_uguali_civ46: 66.00, gest_generali: 49.95, gest_civ46: 259.01, scala_civ46: 79.61 }, arr: 0, spPers: 4.90, totaleUnita: 755.73, saldoPrec: 145.80, anticipiPagati: 650.20, saldoFinale: 251.33 },
        { unitaId: "4", ruolo: "P", nome: "Unità 4", quote: { prop_generali: 211.71, parti_uguali: 165.31, parti_uguali_civ46: 66.00, gest_generali: 80.75, gest_civ46: 416.95, scala_civ46: 276.41 }, arr: 0, spPers: 0, totaleUnita: 1217.13, saldoPrec: 181.31, anticipiPagati: 967.86, saldoFinale: 430.58 },
        { unitaId: "5", ruolo: "P", nome: "Unità 5", quote: { prop_generali: 157.43, parti_uguali: 165.31, parti_uguali_civ46: 66.00, gest_generali: 66.60, gest_civ46: 210.38, scala_civ46: 179.11 }, arr: 0.01, spPers: 42.70, totaleUnita: 887.54, saldoPrec: 111.17, anticipiPagati: 765.17, saldoFinale: 233.54 },
        { unitaId: "5", ruolo: "P(a)", nome: "Unità 5 (Ex-P)", quote: { prop_generali: 17.17, gest_civ46: 137.08 }, arr: -0.01, spPers: 18.30, totaleUnita: 172.54, saldoPrec: 50.12, anticipiPagati: 50.12, saldoFinale: 172.54 },
        { unitaId: "6", ruolo: "P", nome: "Unità 6", quote: { prop_generali: 281.54, parti_uguali: 165.31, parti_uguali_civ46: 66.00, gest_generali: 107.39, gest_civ46: 552.77, scala_civ46: 501.96 }, arr: 0.01, spPers: 0, totaleUnita: 1674.98, saldoPrec: -156.94, anticipiPagati: 898.61, saldoFinale: 619.43 },
        { unitaId: "7", ruolo: "P", nome: "Unità 7 (P)", quote: { prop_generali: 196.79, parti_uguali: 165.31, parti_uguali_civ46: 66.00 }, arr: 0, spPers: 0, totaleUnita: 428.10, saldoPrec: 455.26, anticipiPagati: 853.86, saldoFinale: 29.50 },
        { unitaId: "7", ruolo: "I", nome: "Unità 7 (I)", quote: { prop_generali: 21.46, gest_generali: 83.25, gest_civ46: 429.59, scala_civ46: 358.23 }, arr: -0.01, spPers: 0, totaleUnita: 892.52, saldoPrec: 40.48, anticipiPagati: 481.08, saldoFinale: 451.92 },
        { unitaId: "8", ruolo: "P", nome: "Unità 8", quote: { prop_generali: 303.37, parti_uguali: 165.31, gest_generali: 115.71, gest_civ44: -652.98 }, arr: 0, spPers: 0, totaleUnita: -68.59, saldoPrec: 31.38, anticipiPagati: 1035.00, saldoFinale: -1072.21 },
        { unitaId: "9", ruolo: "P", nome: "Unità 9", quote: { prop_generali: 78.57, parti_uguali: 165.31, parti_uguali_civ46: 66.00, gest_generali: 29.97, gest_civ46: 154.78, scala_civ46: 238.82 }, arr: 0, spPers: 0, totaleUnita: 733.45, saldoPrec: -616.25, anticipiPagati: -165.25, saldoFinale: 282.45 },
        { unitaId: "10", ruolo: "P", nome: "Unità 10", quote: { prop_generali: 246.62, parti_uguali: 165.31, parti_uguali_civ46: 66.00, gest_generali: 94.07, gest_civ46: 486.45, scala_civ46: 316.21 }, arr: 0, spPers: 0, totaleUnita: 1374.66, saldoPrec: 818.25, anticipiPagati: 1706.40, saldoFinale: 486.51 }
      ],
      totaliRipartoDichiarato: {
        totaleUnita: 9385.85,
        saldoPrec: 768.95,
        anticipiPagati: 8769.82,
        saldoFinale: 1384.98
      },
      bilancioPatrimoniale: null
    },

    {
      id: "2023-2024-ord",
      anno: "2023-2024",
      tipo: "consuntivo",
      gestione: "Ordinaria",
      dal: "2023-09-01",
      al: "2024-08-31",
      totalePreventivo: 8500.00,
      totaleConsuntivo: 8091.69,
      totaleSpesePersonali: 4.15,
      totaleGenerale: 8095.84,
      millesimiOverride: { parti_uguali: { "10": 1 } },
      notaContinuita: "Il Saldo Precedente 2023/2024 (-500,65 €) accorpa per delibera tre gestioni: Ordinaria 2022/23 (+1.384,98 €) + Straordinaria Alluvione (-2.798,38 €) + Straordinaria Tinteggiatura Civ. 46 (+912,75 €).",
      categorie: [
        {
          tabellaId: "prop_generali",
          nome: "SPESE DI PROPRIETA' GENERALI",
          preventivo: 2500.00,
          consuntivo: 2051.57,
          voci: [
            {
              nome: "Assicurazione fabbricato",
              preventivo: 1550.00,
              consuntivo: 1660.00,
              movimenti: [
                { nMov: "520", dataMov: "2023-10-24", nDoc: "520", dataDoc: "2023-10-24", fornitore: "ASSICURAZIONE", descrizione: "ASSICURAZIONE GLOBALE FABBRICATI 22.09.2023 - 22.09.2024", importo: 1660.00 }
              ]
            },
            {
              nome: "Manutenzioni proprietà",
              preventivo: 800.00,
              consuntivo: 286.00,
              movimenti: [
                { nMov: "552", dataMov: "2023-12-06", nDoc: "123", dataDoc: "2023-11-30", fornitore: "EDILFIORE", descrizione: "EDILFIORE - ACQUISTO E POSA 5 ESALATORI E SOSTITUZIONE 3 TEGOLE", importo: 286.00 }
              ]
            },
            {
              nome: "Oneri bancari Credem",
              preventivo: 150.00,
              consuntivo: 105.57,
              movimenti: [
                { nMov: "472-582", dataMov: "2024-08-30", nDoc: "472-582", dataDoc: "2024-08-30", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO (12 MESI) + ONERI BANCARI AL NETTO COMPETENZE C/C (-22,01 €)", importo: 105.57 }
              ]
            }
          ]
        },
        {
          tabellaId: "parti_uguali",
          nome: "SPESE PROPRIETA' PARTI UGUALI",
          preventivo: 1700.00,
          consuntivo: 1713.49,
          voci: [
            {
              nome: "Amministrazione fabbricato",
              preventivo: 1200.00,
              consuntivo: 1220.00,
              movimenti: [
                { nMov: "521", dataMov: "2023-12-06", nDoc: "1755", dataDoc: "2023-12-06", fornitore: "STUDIO LOGICA 2", descrizione: "COMPENSO AMMINISTRATORE 1° SEMESTRE 2023/2024", importo: 610.00 },
                { nMov: "522", dataMov: "2024-06-07", nDoc: "785", dataDoc: "2024-06-06", fornitore: "STUDIO LOGICA 2", descrizione: "COMPENSO AMMINISTRATORE 2° SEMESTRE 2023/2024", importo: 610.00 }
              ]
            },
            {
              nome: "Adempimenti fiscali",
              preventivo: 500.00,
              consuntivo: 493.49,
              movimenti: [
                { nMov: "524", dataMov: "2024-04-02", nDoc: "26384", dataDoc: "2024-02-05", fornitore: "GESTIRSI", descrizione: "GESTIRSI - CANONE INFORMATIVA PRIVACY 2024", importo: 72.59 },
                { nMov: "523", dataMov: "2024-05-06", nDoc: "232", dataDoc: "2024-05-06", fornitore: "STUDIO LOGICA 2", descrizione: "DECRETO BERSANI ED ADEMPIMENTI FISCALI 2023/2024", importo: 420.90 }
              ]
            }
          ]
        },
        {
          tabellaId: "prop_civ44",
          nome: "SPESE PROPRIETA' CIV. 44",
          preventivo: 150.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 150.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "prop_civ46",
          nome: "SPESE PROPRIETA' CIV. 46",
          preventivo: 150.00,
          consuntivo: 1032.51,
          voci: [
            {
              nome: "Manutenzioni",
              preventivo: 150.00,
              consuntivo: 1032.51,
              movimenti: [
                { nMov: "553", dataMov: "2023-09-29", nDoc: "62", dataDoc: "2023-09-23", fornitore: "MODERNA", descrizione: "MODERNA - SOSTITUZIONE GALLEGGIANTE AUTOCLAVE", importo: 198.00 },
                { nMov: "550", dataMov: "2024-03-12", nDoc: "550", dataDoc: "2024-03-12", fornitore: "RIMBORSO CONDOMINO", descrizione: "RIMBORSO ACQUISTO PRODOTTI PULIZIA AUTOBLOCCANTE", importo: 53.71 },
                { nMov: "584", dataMov: "2024-08-26", nDoc: "2906", dataDoc: "2024-07-24", fornitore: "APE MAIA", descrizione: "APE MAIA SRL - SGROSSATURA PAVIMENTAZIONE AUTOBLOCCANTE ESTERNA COME DA PREVENTIVO", importo: 780.80 }
              ]
            }
          ]
        },
        {
          tabellaId: "gest_generali",
          nome: "SPESE GENERALI DI GESTIONE",
          preventivo: 950.00,
          consuntivo: 844.66,
          voci: [
            {
              nome: "Spurgo fosse biologiche",
              preventivo: 740.00,
              consuntivo: 715.00,
              movimenti: [
                { nMov: "526", dataMov: "2024-01-30", nDoc: "40", dataDoc: "2024-01-23", fornitore: "PIERLI", descrizione: "PIERLI MIRCO - PULIZIA COMPLETA FOSSE BIOLOGICHE COME DA SCADENZA ANNUALE", importo: 440.00 },
                { nMov: "583", dataMov: "2024-08-22", nDoc: "353", dataDoc: "2024-07-18", fornitore: "PIERLI", descrizione: "PIERLI MIRCO - SPURGO CUCINE E PULIZIA DEGRASSATORI", importo: 275.00 }
              ]
            },
            {
              nome: "Servizio reperibilità",
              preventivo: 60.00,
              consuntivo: 73.20,
              movimenti: [
                { nMov: "545", dataMov: "2023-09-11", nDoc: "1020", dataDoc: "2023-09-07", fornitore: "STUDIO LOGICA 2", descrizione: "SERVIZIO REPERIBILITA' 24 ORE E FESTIVI 2024", importo: 73.20 }
              ]
            },
            {
              nome: "Manutenzioni",
              preventivo: 150.00,
              consuntivo: 56.46,
              movimenti: [
                { nMov: "546", dataMov: "2024-03-12", nDoc: "549", dataDoc: "2024-02-19", fornitore: "COMUNE DI NONANTOLA", descrizione: "COSAP 2024", importo: 56.46 }
              ]
            }
          ]
        },
        {
          tabellaId: "gest_civ44",
          nome: "SPESE GESTIONE CIV. 44",
          preventivo: 150.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 150.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "gest_civ46",
          nome: "SPESE GESTIONE CIV. 46",
          preventivo: 300.00,
          consuntivo: 90.84,
          voci: [
            {
              nome: "Acqua",
              preventivo: 100.00,
              consuntivo: 90.84,
              movimenti: [
                { nMov: "547", dataMov: "2023-10-25", nDoc: "3536", dataDoc: "2023-09-12", fornitore: "HERA / ACQUA", descrizione: "ACQUA 01.06.2023 - 31.08.2023", importo: 15.77 },
                { nMov: "548", dataMov: "2024-01-30", nDoc: "9023", dataDoc: "2023-12-18", fornitore: "HERA / ACQUA", descrizione: "ACQUA 23.05.2023 - 20.11.2023", importo: 13.59 },
                { nMov: "549", dataMov: "2024-04-30", nDoc: "4408", dataDoc: "2024-03-21", fornitore: "HERA / ACQUA", descrizione: "ACQUA 21.11.2023 - 15.03.2024", importo: 29.66 },
                { nMov: "577", dataMov: "2024-08-31", nDoc: "54243", dataDoc: "2024-09-12", fornitore: "HERA / ACQUA", descrizione: "ACQUA 01.06.2024 - 31.08.2024", importo: 31.82 }
              ]
            },
            { nome: "Manutenzioni", preventivo: 200.00, consuntivo: 0.00, movimenti: [] }
          ]
        },
        {
          tabellaId: "scala_civ44",
          nome: "SPESE SCALA CIV. 44",
          preventivo: 150.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 150.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "scala_civ46",
          nome: "SPESE SCALA CIV. 46",
          preventivo: 2450.00,
          consuntivo: 2358.62,
          voci: [
            {
              nome: "Energia elettrica",
              preventivo: 900.00,
              consuntivo: 793.56,
              movimenti: [
                { nMov: "555", dataMov: "2023-10-12", nDoc: "5493", dataDoc: "2023-09-18", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA AGOSTO 2023", importo: 61.00 },
                { nMov: "557", dataMov: "2023-11-07", nDoc: "3791", dataDoc: "2023-10-14", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA SETTEMBRE 2023", importo: 63.00 },
                { nMov: "556", dataMov: "2023-11-30", nDoc: "9372", dataDoc: "2023-11-06", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA OTTOBRE 2023", importo: 77.56 },
                { nMov: "571", dataMov: "2023-12-06", nDoc: "47945", dataDoc: "2023-12-06", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA NOVEMBRE 2023", importo: 65.00 },
                { nMov: "572", dataMov: "2024-02-06", nDoc: "68358", dataDoc: "2024-02-06", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA DICEMBRE - GENNAIO 2024", importo: 129.00 },
                { nMov: "563", dataMov: "2024-04-10", nDoc: "0484", dataDoc: "2024-04-08", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA FEBBRAIO - MARZO 2024", importo: 124.00 },
                { nMov: "575", dataMov: "2024-08-29", nDoc: "56442", dataDoc: "2024-06-06", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA APRILE - MAGGIO 2024", importo: 132.00 },
                { nMov: "576", dataMov: "2024-08-31", nDoc: "13647", dataDoc: "2024-08-20", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA GIUGNO - LUGLIO 2024", importo: 142.00 }
              ]
            },
            {
              nome: "Manutenzioni",
              preventivo: 150.00,
              consuntivo: 174.26,
              movimenti: [
                { nMov: "551", dataMov: "2024-05-23", nDoc: "551", dataDoc: "2024-05-23", fornitore: "RIMBORSO CONDOMINO", descrizione: "RIMBORSO ACQUISTO 2 TAPPETINI CONDOMINIO", importo: 48.86 },
                { nMov: "585", dataMov: "2024-08-30", nDoc: "187", dataDoc: "2024-08-23", fornitore: "SGS", descrizione: "SGS - SOSTITUZIONE RIVELATORE DI PRESENZA PER ACCENSIONI LUCI PORTICO ESTERNE", importo: 125.40 }
              ]
            },
            {
              nome: "Pulizia scala",
              preventivo: 1400.00,
              consuntivo: 1390.80,
              movimenti: [
                { nMov: "528", dataMov: "2023-10-10", nDoc: "1290", dataDoc: "2023-09-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE SETTEMBRE 2023", importo: 115.90 },
                { nMov: "530", dataMov: "2023-11-10", nDoc: "1419", dataDoc: "2023-10-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE OTTOBRE 2023", importo: 115.90 },
                { nMov: "532", dataMov: "2023-12-05", nDoc: "1578", dataDoc: "2023-11-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE NOVEMBRE 2023", importo: 115.90 },
                { nMov: "534", dataMov: "2024-01-09", nDoc: "1708", dataDoc: "2023-12-29", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE DICEMBRE 2023", importo: 115.90 },
                { nMov: "536", dataMov: "2024-02-08", nDoc: "96", dataDoc: "2024-01-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE GENNAIO 2024", importo: 115.90 },
                { nMov: "538", dataMov: "2024-03-07", nDoc: "223", dataDoc: "2024-02-29", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE FEBBRAIO 2024", importo: 115.90 },
                { nMov: "540", dataMov: "2024-04-08", nDoc: "390", dataDoc: "2024-03-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE MARZO 2024", importo: 115.90 },
                { nMov: "542", dataMov: "2024-05-14", nDoc: "528", dataDoc: "2024-04-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE APRILE 2024", importo: 115.90 },
                { nMov: "544", dataMov: "2024-06-20", nDoc: "682", dataDoc: "2024-05-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE MAGGIO 2024", importo: 115.90 },
                { nMov: "566", dataMov: "2024-07-26", nDoc: "810", dataDoc: "2024-06-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE GIUGNO 2024", importo: 115.90 },
                { nMov: "569", dataMov: "2024-08-31", nDoc: "969", dataDoc: "2024-07-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE LUGLIO 2024", importo: 115.90 },
                { nMov: "570", dataMov: "2024-08-31", nDoc: "1087", dataDoc: "2024-08-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE AGOSTO 2024", importo: 115.90 }
              ]
            }
          ]
        }
      ],
      spesePersonali: [
        { nMov: "559", dataMov: "2024-01-15", unitaId: "3", ruolo: "P", condomino: "Unità 3", descrizione: "POSTALI - CONV.ASS.+CONS.ORD.+CONS.STRA.", importo: 2.90 },
        { nMov: "560", dataMov: "2024-01-15", unitaId: "3", ruolo: "P", condomino: "Unità 3", descrizione: "POSTALI - PROSPETTO RATE 2023/24", importo: 1.25 }
      ],
      ripartoDichiarato: [
        { unitaId: "1", ruolo: "P", nome: "Unità 1", quote: { prop_generali: 262.60, parti_uguali: 171.35, gest_generali: 108.12 }, arr: 0, spPers: 0, totaleUnita: 542.07, saldoPrec: -2414.47, anticipiPagati: 0.00, saldoFinale: -1872.40 },
        { unitaId: "2", ruolo: "P", nome: "Unità 2", quote: { prop_generali: 242.09, parti_uguali: 171.35, prop_civ46: 167.27, gest_generali: 99.67, gest_civ46: 14.72, scala_civ46: 278.32 }, arr: -0.02, spPers: 0, totaleUnita: 973.40, saldoPrec: 857.13, anticipiPagati: 1796.23, saldoFinale: 34.30 },
        { unitaId: "3", ruolo: "P", nome: "Unità 3", quote: { prop_generali: 123.09, parti_uguali: 171.35, prop_civ46: 84.67, gest_generali: 50.68, gest_civ46: 7.45, scala_civ46: 84.91 }, arr: 0, spPers: 4.15, totaleUnita: 526.30, saldoPrec: 303.91, anticipiPagati: 806.01, saldoFinale: 24.20 },
        { unitaId: "4", ruolo: "P", nome: "Unità 4", quote: { prop_generali: 199.00, parti_uguali: 171.35, prop_civ46: 136.29, gest_generali: 81.93, gest_civ46: 11.99, scala_civ46: 294.83 }, arr: 0, spPers: 0, totaleUnita: 895.39, saldoPrec: 664.92, anticipiPagati: 1535.22, saldoFinale: 25.09 },
        { unitaId: "5", ruolo: "P", nome: "Unità 5", quote: { prop_generali: 164.13, parti_uguali: 171.35, prop_civ46: 113.58, gest_generali: 67.57, gest_civ46: 9.99, scala_civ46: 191.05 }, arr: -0.01, spPers: 0, totaleUnita: 717.66, saldoPrec: 233.54, anticipiPagati: 927.49, saldoFinale: 23.71 },
        { unitaId: "5", ruolo: "P(a)", nome: "Unità 5 (Ex-P)", quote: {}, arr: 0, spPers: 0, totaleUnita: 0.00, saldoPrec: 242.97, anticipiPagati: 242.97, saldoFinale: 0.00 },
        { unitaId: "6", ruolo: "P", nome: "Unità 6", quote: { prop_generali: 264.65, parti_uguali: 171.35, prop_civ46: 180.69, gest_generali: 108.96, gest_civ46: 15.90, scala_civ46: 535.41 }, arr: 0, spPers: 0, totaleUnita: 1276.96, saldoPrec: 555.25, anticipiPagati: 1805.20, saldoFinale: 27.01 },
        { unitaId: "7", ruolo: "P", nome: "Unità 7 (P)", quote: { prop_generali: 205.16, parti_uguali: 171.35, prop_civ46: 140.42 }, arr: 0, spPers: 0, totaleUnita: 516.93, saldoPrec: -381.52, anticipiPagati: 58.88, saldoFinale: 76.53 },
        { unitaId: "7", ruolo: "I", nome: "Unità 7 (I)", quote: { gest_generali: 84.47, gest_civ46: 12.35, scala_civ46: 382.10 }, arr: 0, spPers: 0, totaleUnita: 478.92, saldoPrec: 451.92, anticipiPagati: 984.62, saldoFinale: -53.78 },
        { unitaId: "8", ruolo: "P", nome: "Unità 8", quote: { prop_generali: 285.17, parti_uguali: 171.35, gest_generali: 117.41 }, arr: -0.01, spPers: 0, totaleUnita: 573.92, saldoPrec: -1502.29, anticipiPagati: 0.00, saldoFinale: -928.37 },
        { unitaId: "9", ruolo: "P", nome: "Unità 9", quote: { prop_generali: 73.86, parti_uguali: 171.35, prop_civ46: 50.59, gest_generali: 30.41, gest_civ46: 4.45, scala_civ46: 254.73 }, arr: 0, spPers: 0, totaleUnita: 585.39, saldoPrec: 110.92, anticipiPagati: 691.77, saldoFinale: 4.54 },
        { unitaId: "10", ruolo: "P", nome: "Unità 10", quote: { prop_generali: 231.83, parti_uguali: 171.35, prop_civ46: 159.01, gest_generali: 95.45, gest_civ46: 13.99, scala_civ46: 337.28 }, arr: -0.01, spPers: 0, totaleUnita: 1008.90, saldoPrec: 377.07, anticipiPagati: 1356.57, saldoFinale: 29.40 }
      ],
      totaliRipartoDichiarato: {
        totaleUnita: 8095.84,
        saldoPrec: -500.65,
        anticipiPagati: 10204.96,
        saldoFinale: -2609.77
      },
      bilancioPatrimoniale: {
        data: "2024-08-31",
        attivo: [
          { voce: "Saldo c/c", importo: 3460.05 },
          { voce: "Crediti verso fornitori", importo: 52.48 }
        ],
        passivo: [
          { voce: "Debiti verso fornitori", importo: 570.37 },
          { voce: "Debiti verso condòmini", importo: 2609.77 },
          { voce: "Cassa", importo: 50.00 },
          { voce: "Fondo", importo: 282.39 }
        ],
        totaleAttivo: 3512.53,
        totalePassivo: 3512.53,
        note: "Versamenti registrati per cassa fino a chiusura contabile, costi per competenza. Incassato il 100% delle rate a preventivo, nessuna morosità."
      }
    },

    {
      id: "2024-2025-ord",
      anno: "2024-2025",
      tipo: "consuntivo",
      gestione: "Ordinaria",
      dal: "2024-09-01",
      al: "2025-08-31",
      totalePreventivo: 10000.00,
      totaleConsuntivo: 9932.34,
      totaleSpesePersonali: 2.75,
      totaleGenerale: 9935.09,
      millesimiOverride: { parti_uguali: { "10": 1 } },
      categorie: [
        {
          tabellaId: "prop_generali",
          nome: "SPESE DI PROPRIETA' GENERALI",
          preventivo: 2610.00,
          consuntivo: 1728.10,
          voci: [
            {
              nome: "Assicurazione fabbricato",
              preventivo: 1660.00,
              consuntivo: 1619.00,
              movimenti: [
                { nMov: "670", dataMov: "2024-10-23", nDoc: "670", dataDoc: "2024-10-23", fornitore: "ASSICURAZIONE", descrizione: "ASSICURAZIONE GLOBALE FABBRICATI 22.09.2024 - 22.09.2025", importo: 1619.00 }
              ]
            },
            { nome: "Manutenzioni proprietà", preventivo: 800.00, consuntivo: 0.00, movimenti: [] },
            {
              nome: "Oneri bancari Credem",
              preventivo: 150.00,
              consuntivo: 109.10,
              movimenti: [
                { nMov: "601-731", dataMov: "2025-08-28", nDoc: "601-731", dataDoc: "2025-08-28", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO (12 MESI) + ONERI BANCARI AL NETTO COMPETENZE C/C (-32,89 €)", importo: 109.10 }
              ]
            }
          ]
        },
        {
          tabellaId: "parti_uguali",
          nome: "SPESE PROPRIETA' PARTI UGUALI",
          preventivo: 1720.00,
          consuntivo: 1717.76,
          voci: [
            {
              nome: "Amministrazione fabbricato",
              preventivo: 1220.00,
              consuntivo: 1226.10,
              movimenti: [
                { nMov: "671", dataMov: "2024-12-04", nDoc: "1933", dataDoc: "2024-12-04", fornitore: "STUDIO LOGICA 2", descrizione: "COMPENSO AMMINISTRATORE 1° SEMESTRE 2024/25", importo: 610.00 },
                { nMov: "672", dataMov: "2025-07-02", nDoc: "817", dataDoc: "2025-06-06", fornitore: "STUDIO LOGICA 2", descrizione: "COMPENSO AMMINISTRATORE 2° SEMESTRE 2024/25", importo: 616.10 }
              ]
            },
            {
              nome: "Adempimenti fiscali",
              preventivo: 500.00,
              consuntivo: 491.66,
              movimenti: [
                { nMov: "673", dataMov: "2025-03-31", nDoc: "22967", dataDoc: "2025-02-03", fornitore: "GESTIRSI", descrizione: "GESTIRSI - CANONE INFORMATIVA PRIVACY 2025", importo: 70.76 },
                { nMov: "675", dataMov: "2025-05-15", nDoc: "240", dataDoc: "2025-05-14", fornitore: "STUDIO LOGICA 2", descrizione: "DECRETO BERSANI ED ADEMPIMENTI FISCALI 2024/25", importo: 420.90 }
              ]
            }
          ]
        },
        {
          tabellaId: "prop_civ44",
          nome: "SPESE PROPRIETA' CIV. 44",
          preventivo: 350.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 350.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "prop_civ46",
          nome: "SPESE PROPRIETA' CIV. 46",
          preventivo: 600.00,
          consuntivo: 834.78,
          voci: [
            {
              nome: "Manutenzioni",
              preventivo: 600.00,
              consuntivo: 834.78,
              movimenti: [
                { nMov: "678", dataMov: "2025-04-01", nDoc: "70", dataDoc: "2025-03-18", fornitore: "MODERNA", descrizione: "MODERNA - SOSTITUZIONE GALLEGGIANTE PRE-AUTOCLAVE", importo: 242.00 },
                { nMov: "680", dataMov: "2025-04-02", nDoc: "680", dataDoc: "2025-04-02", fornitore: "RIMBORSO CONDOMINO", descrizione: "RIMBORSO ACQUISTO TERGIPAVIMENTI IN GOMMA", importo: 43.78 },
                { nMov: "690", dataMov: "2025-05-21", nDoc: "1901", dataDoc: "2025-05-13", fornitore: "APE MAIA", descrizione: "APE MAIA - SGROSSATURA PAVIMENTAZIONE ESTERNA AUTOBLOCCANTI CON UTILIZZO MACCHINA MONOSPAZZOLA", importo: 549.00 }
              ]
            }
          ]
        },
        {
          tabellaId: "gest_generali",
          nome: "SPESE GENERALI DI GESTIONE",
          preventivo: 1020.00,
          consuntivo: 855.66,
          voci: [
            {
              nome: "Spurgo fosse biologiche",
              preventivo: 750.00,
              consuntivo: 726.00,
              movimenti: [
                { nMov: "681", dataMov: "2025-02-25", nDoc: "28", dataDoc: "2025-01-20", fornitore: "PIERLI", descrizione: "PIERLI - PULIZIA COMPLETA FOSSE BIOLOGICHE COME DA SCADENZA ANNUALE", importo: 440.00 },
                { nMov: "683", dataMov: "2025-07-25", nDoc: "346", dataDoc: "2025-07-22", fornitore: "PIERLI", descrizione: "PIERLI - SPURGO CUCINE E PULIZIA DEGRASSATORI", importo: 286.00 }
              ]
            },
            {
              nome: "Servizio reperibilità",
              preventivo: 70.00,
              consuntivo: 73.20,
              movimenti: [
                { nMov: "685", dataMov: "2024-10-08", nDoc: "1392", dataDoc: "2024-09-12", fornitore: "STUDIO LOGICA 2", descrizione: "SERVIZIO REPERIBILITA' 24 ORE E FESTIVI 2025", importo: 73.20 }
              ]
            },
            {
              nome: "Manutenzioni",
              preventivo: 200.00,
              consuntivo: 56.46,
              movimenti: [
                { nMov: "689", dataMov: "2025-02-27", nDoc: "536", dataDoc: "2025-02-21", fornitore: "COMUNE DI NONANTOLA", descrizione: "COSAP 2025", importo: 56.46 }
              ]
            }
          ]
        },
        {
          tabellaId: "gest_civ46",
          nome: "SPESE GESTIONE CIV. 46",
          preventivo: 1050.00,
          consuntivo: 1607.83,
          voci: [
            {
              nome: "Acqua",
              preventivo: 100.00,
              consuntivo: 41.83,
              movimenti: [
                { nMov: "698", dataMov: "2025-01-30", nDoc: "9349", dataDoc: "2024-12-19", fornitore: "HERA / ACQUA", descrizione: "ACQUA 01.06.2024 - 20.11.2024", importo: 8.69 },
                { nMov: "699", dataMov: "2025-04-29", nDoc: "4465", dataDoc: "2025-03-17", fornitore: "HERA / ACQUA", descrizione: "ACQUA 21.11.2024 - 15.03.2025", importo: 21.44 },
                { nMov: "700", dataMov: "2025-08-05", nDoc: "9418", dataDoc: "2025-06-26", fornitore: "HERA / ACQUA", descrizione: "ACQUA 21.11.2024 - 15.05.2025", importo: 11.70 }
              ]
            },
            { nome: "Manutenzioni", preventivo: 200.00, consuntivo: 0.00, movimenti: [] },
            {
              nome: "Manutenzione del verde",
              preventivo: 750.00,
              consuntivo: 1566.00,
              movimenti: [
                { nMov: "696", dataMov: "2025-02-11", nDoc: "716", dataDoc: "2024-10-25", fornitore: "IL FAGGIO", descrizione: "IL FAGGIO - MANUTENZIONE ANNUA PER AREA VERDE 2023/24", importo: 366.00 },
                { nMov: "692", dataMov: "2025-01-02", nDoc: "147", dataDoc: "2024-12-10", fornitore: "COTTAFAVA", descrizione: "COTTAFAVA - POTATURA DI TUTTI I CESPUGLI E RIMOZIONE ERBACCE", importo: 400.00 },
                { nMov: "693", dataMov: "2025-05-16", nDoc: "57", dataDoc: "2025-05-06", fornitore: "COTTAFAVA", descrizione: "COTTAFAVA - ESTIRPAZIONE ERBACCE SU AIUOLE E POTATURA CESPUGLI", importo: 400.00 },
                { nMov: "695", dataMov: "2025-08-31", nDoc: "104", dataDoc: "2025-07-02", fornitore: "COTTAFAVA", descrizione: "COTTAFAVA - ESTIRPAZIONE MANUALE DI ERBACCE E POTATURA DI TUTTI I CESPUGLI", importo: 400.00 }
              ]
            }
          ]
        },
        {
          tabellaId: "scala_civ44",
          nome: "SPESE SCALA CIV. 44",
          preventivo: 150.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 150.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "scala_civ46",
          nome: "SPESE SCALA CIV. 46",
          preventivo: 2500.00,
          consuntivo: 2292.80,
          voci: [
            {
              nome: "Energia elettrica",
              preventivo: 900.00,
              consuntivo: 902.00,
              movimenti: [
                { nMov: "701", dataMov: "2024-10-30", nDoc: "6383", dataDoc: "2024-10-10", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA AGOSTO - SETTEMBRE 2024", importo: 142.00 },
                { nMov: "702", dataMov: "2024-12-30", nDoc: "8563", dataDoc: "2024-12-10", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA OTTOBRE - NOVEMBRE 2024", importo: 148.00 },
                { nMov: "703", dataMov: "2025-02-28", nDoc: "4130", dataDoc: "2025-02-08", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA DICEMBRE 2024 - GENNAIO 2025", importo: 143.00 },
                { nMov: "704", dataMov: "2025-04-30", nDoc: "8633", dataDoc: "2025-04-10", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA FEBBRAIO - MARZO 2025", importo: 167.00 },
                { nMov: "705", dataMov: "2025-06-30", nDoc: "5942", dataDoc: "2025-06-10", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA APRILE - MAGGIO 2025", importo: 143.00 },
                { nMov: "706", dataMov: "2025-08-28", nDoc: "3182", dataDoc: "2025-08-08", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA GIUGNO - LUGLIO 2025", importo: 159.00 }
              ]
            },
            { nome: "Manutenzioni", preventivo: 200.00, consuntivo: 0.00, movimenti: [] },
            {
              nome: "Pulizia scala",
              preventivo: 1400.00,
              consuntivo: 1390.80,
              movimenti: [
                { nMov: "707", dataMov: "2024-11-25", nDoc: "1241", dataDoc: "2024-09-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE SETTEMBRE 2024", importo: 115.90 },
                { nMov: "709", dataMov: "2024-11-25", nDoc: "1368", dataDoc: "2024-10-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE OTTOBRE 2024", importo: 115.90 },
                { nMov: "711", dataMov: "2025-01-22", nDoc: "1529", dataDoc: "2024-11-29", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE NOVEMBRE 2024", importo: 115.90 },
                { nMov: "713", dataMov: "2025-02-21", nDoc: "1654", dataDoc: "2024-12-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE DICEMBRE 2024", importo: 115.90 },
                { nMov: "715", dataMov: "2025-02-21", nDoc: "96", dataDoc: "2025-01-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE GENNAIO 2025", importo: 115.90 },
                { nMov: "717", dataMov: "2025-03-14", nDoc: "220", dataDoc: "2025-02-28", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE FEBBRAIO 2025", importo: 115.90 },
                { nMov: "719", dataMov: "2025-04-03", nDoc: "374", dataDoc: "2025-03-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE MARZO 2025", importo: 115.90 },
                { nMov: "721", dataMov: "2025-05-07", nDoc: "500", dataDoc: "2025-04-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE APRILE 2025", importo: 115.90 },
                { nMov: "723", dataMov: "2025-06-06", nDoc: "592", dataDoc: "2025-05-29", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE MAGGIO 2025", importo: 115.90 },
                { nMov: "725", dataMov: "2025-07-04", nDoc: "760", dataDoc: "2025-06-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE GIUGNO 2025", importo: 115.90 },
                { nMov: "726", dataMov: "2025-08-20", nDoc: "909", dataDoc: "2025-07-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE LUGLIO 2025", importo: 115.90 },
                { nMov: "727", dataMov: "2025-08-29", nDoc: "1020", dataDoc: "2025-08-29", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE AGOSTO 2025", importo: 115.90 }
              ]
            }
          ]
        },
        {
          tabellaId: "parti_uguali_civ46",
          nome: "PROPRIETA' PARTI UGUALI CIV. 46 (Antenna)",
          preventivo: 0.00,
          consuntivo: 561.00,
          voci: [
            {
              nome: "Manutenzioni antenna",
              preventivo: 0.00,
              consuntivo: 561.00,
              movimenti: [
                { nMov: "676", dataMov: "2025-05-27", nDoc: "25", dataDoc: "2025-05-19", fornitore: "BIAGINI CLAUDIO", descrizione: "BIAGINI - SOSTITUZIONE CENTRALE ELETTRICA PROGRAMMABILE CAUSA GUASTO INTERRUZIONE ENERGIA ELETTRICA", importo: 561.00 }
              ]
            }
          ]
        },
        {
          tabellaId: "prop_generali",
          nome: "SPESE ANNI PRECEDENTI (COSAP)",
          preventivo: 0.00,
          consuntivo: 334.41,
          voci: [
            {
              nome: "COSAP 2015/2018-2019/2022",
              preventivo: 0.00,
              consuntivo: 334.41,
              movimenti: [
                { nMov: "686", dataMov: "2024-09-05", nDoc: "82", dataDoc: "2024-07-17", fornitore: "COMUNE DI NONANTOLA", descrizione: "COSAP 2015", importo: 78.77 },
                { nMov: "687", dataMov: "2024-11-08", nDoc: "78", dataDoc: "2024-10-16", fornitore: "COMUNE DI NONANTOLA", descrizione: "COSAP 2022", importo: 78.49 },
                { nMov: "688", dataMov: "2024-11-14", nDoc: "25490", dataDoc: "2024-11-07", fornitore: "COMUNE DI NONANTOLA", descrizione: "COSAP 2018 - 2019", importo: 177.15 }
              ]
            }
          ]
        }
      ],
      spesePersonali: [
        { nMov: "728", dataMov: "2025-01-15", unitaId: "3", ruolo: "P", condomino: "Unità 3", descrizione: "POSTALI - VERBALE + PREV. 2024-25", importo: 2.75 }
      ],
      ripartoDichiarato: [
        { unitaId: "1", ruolo: "P", nome: "Unità 1", quote: { prop_generali: 264.00, parti_uguali: 171.78, gest_generali: 109.52 }, arr: 0, spPers: 0, totaleUnita: 545.30, saldoPrec: -1872.40, anticipiPagati: 0.00, saldoFinale: -1327.10 },
        { unitaId: "2", ruolo: "P", nome: "Unità 2", quote: { prop_generali: 243.38, parti_uguali: 171.78, parti_uguali_civ46: 70.12, prop_civ46: 135.23, gest_generali: 100.97, gest_civ46: 260.47, scala_civ46: 270.55 }, arr: 0, spPers: 0, totaleUnita: 1252.50, saldoPrec: 34.30, anticipiPagati: 1196.94, saldoFinale: 89.86 },
        { unitaId: "3", ruolo: "P", nome: "Unità 3", quote: { prop_generali: 123.75, parti_uguali: 171.78, parti_uguali_civ46: 70.12, prop_civ46: 68.45, gest_generali: 51.34, gest_civ46: 131.84, scala_civ46: 82.54 }, arr: 0.01, spPers: 2.75, totaleUnita: 702.58, saldoPrec: 24.20, anticipiPagati: 639.30, saldoFinale: 87.48 },
        { unitaId: "4", ruolo: "P", nome: "Unità 4", quote: { prop_generali: 200.06, parti_uguali: 171.78, parti_uguali_civ46: 70.12, prop_civ46: 110.19, gest_generali: 83.00, gest_civ46: 212.23, scala_civ46: 286.60 }, arr: 0.01, spPers: 0, totaleUnita: 1133.99, saldoPrec: 25.09, anticipiPagati: 1079.50, saldoFinale: 79.58 },
        { unitaId: "5", ruolo: "P", nome: "Unità 5", quote: { prop_generali: 165.00, parti_uguali: 171.78, parti_uguali_civ46: 70.12, prop_civ46: 91.83, gest_generali: 68.45, gest_civ46: 176.86, scala_civ46: 185.72 }, arr: -0.02, spPers: 0, totaleUnita: 929.74, saldoPrec: 23.71, anticipiPagati: 870.11, saldoFinale: 83.34 },
        { unitaId: "6", ruolo: "P", nome: "Unità 6", quote: { prop_generali: 266.06, parti_uguali: 171.78, parti_uguali_civ46: 70.13, prop_civ46: 146.09, gest_generali: 110.38, gest_civ46: 281.37, scala_civ46: 520.47 }, arr: -0.01, spPers: 0, totaleUnita: 1566.27, saldoPrec: 27.01, anticipiPagati: 1523.53, saldoFinale: 69.75 },
        { unitaId: "7", ruolo: "P", nome: "Unità 7 (P)", quote: { prop_generali: 172.81, parti_uguali: 171.78, parti_uguali_civ46: 70.12, prop_civ46: 113.53 }, arr: 0, spPers: 0, totaleUnita: 528.24, saldoPrec: 76.53, anticipiPagati: 591.13, saldoFinale: 13.64 },
        { unitaId: "7", ruolo: "I", nome: "Unità 7 (I)", quote: { prop_generali: 33.44, gest_generali: 85.57, gest_civ46: 218.66, scala_civ46: 371.43 }, arr: 0.01, spPers: 0, totaleUnita: 709.11, saldoPrec: -53.78, anticipiPagati: 596.02, saldoFinale: 59.31 },
        { unitaId: "8", ruolo: "P", nome: "Unità 8", quote: { prop_generali: 286.69, parti_uguali: 171.78, gest_generali: 118.94 }, arr: -0.01, spPers: 0, totaleUnita: 577.40, saldoPrec: -928.37, anticipiPagati: 13.95, saldoFinale: -364.92 },
        { unitaId: "9", ruolo: "P", nome: "Unità 9", quote: { prop_generali: 74.25, parti_uguali: 171.78, parti_uguali_civ46: 70.13, prop_civ46: 40.90, gest_generali: 30.80, gest_civ46: 78.78, scala_civ46: 247.62 }, arr: 0.01, spPers: 0, totaleUnita: 714.27, saldoPrec: 4.54, anticipiPagati: 658.07, saldoFinale: 60.74 },
        { unitaId: "10", ruolo: "P", nome: "Unità 10", quote: { prop_generali: 233.06, parti_uguali: 171.78, parti_uguali_civ46: 70.13, prop_civ46: 128.56, gest_generali: 96.69, gest_civ46: 247.61, scala_civ46: 327.87 }, arr: -0.01, spPers: 0, totaleUnita: 1275.69, saldoPrec: 29.40, anticipiPagati: 1223.19, saldoFinale: 81.90 }
      ],
      totaliRipartoDichiarato: {
        totaleUnita: 9935.09,
        saldoPrec: -2609.77,
        anticipiPagati: 8391.74,
        saldoFinale: -1066.42
      },
      bilancioPatrimoniale: null
    },

    {
      id: "2025-2026-ord",
      anno: "2025-2026",
      tipo: "consuntivo",
      gestione: "Ordinaria",
      dal: "2025-09-01",
      al: "2026-08-31",
      totalePreventivo: 10000.00,
      totaleConsuntivo: 8555.91,
      totaleSpesePersonali: 5.80,
      totaleGenerale: 8561.71,
      categorie: [
        {
          tabellaId: "prop_generali",
          nome: "SPESE DI PROPRIETA' GENERALI",
          preventivo: 2510.00,
          consuntivo: 1814.88,
          voci: [
            {
              nome: "Assicurazione fabbricato",
              preventivo: 1660.00,
              consuntivo: 1678.50,
              movimenti: [
                { nMov: "826", dataMov: "2025-10-14", nDoc: "826", dataDoc: "2025-10-14", fornitore: "AXA", descrizione: "AXA - ASSICURAZIONE GLOBALE FABBRICATI 22/09/2025 - 22/09/2026", importo: 1678.50 }
              ]
            },
            { nome: "Manutenzioni proprietà", preventivo: 700.00, consuntivo: 0.00, movimenti: [] },
            {
              nome: "Oneri bancari Credem",
              preventivo: 150.00,
              consuntivo: 136.38,
              movimenti: [
                { nMov: "756", dataMov: "2025-09-01", nDoc: "756", dataDoc: "2025-09-01", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "757", dataMov: "2025-09-01", nDoc: "757", dataDoc: "2025-09-01", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "758", dataMov: "2025-09-05", nDoc: "758", dataDoc: "2025-09-05", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO AGOSTO 2025", importo: 8.33 },
                { nMov: "759", dataMov: "2025-09-12", nDoc: "759", dataDoc: "2025-09-12", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "760", dataMov: "2025-09-12", nDoc: "760", dataDoc: "2025-09-12", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "761", dataMov: "2025-10-09", nDoc: "761", dataDoc: "2025-10-09", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO SETTEMBRE 2025", importo: 8.33 },
                { nMov: "762", dataMov: "2025-10-14", nDoc: "762", dataDoc: "2025-10-14", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "763", dataMov: "2025-10-14", nDoc: "763", dataDoc: "2025-10-14", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "764", dataMov: "2025-10-27", nDoc: "764", dataDoc: "2025-10-27", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 },
                { nMov: "765", dataMov: "2025-10-29", nDoc: "765", dataDoc: "2025-10-29", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 },
                { nMov: "766", dataMov: "2025-11-07", nDoc: "766", dataDoc: "2025-11-07", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO OTTOBRE 2025", importo: 8.33 },
                { nMov: "767", dataMov: "2025-11-24", nDoc: "767", dataDoc: "2025-11-24", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "768", dataMov: "2025-11-24", nDoc: "768", dataDoc: "2025-11-24", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "769", dataMov: "2025-12-05", nDoc: "769", dataDoc: "2025-12-05", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO NOVEMBRE 2025", importo: 8.33 },
                { nMov: "770", dataMov: "2025-12-09", nDoc: "770", dataDoc: "2025-12-09", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "771", dataMov: "2025-12-09", nDoc: "771", dataDoc: "2025-12-09", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "772", dataMov: "2025-12-09", nDoc: "772", dataDoc: "2025-12-09", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "773", dataMov: "2025-12-09", nDoc: "773", dataDoc: "2025-12-09", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "774", dataMov: "2025-12-09", nDoc: "774", dataDoc: "2025-12-09", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "775", dataMov: "2025-12-09", nDoc: "775", dataDoc: "2025-12-09", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "776", dataMov: "2025-12-09", nDoc: "776", dataDoc: "2025-12-09", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "777", dataMov: "2025-12-09", nDoc: "777", dataDoc: "2025-12-09", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "778", dataMov: "2025-12-29", nDoc: "778", dataDoc: "2025-12-29", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 },
                { nMov: "779", dataMov: "2026-01-12", nDoc: "779", dataDoc: "2026-01-12", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO DICEMBRE 2025", importo: 8.37 },
                { nMov: "780", dataMov: "2026-01-12", nDoc: "780", dataDoc: "2026-01-12", fornitore: "CREDEM", descrizione: "COMPETENZE", importo: 1.50 },
                { nMov: "781", dataMov: "2026-01-12", nDoc: "781", dataDoc: "2026-01-12", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 },
                { nMov: "867", dataMov: "2026-01-12", nDoc: "867", dataDoc: "2026-01-12", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 1.22 },
                { nMov: "782", dataMov: "2026-01-22", nDoc: "782", dataDoc: "2026-01-22", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "783", dataMov: "2026-01-22", nDoc: "783", dataDoc: "2026-01-22", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "784", dataMov: "2026-01-28", nDoc: "784", dataDoc: "2026-01-28", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "785", dataMov: "2026-01-28", nDoc: "785", dataDoc: "2026-01-28", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "786", dataMov: "2026-02-05", nDoc: "786", dataDoc: "2026-02-05", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 },
                { nMov: "787", dataMov: "2026-02-06", nDoc: "787", dataDoc: "2026-02-06", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO GENNAIO 2026", importo: 8.33 },
                { nMov: "788", dataMov: "2026-02-06", nDoc: "788", dataDoc: "2026-02-06", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "789", dataMov: "2026-02-06", nDoc: "789", dataDoc: "2026-02-06", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "790", dataMov: "2026-02-27", nDoc: "790", dataDoc: "2026-02-27", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 },
                { nMov: "791", dataMov: "2026-03-04", nDoc: "791", dataDoc: "2026-03-04", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "792", dataMov: "2026-03-04", nDoc: "792", dataDoc: "2026-03-04", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "793", dataMov: "2026-03-06", nDoc: "793", dataDoc: "2026-03-06", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO FEBBRAIO 2026", importo: 8.33 },
                { nMov: "794", dataMov: "2026-03-13", nDoc: "794", dataDoc: "2026-03-13", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "795", dataMov: "2026-03-13", nDoc: "795", dataDoc: "2026-03-13", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "796", dataMov: "2026-03-31", nDoc: "796", dataDoc: "2026-03-31", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 },
                { nMov: "797", dataMov: "2026-04-01", nDoc: "797", dataDoc: "2026-04-01", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "798", dataMov: "2026-04-01", nDoc: "798", dataDoc: "2026-04-01", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "799", dataMov: "2026-04-03", nDoc: "799", dataDoc: "2026-04-03", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 1.50 },
                { nMov: "800", dataMov: "2026-04-03", nDoc: "800", dataDoc: "2026-04-03", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "801", dataMov: "2026-04-03", nDoc: "801", dataDoc: "2026-04-03", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "802", dataMov: "2026-04-08", nDoc: "802", dataDoc: "2026-04-08", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO MARZO 2026", importo: 9.83 },
                { nMov: "803", dataMov: "2026-04-08", nDoc: "803", dataDoc: "2026-04-08", fornitore: "CREDEM", descrizione: "COMPETENZE", importo: 1.50 },
                { nMov: "804", dataMov: "2026-04-28", nDoc: "804", dataDoc: "2026-04-28", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 },
                { nMov: "805", dataMov: "2026-05-05", nDoc: "805", dataDoc: "2026-05-05", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 },
                { nMov: "806", dataMov: "2026-05-08", nDoc: "806", dataDoc: "2026-05-08", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO APRILE 2026", importo: 9.83 },
                { nMov: "807", dataMov: "2026-05-11", nDoc: "807", dataDoc: "2026-05-11", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "808", dataMov: "2026-05-11", nDoc: "808", dataDoc: "2026-05-11", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "809", dataMov: "2026-05-14", nDoc: "809", dataDoc: "2026-05-14", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "810", dataMov: "2026-05-14", nDoc: "810", dataDoc: "2026-05-14", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "811", dataMov: "2026-05-20", nDoc: "811", dataDoc: "2026-05-20", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "812", dataMov: "2026-05-20", nDoc: "812", dataDoc: "2026-05-20", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "813", dataMov: "2026-06-08", nDoc: "813", dataDoc: "2026-06-08", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO MAGGIO 2026", importo: 9.83 },
                { nMov: "814", dataMov: "2026-06-08", nDoc: "814", dataDoc: "2026-06-08", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "815", dataMov: "2026-06-08", nDoc: "815", dataDoc: "2026-06-08", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "816", dataMov: "2026-06-24", nDoc: "816", dataDoc: "2026-06-24", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "817", dataMov: "2026-06-24", nDoc: "817", dataDoc: "2026-06-24", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "818", dataMov: "2026-06-29", nDoc: "818", dataDoc: "2026-06-29", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 },
                { nMov: "819", dataMov: "2026-07-02", nDoc: "819", dataDoc: "2026-07-02", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "820", dataMov: "2026-07-02", nDoc: "820", dataDoc: "2026-07-02", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "821", dataMov: "2026-07-09", nDoc: "821", dataDoc: "2026-07-09", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO GIUGNO 2026", importo: 9.83 },
                { nMov: "822", dataMov: "2026-07-09", nDoc: "822", dataDoc: "2026-07-09", fornitore: "CREDEM", descrizione: "COMPETENZE", importo: 1.50 },
                { nMov: "872", dataMov: "2026-08-04", nDoc: "872", dataDoc: "2026-08-04", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.71 },
                { nMov: "873", dataMov: "2026-08-04", nDoc: "873", dataDoc: "2026-08-04", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.22 },
                { nMov: "874", dataMov: "2026-08-07", nDoc: "874", dataDoc: "2026-08-07", fornitore: "CREDEM", descrizione: "IMPOSTA DI BOLLO LUGLIO 2026", importo: 9.83 },
                { nMov: "875", dataMov: "2026-08-20", nDoc: "875", dataDoc: "2026-08-20", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 },
                { nMov: "876", dataMov: "2026-08-31", nDoc: "876", dataDoc: "2026-08-31", fornitore: "CREDEM", descrizione: "ONERI BANCARI", importo: 0.10 }
              ]
            }
          ]
        },
        {
          tabellaId: "parti_uguali",
          nome: "SPESE PROPRIETA' PARTI UGUALI",
          preventivo: 1720.00,
          consuntivo: 1760.46,
          voci: [
            {
              nome: "Amministrazione fabbricato",
              preventivo: 1220.00,
              consuntivo: 1182.18,
              movimenti: [
                { nMov: "827", dataMov: "2025-12-09", nDoc: "2463", dataDoc: "2025-12-04", fornitore: "STUDIO LOGICA 2", descrizione: "COMPENSO AMMINISTRATORE 1°SEMESTRE 2025/26", importo: 622.20 },
                { nMov: "829", dataMov: "2026-06-08", nDoc: "813", dataDoc: "2026-06-04", fornitore: "STUDIO LOGICA 2", descrizione: "COMPENSO AMMINISTRATORE 2°SEMESTRE 2025/26", importo: 559.98 }
              ]
            },
            {
              nome: "Adempimenti fiscali",
              preventivo: 500.00,
              consuntivo: 578.28,
              movimenti: [
                { nMov: "830", dataMov: "2025-11-24", nDoc: "2264", dataDoc: "2025-11-24", fornitore: "STUDIO LOGICA 2", descrizione: "PIATTAFORMA HUB FATTURE ELETTRONICHE", importo: 85.40 },
                { nMov: "831", dataMov: "2026-03-31", nDoc: "27719", dataDoc: "2026-02-11", fornitore: "GESTIRSI", descrizione: "GESTIRSI - CANONE INFORMATIVA PRIVACY 2026", importo: 71.98 },
                { nMov: "832", dataMov: "2026-05-11", nDoc: "263", dataDoc: "2026-05-07", fornitore: "STUDIO LOGICA 2", descrizione: "DECRETO BERSANI E ADEMPIMENTI FISCALI 2025/26", importo: 420.90 }
              ]
            }
          ]
        },
        {
          tabellaId: "prop_civ44",
          nome: "SPESE PROPRIETA' CIV. 44",
          preventivo: 200.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 200.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "prop_civ46",
          nome: "SPESE PROPRIETA' CIV. 46",
          preventivo: 400.00,
          consuntivo: 0.00,
          voci: [{ nome: "Manutenzioni", preventivo: 400.00, consuntivo: 0.00, movimenti: [] }]
        },
        {
          tabellaId: "gest_generali",
          nome: "SPESE GENERALI DI GESTIONE",
          preventivo: 1020.00,
          consuntivo: 891.10,
          voci: [
            {
              nome: "Spurgo fosse biologiche",
              preventivo: 750.00,
              consuntivo: 748.00,
              movimenti: [
                { nMov: "833", dataMov: "2026-01-28", nDoc: "27", dataDoc: "2026-01-26", fornitore: "PIERLI", descrizione: "PIERLI - SERVIZIO COMPLETO DI SPURGO FOSSE BIOLOGICHE", importo: 462.00 },
                { nMov: "871", dataMov: "2026-08-31", nDoc: "371", dataDoc: "2026-08-31", fornitore: "PIERLI", descrizione: "PIERLI - SPURGO CUCINE E DEGRASSATORI CUCINE", importo: 286.00 }
              ]
            },
            {
              nome: "Servizio reperibilità",
              preventivo: 70.00,
              consuntivo: 73.20,
              movimenti: [
                { nMov: "835", dataMov: "2025-09-12", nDoc: "1444", dataDoc: "2025-09-10", fornitore: "STUDIO LOGICA 2", descrizione: "SERVIZIO REPERIBILITA' H.24 ANNO 2025", importo: 73.20 }
              ]
            },
            {
              nome: "Manutenzioni",
              preventivo: 200.00,
              consuntivo: 69.90,
              movimenti: [
                { nMov: "838", dataMov: "2026-04-03", nDoc: "838", dataDoc: "2026-04-03", fornitore: "COMUNE DI NONANTOLA", descrizione: "COMUNE DI NONANTOLA - CUP 2026", importo: 63.00 },
                { nMov: "844", dataMov: "2026-07-01", nDoc: "0327-0116", dataDoc: "2026-06-20", fornitore: "RIMBORSO CONDOMINO", descrizione: "RIMBORSO SCONTRINO PER CARTELLO \"RISERVATO AI CONDOMINI\" E ACQUISTI VARI", importo: 6.90 }
              ]
            }
          ]
        },
        {
          tabellaId: "gest_civ46",
          nome: "SPESE GESTIONE CIV. 46",
          preventivo: 1500.00,
          consuntivo: 1196.78,
          voci: [
            {
              nome: "Acqua",
              preventivo: 100.00,
              consuntivo: 133.23,
              movimenti: [
                { nMov: "839", dataMov: "2025-10-27", nDoc: "070", dataDoc: "2025-09-15", fornitore: "HERA / ACQUA", descrizione: "ACQUA 15/05/2025 - 31/08/2025", importo: 20.69 },
                { nMov: "840", dataMov: "2026-02-05", nDoc: "150", dataDoc: "2025-12-18", fornitore: "HERA / ACQUA", descrizione: "ACQUA 08/05/2025 - 09/12/2025", importo: 75.35 },
                { nMov: "841", dataMov: "2026-05-05", nDoc: "093", dataDoc: "2026-03-28", fornitore: "HERA / ACQUA", descrizione: "ACQUA 09/12/2025 - 15/03/2026", importo: 18.39 },
                { nMov: "842", dataMov: "2026-08-20", nDoc: "386", dataDoc: "2026-07-06", fornitore: "HERA / ACQUA", descrizione: "ACQUA 15/03/2026 - 21/06/2026", importo: 18.80 }
              ]
            },
            {
              nome: "Manutenzioni",
              preventivo: 200.00,
              consuntivo: 263.55,
              movimenti: [
                { nMov: "843", dataMov: "2026-02-06", nDoc: "1834-0090", dataDoc: "2026-01-02", fornitore: "RIMBORSO CONDOMINO", descrizione: "RIMBORSO SCONTRINO FERRAMENTA", importo: 4.50 },
                { nMov: "870", dataMov: "2026-08-31", nDoc: "46579", dataDoc: "2026-07-10", fornitore: "EUROCERT", descrizione: "EUROCERT - ISPEZIONE PERIODICA A 5 ANNI MESSA A TERRA DEL 08/07/2026", importo: 259.05 }
              ]
            },
            {
              nome: "Manutenzione del verde",
              preventivo: 1200.00,
              consuntivo: 800.00,
              movimenti: [
                { nMov: "845", dataMov: "2026-01-22", nDoc: "1", dataDoc: "2026-01-07", fornitore: "COTTAFAVA", descrizione: "COTTAFAVA - POTATURA CESPUGLI CONDOMINIALI+ESTIRPAZ.ERBACCE SU GHIAIA DEL 07/01/2026", importo: 400.00 },
                { nMov: "846", dataMov: "2026-05-20", nDoc: "69", dataDoc: "2026-05-11", fornitore: "COTTAFAVA", descrizione: "COTTAFAVA - ESTIRPAZ.ERBACCE SU GHIAIA A MANO E SU AUTOBLOCCANTI CON DECESP.+POTATURA CESPUGLI DEL 11/05/2026", importo: 400.00 }
              ]
            }
          ]
        },
        {
          tabellaId: "scala_civ44",
          nome: "SPESE SCALA CIV. 44",
          preventivo: 150.00,
          consuntivo: 108.58,
          voci: [
            {
              nome: "Manutenzioni",
              preventivo: 150.00,
              consuntivo: 108.58,
              movimenti: [
                { nMov: "877", dataMov: "2026-03-13", nDoc: "279", dataDoc: "2026-02-28", fornitore: "GIBI", descrizione: "GIBI - FORNITURA, POSA E CONTROLLO N°1 ESTINTORE 1° E 2° SEMESTRE 2026", importo: 108.58 }
              ]
            }
          ]
        },
        {
          tabellaId: "scala_civ46",
          nome: "SPESE SCALA CIV. 46",
          preventivo: 2500.00,
          consuntivo: 2784.11,
          voci: [
            {
              nome: "Energia elettrica",
              preventivo: 900.00,
              consuntivo: 842.00,
              movimenti: [
                { nMov: "847", dataMov: "2025-10-29", nDoc: "477", dataDoc: "2025-10-09", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA AGOSTO-SETTEMBRE 2025", importo: 141.00 },
                { nMov: "848", dataMov: "2025-12-29", nDoc: "106", dataDoc: "2025-12-09", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA OTTOBRE-NOVEMBRE 2025", importo: 147.00 },
                { nMov: "849", dataMov: "2026-02-27", nDoc: "908", dataDoc: "2026-02-07", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA DICEMBRE 2025-GENNAIO 2026", importo: 119.00 },
                { nMov: "850", dataMov: "2026-04-28", nDoc: "747", dataDoc: "2026-04-08", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA FEBBRAIO-MARZO 2026", importo: 148.00 },
                { nMov: "851", dataMov: "2026-06-29", nDoc: "732", dataDoc: "2026-06-09", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA APRILE-MAGGIO 2026", importo: 139.00 },
                { nMov: "868", dataMov: "2026-08-31", nDoc: "134", dataDoc: "2026-08-09", fornitore: "ENERGIA ELETTRICA", descrizione: "ENERGIA ELETTRICA GIUGNO-LUGLIO 2026", importo: 148.00 }
              ]
            },
            {
              nome: "Manutenzioni",
              preventivo: 200.00,
              consuntivo: 217.16,
              movimenti: [
                { nMov: "877", dataMov: "2026-03-13", nDoc: "279", dataDoc: "2026-02-28", fornitore: "GIBI", descrizione: "GIBI - FORNITURA, POSA E CONTROLLO N°2 ESTINTORI 1° E 2° SEMESTRE 2026", importo: 217.16 }
              ]
            },
            {
              nome: "Pulizia scala",
              preventivo: 1400.00,
              consuntivo: 1724.95,
              movimenti: [
                { nMov: "852", dataMov: "2025-12-09", nDoc: "1163", dataDoc: "2025-09-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE SETTEMBRE 2025", importo: 115.90 },
                { nMov: "854", dataMov: "2025-12-09", nDoc: "1239", dataDoc: "2025-10-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE OTTOBRE 2025", importo: 115.90 },
                { nMov: "856", dataMov: "2025-12-09", nDoc: "1425", dataDoc: "2025-11-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE NOVEMBRE 2025", importo: 115.90 },
                { nMov: "858", dataMov: "2026-02-06", nDoc: "5", dataDoc: "2026-02-03", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE GENNAIO 2026+N°1 INTERVENTO DICEMBRE 2025", importo: 208.25 },
                { nMov: "859", dataMov: "2026-03-04", nDoc: "8", dataDoc: "2026-02-28", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE FEBBRAIO 2026", importo: 167.00 },
                { nMov: "860", dataMov: "2026-04-03", nDoc: "10", dataDoc: "2026-03-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE MARZO 2026", importo: 167.00 },
                { nMov: "861", dataMov: "2026-05-14", nDoc: "13", dataDoc: "2026-05-03", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE APRILE 2026", importo: 167.00 },
                { nMov: "862", dataMov: "2026-06-24", nDoc: "17", dataDoc: "2026-05-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE MAGGIO 2026", importo: 167.00 },
                { nMov: "863", dataMov: "2026-07-02", nDoc: "21", dataDoc: "2026-06-30", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE GIUGNO 2026", importo: 167.00 },
                { nMov: "864", dataMov: "2026-08-04", nDoc: "25", dataDoc: "2026-07-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE LUGLIO 2026", importo: 167.00 },
                { nMov: "869", dataMov: "2026-08-31", nDoc: "29", dataDoc: "2026-08-31", fornitore: "IMPRESA PULIZIE", descrizione: "PULIZIE AGOSTO 2026", importo: 167.00 }
              ]
            }
          ]
        }
      ],
      spesePersonali: [
        { nMov: "865", dataMov: "2026-01-12", unitaId: "3", ruolo: "P", condomino: "Unità 3", descrizione: "POSTALI - CONV.+CONS.2024/25+PREV.SL2", importo: 2.90 },
        { nMov: "866", dataMov: "2026-01-12", unitaId: "3", ruolo: "P", condomino: "Unità 3", descrizione: "POSTALI - VERB.+PRES.+BIL.PREV.ORD.2025/26", importo: 2.90 }
      ],
      ripartoDichiarato: [
        { unitaId: "1", ruolo: "P", nome: "Unità 1", quote: { prop_generali: 232.31, parti_uguali: 195.60, gest_generali: 114.06, gest_civ46: 0, scala_civ44: 48.97, scala_civ46: 0 }, arr: 0, spPers: 0, totaleUnita: 590.94, saldoPrec: -1327.10, anticipiPagati: 0, saldoFinale: -736.16 },
        { unitaId: "2", ruolo: "P", nome: "Unità 2", quote: { prop_generali: 214.15, parti_uguali: 195.60, gest_generali: 105.15, gest_civ46: 193.88, scala_civ44: 0, scala_civ46: 328.52 }, arr: 0.02, spPers: 0, totaleUnita: 1037.32, saldoPrec: 89.86, anticipiPagati: 1281.20, saldoFinale: -154.02 },
        { unitaId: "3", ruolo: "P", nome: "Unità 3", quote: { prop_generali: 108.89, parti_uguali: 195.60, gest_generali: 53.46, gest_civ46: 98.13, scala_civ44: 0, scala_civ46: 100.23 }, arr: 0.02, spPers: 5.80, totaleUnita: 562.13, saldoPrec: 87.48, anticipiPagati: 646.95, saldoFinale: 2.66 },
        { unitaId: "4", ruolo: "P", nome: "Unità 4", quote: { prop_generali: 176.04, parti_uguali: 195.60, gest_generali: 86.44, gest_civ46: 157.98, scala_civ44: 0, scala_civ46: 348.01 }, arr: 0.01, spPers: 0, totaleUnita: 964.08, saldoPrec: 79.58, anticipiPagati: 1157.29, saldoFinale: -113.63 },
        { unitaId: "5", ruolo: "P", nome: "Unità 5", quote: { prop_generali: 145.19, parti_uguali: 195.60, gest_generali: 71.29, gest_civ46: 131.65, scala_civ44: 0, scala_civ46: 225.51 }, arr: 0, spPers: 0, totaleUnita: 769.24, saldoPrec: 83.34, anticipiPagati: 949.24, saldoFinale: -96.66 },
        { unitaId: "6", ruolo: "P", nome: "Unità 6", quote: { prop_generali: 234.12, parti_uguali: 195.60, gest_generali: 114.95, gest_civ46: 209.44, scala_civ44: 0, scala_civ46: 631.99 }, arr: 0.01, spPers: 0, totaleUnita: 1386.11, saldoPrec: 69.75, anticipiPagati: 1597.12, saldoFinale: -141.26 },
        { unitaId: "7", ruolo: "P", nome: "Unità 7 (P)", quote: { prop_generali: 181.49, parti_uguali: 195.60, gest_generali: 0, gest_civ46: 0, scala_civ44: 0, scala_civ46: 0 }, arr: 0, spPers: 0, totaleUnita: 377.09, saldoPrec: 13.64, anticipiPagati: 491.04, saldoFinale: -100.31 },
        { unitaId: "7", ruolo: "I", nome: "Unità 7 (I)", quote: { prop_generali: 0, parti_uguali: 0, gest_generali: 89.11, gest_civ46: 162.76, scala_civ44: 0, scala_civ46: 451.02 }, arr: 0.01, spPers: 0, totaleUnita: 702.90, saldoPrec: 59.31, anticipiPagati: 770.31, saldoFinale: -8.10 },
        { unitaId: "8", ruolo: "P", nome: "Unità 8", quote: { prop_generali: 252.27, parti_uguali: 195.60, gest_generali: 123.86, gest_civ46: 0, scala_civ44: 59.61, scala_civ46: 0 }, arr: 0.01, spPers: 0, totaleUnita: 631.35, saldoPrec: -364.92, anticipiPagati: 485.00, saldoFinale: -218.57 },
        { unitaId: "9", ruolo: "P", nome: "Unità 9", quote: { prop_generali: 65.34, parti_uguali: 195.60, gest_generali: 32.09, gest_civ46: 58.64, scala_civ44: 0, scala_civ46: 300.68 }, arr: 0, spPers: 0, totaleUnita: 652.35, saldoPrec: 60.74, anticipiPagati: 686.68, saldoFinale: 26.41 },
        { unitaId: "10", ruolo: "P", nome: "Unità 10", quote: { prop_generali: 205.08, parti_uguali: 0, gest_generali: 100.69, gest_civ46: 184.31, scala_civ44: 0, scala_civ46: 398.13 }, arr: 0, spPers: 0, totaleUnita: 888.21, saldoPrec: 81.90, anticipiPagati: 1186.23, saldoFinale: -216.12 }
      ],
      totaliRipartoDichiarato: {
        totaleUnita: 8561.71,
        saldoPrec: -1066.42,
        anticipiPagati: 9251.06,
        saldoFinale: -1755.77
      },
      bilancioPatrimoniale: {
        data: "2026-08-31",
        attivo: [
          { voce: "Saldo c/c", importo: 2753.50 },
          { voce: "Crediti verso fornitori", importo: 51.66 }
        ],
        passivo: [
          { voce: "Debiti verso fornitori", importo: 716.61 },
          { voce: "Debiti verso condòmini", importo: 1755.77 },
          { voce: "Ricavo vendita tosaerba", importo: 50.00 },
          { voce: "Disavanzo di cassa", importo: 282.78 }
        ],
        totaleAttivo: 2805.16,
        totalePassivo: 2805.16,
        note: "Versamenti registrati fino al 07/09/2026 (criterio di cassa), costi per competenza. Incassato il 100% delle rate a preventivo, nessuna morosità."
      }
    },

    {
      id: "2026-2027-ord",
      anno: "2026-2027",
      tipo: "preventivo",
      gestione: "Ordinaria",
      dal: "2026-09-01",
      al: "2027-08-31",
      totalePreventivo: 10000.00,
      totaleConsuntivo: null,
      totaleSpesePersonali: 0.00,
      totaleGenerale: 10000.00,
      categorie: [
        {
          tabellaId: "prop_generali", nome: "SPESE DI PROPRIETA' GENERALI", preventivo: 2020.00, consuntivo: null,
          voci: [
            { nome: "Assicurazione fabbricato", preventivo: 1680.00, consuntivo: null, movimenti: [] },
            { nome: "Manutenzioni proprietà", preventivo: 200.00, consuntivo: null, movimenti: [] },
            { nome: "Oneri bancari Credem", preventivo: 140.00, consuntivo: null, movimenti: [] }
          ]
        },
        {
          tabellaId: "parti_uguali", nome: "SPESE PROPRIETA' PARTI UGUALI", preventivo: 1765.00, consuntivo: null,
          voci: [
            { nome: "Amministrazione fabbricato", preventivo: 1185.00, consuntivo: null, movimenti: [] },
            { nome: "Adempimenti fiscali", preventivo: 580.00, consuntivo: null, movimenti: [] }
          ]
        },
        {
          tabellaId: "prop_civ46", nome: "SPESE PROPRIETA' CIV. 46", preventivo: 200.00, consuntivo: null,
          voci: [{ nome: "Manutenzioni", preventivo: 200.00, consuntivo: null, movimenti: [] }]
        },
        {
          tabellaId: "gest_generali", nome: "SPESE GENERALI DI GESTIONE", preventivo: 1025.00, consuntivo: null,
          voci: [
            { nome: "Spurgo fosse biologiche", preventivo: 750.00, consuntivo: null, movimenti: [] },
            { nome: "Servizio reperibilità", preventivo: 75.00, consuntivo: null, movimenti: [] },
            { nome: "Manutenzioni", preventivo: 200.00, consuntivo: null, movimenti: [] }
          ]
        },
        {
          tabellaId: "gest_civ46", nome: "SPESE GESTIONE CIV. 46", preventivo: 1560.00, consuntivo: null,
          voci: [
            { nome: "Acqua", preventivo: 140.00, consuntivo: null, movimenti: [] },
            { nome: "Manutenzioni", preventivo: 200.00, consuntivo: null, movimenti: [] },
            { nome: "Manutenzione del verde", preventivo: 1220.00, consuntivo: null, movimenti: [] }
          ]
        },
        {
          tabellaId: "scala_civ44", nome: "SPESE SCALA CIV. 44", preventivo: 110.00, consuntivo: null,
          voci: [{ nome: "Manutenzioni", preventivo: 110.00, consuntivo: null, movimenti: [] }]
        },
        {
          tabellaId: "scala_civ46", nome: "SPESE SCALA CIV. 46", preventivo: 3320.00, consuntivo: null,
          voci: [
            { nome: "Energia elettrica", preventivo: 1095.00, consuntivo: null, movimenti: [] },
            { nome: "Manutenzioni", preventivo: 220.00, consuntivo: null, movimenti: [] },
            { nome: "Pulizia scala", preventivo: 2005.00, consuntivo: null, movimenti: [] }
          ]
        }
      ],
      spesePersonali: [],
      ripartoDichiarato: [
        { unitaId: "1", ruolo: "P", nome: "Unità 1", quote: { prop_generali: 258.56, parti_uguali: 196.11, prop_civ46: 0, gest_generali: 131.20, gest_civ46: 0, scala_civ44: 49.61, scala_civ46: 0 }, arr: 0, spPers: 0, totaleUnita: 635.48, saldoPrec: -736.16, anticipiPagati: 0, saldoFinale: -100.68 },
        { unitaId: "2", ruolo: "P", nome: "Unità 2", quote: { prop_generali: 238.36, parti_uguali: 196.11, prop_civ46: 32.40, gest_generali: 120.95, gest_civ46: 252.72, scala_civ44: 0, scala_civ46: 391.76 }, arr: 0, spPers: 0, totaleUnita: 1232.30, saldoPrec: -154.02, anticipiPagati: 0, saldoFinale: 1078.28 },
        { unitaId: "3", ruolo: "P", nome: "Unità 3", quote: { prop_generali: 121.20, parti_uguali: 196.11, prop_civ46: 16.40, gest_generali: 61.50, gest_civ46: 127.92, scala_civ44: 0, scala_civ46: 119.52 }, arr: 0, spPers: 0, totaleUnita: 642.65, saldoPrec: 2.66, anticipiPagati: 0, saldoFinale: 645.31 },
        { unitaId: "4", ruolo: "P", nome: "Unità 4", quote: { prop_generali: 195.94, parti_uguali: 196.11, prop_civ46: 26.40, gest_generali: 99.42, gest_civ46: 205.92, scala_civ44: 0, scala_civ46: 415.00 }, arr: 0.01, spPers: 0, totaleUnita: 1138.80, saldoPrec: -113.63, anticipiPagati: 0, saldoFinale: 1025.17 },
        { unitaId: "5", ruolo: "P", nome: "Unità 5", quote: { prop_generali: 161.60, parti_uguali: 196.11, prop_civ46: 22.00, gest_generali: 82.00, gest_civ46: 171.60, scala_civ44: 0, scala_civ46: 268.92 }, arr: 0, spPers: 0, totaleUnita: 902.23, saldoPrec: -96.66, anticipiPagati: 0, saldoFinale: 805.57 },
        { unitaId: "6", ruolo: "P", nome: "Unità 6", quote: { prop_generali: 260.58, parti_uguali: 196.11, prop_civ46: 35.00, gest_generali: 132.22, gest_civ46: 273.00, scala_civ44: 0, scala_civ46: 753.64 }, arr: 0.01, spPers: 0, totaleUnita: 1650.56, saldoPrec: -141.26, anticipiPagati: 0, saldoFinale: 1509.30 },
        { unitaId: "7", ruolo: "P", nome: "Unità 7 (P)", quote: { prop_generali: 202.00, parti_uguali: 196.11, prop_civ46: 27.20, gest_generali: 0, gest_civ46: 0, scala_civ44: 0, scala_civ46: 0 }, arr: 0, spPers: 0, totaleUnita: 425.31, saldoPrec: -100.31, anticipiPagati: 0, saldoFinale: 325.00 },
        { unitaId: "7", ruolo: "I", nome: "Unità 7 (I)", quote: { prop_generali: 0, parti_uguali: 0, prop_civ46: 0, gest_generali: 102.50, gest_civ46: 212.16, scala_civ44: 0, scala_civ46: 537.84 }, arr: 0, spPers: 0, totaleUnita: 852.50, saldoPrec: -8.10, anticipiPagati: 0, saldoFinale: 844.40 },
        { unitaId: "8", ruolo: "P", nome: "Unità 8", quote: { prop_generali: 280.78, parti_uguali: 196.11, prop_civ46: 0, gest_generali: 142.48, gest_civ46: 0, scala_civ44: 60.39, scala_civ46: 0 }, arr: 0, spPers: 0, totaleUnita: 679.76, saldoPrec: -218.57, anticipiPagati: 0, saldoFinale: 461.19 },
        { unitaId: "9", ruolo: "P", nome: "Unità 9", quote: { prop_generali: 72.72, parti_uguali: 196.11, prop_civ46: 9.80, gest_generali: 36.90, gest_civ46: 76.44, scala_civ44: 0, scala_civ46: 358.56 }, arr: 0, spPers: 0, totaleUnita: 750.53, saldoPrec: 26.41, anticipiPagati: 0, saldoFinale: 776.94 },
        { unitaId: "10", ruolo: "P", nome: "Unità 10", quote: { prop_generali: 228.26, parti_uguali: 0, prop_civ46: 30.80, gest_generali: 115.82, gest_civ46: 240.24, scala_civ44: 0, scala_civ46: 474.76 }, arr: 0, spPers: 0, totaleUnita: 1089.88, saldoPrec: -216.12, anticipiPagati: 0, saldoFinale: 873.76 }
      ],
      totaliRipartoDichiarato: {
        totaleUnita: 10000.00,
        saldoPrec: -1755.76,
        anticipiPagati: 0,
        saldoFinale: 8244.24
      },
      rate: {
        scadenze: [
          { numero: 1, data: "2026-10-31", percentuale: 50, nota: "Saldo prec. accorpato a Rata 1" },
          { numero: 2, data: "2027-03-31", percentuale: 50, nota: "" }
        ],
        righe: [
          { unitaId: "1", ruolo: "P", nome: "Unità 1", totalePreventivo: 635.48, saldoPrec: -736.16, totaleDovuto: -100.68, rata1: -100.68, rata2: 0.00 },
          { unitaId: "2", ruolo: "P", nome: "Unità 2", totalePreventivo: 1232.30, saldoPrec: -154.02, totaleDovuto: 1078.28, rata1: 462.28, rata2: 616.00 },
          { unitaId: "3", ruolo: "P", nome: "Unità 3", totalePreventivo: 642.65, saldoPrec: 2.66, totaleDovuto: 645.31, rata1: 324.31, rata2: 321.00 },
          { unitaId: "4", ruolo: "P", nome: "Unità 4", totalePreventivo: 1138.80, saldoPrec: -113.63, totaleDovuto: 1025.17, rata1: 456.17, rata2: 569.00 },
          { unitaId: "5", ruolo: "P", nome: "Unità 5", totalePreventivo: 902.23, saldoPrec: -96.66, totaleDovuto: 805.57, rata1: 354.57, rata2: 451.00 },
          { unitaId: "6", ruolo: "P", nome: "Unità 6", totalePreventivo: 1650.56, saldoPrec: -141.26, totaleDovuto: 1509.30, rata1: 684.30, rata2: 825.00 },
          { unitaId: "7", ruolo: "P", nome: "Unità 7 (P)", totalePreventivo: 425.31, saldoPrec: -100.31, totaleDovuto: 325.00, rata1: 112.00, rata2: 213.00 },
          { unitaId: "7", ruolo: "I", nome: "Unità 7 (I)", totalePreventivo: 852.50, saldoPrec: -8.10, totaleDovuto: 844.40, rata1: 418.40, rata2: 426.00 },
          { unitaId: "8", ruolo: "P", nome: "Unità 8", totalePreventivo: 679.76, saldoPrec: -218.57, totaleDovuto: 461.19, rata1: 121.19, rata2: 340.00 },
          { unitaId: "9", ruolo: "P", nome: "Unità 9", totalePreventivo: 750.53, saldoPrec: 26.41, totaleDovuto: 776.94, rata1: 401.94, rata2: 375.00 },
          { unitaId: "10", ruolo: "P", nome: "Unità 10", totalePreventivo: 1089.88, saldoPrec: -216.12, totaleDovuto: 873.76, rata1: 328.76, rata2: 545.00 }
        ],
        totali: { totalePreventivo: 10000.00, saldoPrec: -1755.76, totaleDovuto: 8244.24, rata1: 3563.24, rata2: 4681.00 }
      },
      bilancioPatrimoniale: null
    }
  ]
};
