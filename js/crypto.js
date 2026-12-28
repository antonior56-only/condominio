/**
 * Decifratura lato client (Web Crypto API: PBKDF2-SHA256 + AES-256-CBC)
 * I dati sensibili (nominativi e IBAN completo) non sono mai presenti in chiaro nel repository pubblico.
 */
window.CondoCrypto = (function () {
  function b64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function unlock(password, bundle) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Web Crypto API richiede HTTPS (GitHub Pages) o localhost.");
    }
    if (!password) {
      throw new Error("Inserisci la password.");
    }

    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
      "raw",
      enc.encode(password),
      { name: "PBKDF2" },
      false,
      ["deriveKey"]
    );

    const key = await window.crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: b64ToBytes(bundle.salt),
        iterations: bundle.iterations || 100000,
        hash: "SHA-256"
      },
      keyMaterial,
      { name: "AES-CBC", length: 256 },
      false,
      ["decrypt"]
    );

    try {
      const decryptedBuf = await window.crypto.subtle.decrypt(
        { name: "AES-CBC", iv: b64ToBytes(bundle.iv) },
        key,
        b64ToBytes(bundle.data)
      );
      const text = new TextDecoder().decode(decryptedBuf);
      return JSON.parse(text);
    } catch (_) {
      throw new Error("Password non corretta.");
    }
  }

  return { unlock };
})();
