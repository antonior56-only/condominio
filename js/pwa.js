/**
 * Gestione PWA:
 * 1. Pulsante "Installa App" (visibile solo se l'app non è già installata in standalone)
 *    - Android / Chrome / Edge: prompt nativo beforeinstallprompt
 *    - iOS Safari: modale con istruzioni rapide "Condividi -> Aggiungi a Home"
 * 2. Registrazione Service Worker + Banner di avviso quando è disponibile una nuova versione
 */
(function () {
  let deferredPrompt = null;
  let waitingWorker = null;
  let refreshing = false;

  function isStandalone() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }

  function isIosSafari() {
    const ua = window.navigator.userAgent || "";
    const isIos = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isWebkit = /WebKit/.test(ua) && !/CriOS|FxiOS|OPiOS|EdgiOS/.test(ua);
    return isIos && isWebkit;
  }

  function showInstallButton(show) {
    const btn = document.getElementById("btn-install-pwa");
    if (!btn) return;
    btn.style.display = show && !isStandalone() ? "inline-flex" : "none";
  }

  function showUpdateBanner(worker) {
    waitingWorker = worker;
    const banner = document.getElementById("pwa-update-banner");
    if (banner) banner.classList.add("show");
  }

  function hideUpdateBanner() {
    const banner = document.getElementById("pwa-update-banner");
    if (banner) banner.classList.remove("show");
  }

  function initPwa() {
    const btnInstall = document.getElementById("btn-install-pwa");
    const btnUpdateNow = document.getElementById("btn-pwa-update-now");
    const btnUpdateLater = document.getElementById("btn-pwa-update-later");
    const iosModal = document.getElementById("modal-ios-install");
    const btnIosClose = document.getElementById("btn-ios-close");

    // Se già installata, nascondi sempre il pulsante
    if (isStandalone()) {
      showInstallButton(false);
    } else if (isIosSafari()) {
      // Su iOS Safari non esiste beforeinstallprompt: mostriamo il pulsante con guida dedicata
      showInstallButton(true);
    }

    window.addEventListener("beforeinstallprompt", (ev) => {
      ev.preventDefault();
      deferredPrompt = ev;
      showInstallButton(true);
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      showInstallButton(false);
    });

    btnInstall?.addEventListener("click", async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === "accepted") {
          showInstallButton(false);
        }
        deferredPrompt = null;
      } else if (isIosSafari() && iosModal) {
        iosModal.classList.add("open");
      }
    });

    btnIosClose?.addEventListener("click", () => iosModal?.classList.remove("open"));
    iosModal?.addEventListener("click", (ev) => {
      if (ev.target.id === "modal-ios-install") iosModal.classList.remove("open");
    });

    btnUpdateNow?.addEventListener("click", () => {
      if (waitingWorker) {
        waitingWorker.postMessage({ type: "SKIP_WAITING" });
      } else {
        window.location.reload();
      }
    });

    btnUpdateLater?.addEventListener("click", hideUpdateBanner);

    // Registrazione Service Worker (updateViaCache: 'none' evita la cache HTTP 10 min di GitHub Pages)
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((reg) => {
        reg.update().catch(() => {});
        // Se c'è già un nuovo SW in attesa al caricamento
        if (reg.waiting && navigator.serviceWorker.controller) {
          showUpdateBanner(reg.waiting);
        }

        reg.addEventListener("updatefound", () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener("statechange", () => {
            if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
              showUpdateBanner(newWorker);
            }
          });
        });

        // Pulsante manuale "Verifica aggiornamenti" nel footer
        document.getElementById("btn-force-refresh")?.addEventListener("click", async (ev) => {
          ev.preventDefault();
          try {
            await reg.update();
            if (reg.waiting) {
              reg.waiting.postMessage({ type: "SKIP_WAITING" });
              return;
            }
            const keys = await caches.keys();
            await Promise.all(keys.map((k) => caches.delete(k)));
          } catch (_) {}
          window.location.reload();
        });

        // Controllo periodico aggiornamenti (ogni 30 minuti e al rientro sulla tab)
        setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") reg.update().catch(() => {});
        });
      }).catch((err) => {
        console.warn("Registrazione Service Worker non riuscita:", err);
      });

      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (refreshing) return;
        refreshing = true;
        window.location.reload();
      });
    }
  }

  window.addEventListener("DOMContentLoaded", initPwa);
})();
