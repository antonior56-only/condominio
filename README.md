# CondoCheck — Condominio TERMINAL (Nonantola)

Web App statica (zero-build, pronta per **GitHub Pages**) con **Build Pubblica Anonimizzata GDPR** per leggere in modo chiaro i rendiconti condominiali, verificare automaticamente la correttezza delle ripartizioni millesimali, monitorare gli obblighi di legge, simulare lavori straordinari/quorum e costruire uno storico pluriennale.

## Privacy & GDPR (Build Pubblica Anonimizzata)
- Nel codice sorgente pubblico (`data/initial-data.js`) **non è presente in chiaro nessun nome/cognome né l'IBAN completo**.
- Tutti i nominativi e l'IBAN completo sono cifrati con **AES-256-CBC + PBKDF2-SHA256 (100.000 iterazioni)** e decifrati **solo in memoria lato browser** cliccando **🔒 Area Condòmini** e inserendo la password condominiale condivisa tra i condòmini.

## Funzionalità principali
1. **Panoramica & Cassa (Art. 1130-bis c.c.)**: selettore libero della propria unità, grafici personalizzati sulla propria quota, Piano Rate 2026/27, Bilancio Patrimoniale, **Riconciliazione Cassa vs Competenza** e **Calendario Flussi di Cassa Stimati 2026/27**.
2. **Verifica Riparto (Audit)**: quadratura di tutti i 111 movimenti, ricalcolo indipendente delle 8 tabelle millesimali (inclusa *Parti Uguali* su 9 quote e separazione Proprietario/Inquilino), continuità saldi tra esercizi e rilevamento anomalie (rincari ricorrenti, sovrapposizioni bollette).
3. **Spese & Movimenti**: esploratore gerarchico, ricerca istantanea per fornitore/descrizione con quota della propria unità ed export CSV.
4. **Scadenzario & Impianti**: monitoraggio scadenze e obblighi di legge (Messa a terra DPR 462/01 Eurocert 2031, Estintori GIBI, Polizza AXA, Spurgo Pierli, Verde Cottafava, Adempimenti fiscali) con aggiunta e rinnovo rapido.
5. **Simulatore & Quorum (Art. 1136 c.c.)**: calcolo quote per lavori straordinari (con rate e detrazioni IRPEF 36%/50% in 10 anni) e calcolatore quorum assembleari con gestione deleghe e conteggio corretto delle **9 teste effettive** (Unità 9 + 10 = stesso proprietario).
6. **Storico & Analisi + Aggiungi Storico**: grafici multi-anno, importazione PDF *Studio Logica 2* lato browser, inserimento guidato e import/export JSON anonimizzato.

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
