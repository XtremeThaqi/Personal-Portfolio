// Builds the DevTrack project image: the app screenshot inside a front-facing laptop
// on a black background, matching blini-preview.webp (1100x825, same framing and lighting).
//
// The laptop is drawn here as SVG (no downloaded mockup or template), so the image can be
// regenerated from a new screenshot at any time:
//
//   1. Save a 1168x730 screenshot, at 2x, of the DevTrack dashboard as scripts/mockups/devtrack-screenshot.png
//   2. npm run mockup:devtrack
//
// The screen is 16:10, the same shape as a 1168x730 capture, so the screenshot fills it
// exactly. A screenshot with another aspect ratio is scaled to cover the screen and trimmed
// evenly from the long side (never stretched).

import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(root, "scripts/mockups/devtrack-screenshot.png");
const OUTPUT = path.join(root, "src/app/components/images/devtrack-preview.webp");

// Final size, same as blini-preview.webp. Everything is drawn at SCALE x and downsampled
// once at the end for clean anti-aliasing.
const W = 1100;
const H = 825;
const SCALE = 2;

// Geometry in final-image pixels, sized and placed like the laptop in blini-preview.webp.
const cx = W / 2;
const screen = { w: 648, h: 405, y: 180 }; // 16:10
screen.x = cx - screen.w / 2;
const bezel = { side: 10, top: 12, bottom: 4 };
const chinH = 16; // dark hinge strip under the display
const lid = {
    x: screen.x - bezel.side,
    y: screen.y - bezel.top,
    w: screen.w + bezel.side * 2,
    h: bezel.top + screen.h + bezel.bottom + chinH,
};
const base = { w: 802, h: 30, y: lid.y + lid.h };
base.x = cx - base.w / 2;
const notch = { w: 126, h: 9 }; // thumb cut-out on the front edge of the base

