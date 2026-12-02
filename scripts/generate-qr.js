/**
 * Generates the app QR codes used on the website.
 *
 * Usage:
 *   node scripts/generate-qr.js
 *
 * Edit the URLS below (or pass them as CLI args) and re-run:
 *   node scripts/generate-qr.js "https://play.google.com/store/apps/details?id=..." "https://play.google.com/store/apps/details?id=..."
 */

const QRCode = require("qrcode");
const path = require("path");
const fs = require("fs");

const URLS = {
  docdoor:
    process.argv[2] ||
    "https://play.google.com/store/apps/details?id=com.app.docdoor&hl=en_IN",
  focus:
    process.argv[3] ||
    "https://play.google.com/store/apps/details?id=com.divyatech.focusfloat&hl=en_IN",
};

const OUT_DIR = path.join(__dirname, "..", "img");

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  for (const [name, url] of Object.entries(URLS)) {
    const file = path.join(OUT_DIR, `qr-${name}.png`);
    await QRCode.toFile(file, url, {
      width: 600,
      margin: 2,
      color: { dark: "#000000", light: "#ffffff" },
      errorCorrectionLevel: "M",
    });
    console.log(`Created ${file} -> ${url}`);
  }
})();
