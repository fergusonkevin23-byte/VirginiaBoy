import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const products = [
  ["richmond-oxford", "Richmond Oxford", "#e7e1d6", "#d5cfc2"],
  ["chesapeake-chore-coat", "Chesapeake Chore Coat", "#c9cdc0", "#b7bbae"],
  ["james-river-trouser", "James River Trouser", "#d9d4cc", "#c7c1b8"],
  ["piedmont-merino-crew", "Piedmont Merino Crew", "#e0d6d2", "#cec3be"],
  ["tidewater-polo", "Tidewater Polo", "#d5dee6", "#c3ced8"],
  ["blue-ridge-field-jacket", "Blue Ridge Field Jacket", "#e6d8c4", "#d4c4ac"],
  ["capitol-pleated-short", "Capitol Pleated Short", "#e7e1d0", "#d5ceb8"],
  ["shenandoah-flannel", "Shenandoah Flannel", "#e4d6d2", "#d2c2bd"],
];

function card(title, subtitle, fill) {
  return `<svg width="800" height="1000" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="1000" fill="${fill}"/>
    <text x="400" y="460" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="28" fill="#1a1917">${title}</text>
    <text x="400" y="510" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="22" fill="#5f5b55">${subtitle}</text>
  </svg>`;
}

await mkdir("public/placeholders", { recursive: true });

for (const [slug, name, primary, secondary] of products) {
  await sharp(Buffer.from(card("PLACEHOLDER", name, primary)))
    .png()
    .toFile(`public/placeholders/${slug}-1.png`);
  await sharp(Buffer.from(card("PLACEHOLDER", `${name} · detail`, secondary)))
    .png()
    .toFile(`public/placeholders/${slug}-2.png`);
}

const hero = `<svg width="1600" height="1000" xmlns="http://www.w3.org/2000/svg">
  <rect width="1600" height="1000" fill="#e6e1d8"/>
  <text x="800" y="470" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="42" fill="#1a1917">PLACEHOLDER HERO</text>
  <text x="800" y="530" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="28" fill="#5f5b55">VirginiaBoy</text>
</svg>`;

await sharp(Buffer.from(hero)).png().toFile("public/placeholders/hero.png");
console.log("Wrote public/placeholders");
