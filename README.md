# CondoCheck — Condominio TERMINAL (Nonantola)

Web App statica (zero-build, pronta per **GitHub Pages**) con **Build Pubblica Anonimizzata GDPR** per leggere in modo chiaro i rendiconti condominiali, verificare automaticamente la correttezza delle ripartizioni millesimali, monitorare gli obblighi di legge, simulare lavori straordinari/quorum e costruire uno storico pluriennale.

## Privacy & GDPR (Build Pubblica Anonimizzata)
- Nel codice sorgente pubblico (`data/initial-data.js`) **non è presente in chiaro nessun nome/cognome né l'IBAN completo**.
- Tutti i nominativi e l'IBAN completo sono cifrati con **AES-256-CBC + PBKDF2-SHA256 (100.000 iterazioni)** e decifrati **solo in memoria lato browser** cliccando **🔒 Area Condòmini** e inserendo la password condominiale condivisa tra i condòmini.

## Funzionalità principali
1. **Filtro Civico (`Tutti | Civ. 44 | Civ. 46`) & Selettore Unità**: filtra istantaneamente tutte le sezioni per il solo Civico 44 (2 unità), il solo Civico 46 (8 unità) o l'intero condominio, mostrando le spese esclusive + la quota delle spese comuni.
2. **Panoramica & Cassa (Art. 1130-bis c.c.)**: banner scadenze rate correnti con stato automatico, grafici personalizzati, Piano Rate, Bilancio Patrimoniale, **Riconciliazione Cassa vs Competenza** e **Calendario Flussi di Cassa Stimati 2026/27**.
3. **Verifica Riparto (Audit)**: quadratura movimenti, ricalcolo indipendente delle tabelle millesimali (incluse le 9/10 quote *Parti Uguali* e separazione Proprietario/Inquilino), continuità saldi tra esercizi e rilevamento anomalie.
4. **Spese & Movimenti**: esploratore gerarchico filtrabile per civico/categoria/fornitore, calcolo quota individuale o di civico per fattura ed export CSV.
5. **Scadenzario & Impianti**: monitoraggio scadenze e obblighi di legge (Messa a terra DPR 462/01 Eurocert 2031, Estintori GIBI, Polizza AXA, Spurgo Pierli, Verde Cottafava, Adempimenti fiscali) filtrati per civico.
6. **Simulatore & Quorum (Art. 1136 & 1123 c. 3 c.c.)**: calcolo quote per lavori straordinari (con rate e detrazioni IRPEF 36%/50% in 10 anni) e calcolatore quorum assembleari sia per l'intero condominio (9 teste) sia per **condominio parziale** di singolo civico (Civ. 44 = 2 teste; Civ. 46 = 7 teste).
7. **Storico & Analisi (2021–2027) + Aggiungi Storico**: grafici multi-anno, importazione PDF *Studio Logica 2* lato browser, inserimento guidato e import/export JSON anonimizzato.
8. **Contatti Amministratore & Guida all'uso**: rubrica completa Studio Logica 2 con chiamata rapida H24 e manuale completo integrato nell'app.

## PWA (Installabile su Smartphone e PC + Avviso Aggiornamenti)
- L'app è una **Progressive Web App (PWA)** completa (`manifest.webmanifest` + `sw.js` + icone `icons/icon-192.png` e `512.png`).
- Se non è ancora installata, mostra il pulsante **📲 Installa App** nell'intestazione (prompt nativo su Android/Chrome/Edge e guida rapida su Safari iOS). Una volta installata, il pulsante scompare automaticamente.
- **Come avvisare i condòmini di una nuova versione**: ogni volta che aggiorni i dati o il codice su GitHub, incrementa la stringa `APP_VERSION` in `sw.js` (es. da `"2026.12.28-v1"` a `"2026.12.28-v2"`). Chi apre l'app vedrà automaticamente il banner **"Nuova versione disponibile! — Aggiorna ora"**.

## Come pubblicare su GitHub Pages (2 minuti)
1. Crea un repository su GitHub (es. `condominio-terminal`) e carica tutti i file di questa cartella nel branch `main`.
2. Vai su **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`** / cartella **`/(root)`** → **Save**.
3. Dopo ~1 minuto l'app è online su `https://<tuo-utente>.github.io/condominio-terminal/` e pronta da condividere con i condòmini (fornendo loro la password dell'Area Condòmini separatamente, es. via WhatsApp).