function laptopSvg() {
    const s = SCALE;
    const lidR = 18;
    const screenR = 6;
    const baseBottom = base.y + base.h;

    return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W * s}" height="${H * s}" viewBox="0 0 ${W} ${H}">
  <defs>
    <!-- Background: soft light from above, darker edges -->
    <radialGradient id="bgTop" cx="${cx}" cy="150" r="620" gradientUnits="userSpaceOnUse"
        gradientTransform="translate(${cx} 150) scale(1 0.85) translate(${-cx} -150)">
      <stop offset="0" stop-color="rgb(22,22,24)"/>
      <stop offset="0.55" stop-color="rgb(11,11,12)"/>
      <stop offset="1" stop-color="rgb(1,1,1)"/>
    </radialGradient>
    <!-- Light pooling on the surface in front of the laptop -->
    <radialGradient id="floorGlow" cx="${cx}" cy="${baseBottom + 20}" r="1" gradientUnits="userSpaceOnUse"
        gradientTransform="translate(${cx} ${baseBottom + 20}) scale(520 58) translate(${-cx} ${-(baseBottom + 20)})">
      <stop offset="0" stop-color="rgb(40,40,42)" stop-opacity="1"/>
      <stop offset="0.5" stop-color="rgb(28,28,30)" stop-opacity="0.75"/>
      <stop offset="1" stop-color="rgb(12,12,13)" stop-opacity="0"/>
    </radialGradient>
    <filter id="blur6" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="blur2" x="-10%" y="-200%" width="120%" height="500%"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="blur14" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>

    <!-- Aluminium rim of the lid -->
    <linearGradient id="rim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a7a9ad"/>
      <stop offset="0.5" stop-color="#7d7f83"/>
      <stop offset="1" stop-color="#5c5e61"/>
    </linearGradient>
    <linearGradient id="chin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b0b0c"/>
      <stop offset="0.6" stop-color="#151517"/>
      <stop offset="1" stop-color="#1d1d20"/>
    </linearGradient>
    <!-- Base: lit top lip, flat front face, rounded lower edge, dark underside -->
    <linearGradient id="baseV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5b5e"/>
      <stop offset="0.08" stop-color="#727376"/>
      <stop offset="0.45" stop-color="#68696c"/>
      <stop offset="0.55" stop-color="#5d5e61"/>
      <stop offset="0.68" stop-color="#6e6f72"/>
      <stop offset="0.76" stop-color="#3c3c3e"/>
      <stop offset="0.86" stop-color="#1c1c1d"/>
      <stop offset="1" stop-color="#121213"/>
    </linearGradient>
    <!-- Specular highlights where the base curves round at each end -->
    <linearGradient id="baseH" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="0.008" stop-color="#ffffff" stop-opacity="0.6"/>
      <stop offset="0.03" stop-color="#ffffff" stop-opacity="0.08"/>
      <stop offset="0.5" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="0.97" stop-color="#ffffff" stop-opacity="0.08"/>
      <stop offset="0.992" stop-color="#ffffff" stop-opacity="0.6"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="notch" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9c9da0"/>
      <stop offset="1" stop-color="#bdbec1"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bgTop)"/>
  <rect x="0" y="${baseBottom - 40}" width="${W}" height="160" fill="url(#floorGlow)"/>

  <!-- Faint halo behind the lid so it separates from the background -->
  <rect x="${lid.x + 20}" y="${lid.y + 30}" width="${lid.w - 40}" height="${lid.h - 40}" rx="40"
        fill="rgb(60,60,64)" opacity="0.18" filter="url(#blur14)"/>

  <!-- Contact shadow under the base -->
  <ellipse cx="${cx}" cy="${baseBottom + 3}" rx="${base.w / 2 + 10}" ry="7" fill="#000" opacity="0.95" filter="url(#blur6)"/>
  <rect x="${base.x + 12}" y="${baseBottom - 2}" width="${base.w - 24}" height="5" fill="#000" filter="url(#blur2)"/>

  <!-- Rubber feet, just visible under the front edge -->
  <rect x="${base.x + 80}" y="${baseBottom - 1}" width="140" height="4" rx="2" fill="#1b1b1d"/>
  <rect x="${base.x + base.w - 220}" y="${baseBottom - 1}" width="140" height="4" rx="2" fill="#1b1b1d"/>

  <!-- Lid: aluminium rim, black bezel, display hinge strip -->
  <path d="M ${lid.x} ${lid.y + lidR} a ${lidR} ${lidR} 0 0 1 ${lidR} ${-lidR} h ${lid.w - lidR * 2}
           a ${lidR} ${lidR} 0 0 1 ${lidR} ${lidR} v ${lid.h - lidR} h ${-lid.w} Z" fill="url(#rim)"/>
  <path d="M ${lid.x + 1.6} ${lid.y + lidR} a ${lidR - 1.6} ${lidR - 1.6} 0 0 1 ${lidR - 1.6} ${-(lidR - 1.6)}
           h ${lid.w - lidR * 2} a ${lidR - 1.6} ${lidR - 1.6} 0 0 1 ${lidR - 1.6} ${lidR - 1.6}
           v ${lid.h - lidR} h ${-(lid.w - 3.2)} Z" fill="#040404"/>
  <rect x="${lid.x + 1.6}" y="${lid.y + lid.h - chinH}" width="${lid.w - 3.2}" height="${chinH}" fill="url(#chin)"/>

  <!-- Screen area (the screenshot is composited over this) -->
  <path d="M ${screen.x} ${screen.y + screenR} a ${screenR} ${screenR} 0 0 1 ${screenR} ${-screenR}
           h ${screen.w - screenR * 2} a ${screenR} ${screenR} 0 0 1 ${screenR} ${screenR}
           v ${screen.h - screenR} h ${-screen.w} Z" fill="#0d1113"/>

  <!-- Camera -->
  <circle cx="${cx}" cy="${lid.y + bezel.top / 2 + 0.5}" r="2.3" fill="#15181c"/>
  <circle cx="${cx - 0.6}" cy="${lid.y + bezel.top / 2}" r="0.8" fill="#2f3945"/>

  <!-- Base -->
  <path d="M ${base.x + 3} ${base.y} h ${base.w - 6} q 3 0 3 3 v ${base.h - 17}
           q 0 14 -14 14 h ${-(base.w - 28)} q -14 0 -14 -14 v ${-(base.h - 17)} q 0 -3 3 -3 Z" fill="url(#baseV)"/>
  <path d="M ${base.x + 3} ${base.y} h ${base.w - 6} q 3 0 3 3 v ${base.h - 17}
           q 0 14 -14 14 h ${-(base.w - 28)} q -14 0 -14 -14 v ${-(base.h - 17)} q 0 -3 3 -3 Z" fill="url(#baseH)"/>
  <rect x="${base.x + 3}" y="${base.y}" width="${base.w - 6}" height="1" fill="#8e9094" opacity="0.8"/>
  <path d="M ${cx - notch.w / 2} ${base.y} h ${notch.w} v ${notch.h - 5} q 0 5 -5 5 h ${-(notch.w - 10)} q -5 0 -5 -5 Z"
        fill="url(#notch)"/>
</svg>`;
}

// Rounded-top mask for the screenshot, at SCALE.
function screenMaskSvg() {
    const s = SCALE;
    const r = 6 * s;
    const w = screen.w * s;
    const h = screen.h * s;
    return Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
           <path d="M 0 ${r} a ${r} ${r} 0 0 1 ${r} ${-r} h ${w - 2 * r} a ${r} ${r} 0 0 1 ${r} ${r} V ${h} H 0 Z" fill="#fff"/>
         </svg>`,
    );
}

async function main() {
    const s = SCALE;

    // Cover the screen area without stretching: scale to fill, trim evenly from the long side.
    const screenshot = await sharp(SOURCE)
        .resize(screen.w * s, screen.h * s, { fit: "cover", position: "centre", kernel: "lanczos3" })
        .composite([{ input: screenMaskSvg(), blend: "dest-in" }])
        .png()
        .toBuffer();

    const full = await sharp(Buffer.from(laptopSvg()))
        .composite([{ input: screenshot, left: screen.x * s, top: screen.y * s }])
        .png()
        .toBuffer();

    const info = await sharp(full)
        .resize(W, H, { kernel: "lanczos3" })
        .webp({ quality: 85, effort: 6, smartSubsample: true })
        .toFile(OUTPUT);

    console.log(`Wrote ${path.relative(root, OUTPUT)} (${info.width}x${info.height}, ${(info.size / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
