// Builds the page's illustrations as standalone SVG files from the brand's canonical art module.
// Run: node tools/scenes.mjs   (writes img/scene-*.svg)
import { writeFileSync, mkdirSync } from "node:fs";
import * as A from "../../08-identidad/personajes/art.mjs";

const W = 1200, H = 900;
const vb = (v) => v.join(" ");

// place a character by its feet (cx, feetY) at width w
function feet(vbArr, inner, cx, feetY, w) {
  const h = (w * vbArr[3]) / vbArr[2];
  const top = feetY - (h * -vbArr[1]) / vbArr[3];
  return `<svg x="${cx - w / 2}" y="${top}" width="${w}" height="${h}" viewBox="${vb(vbArr)}">${inner}</svg>`;
}
function item(inner, cx, cy, w, v = [-60, -60, 120, 120]) {
  const h = (w * v[3]) / v[2];
  return `<svg x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" viewBox="${vb(v)}">${inner}</svg>`;
}
const ground = (bg, blob) => `<rect width="${W}" height="${H}" fill="${bg}"/>
  <circle cx="${blob[0]}" cy="${blob[1]}" r="${blob[2]}" fill="${blob[3]}"/>
  <ellipse cx="600" cy="790" rx="520" ry="70" fill="#DCE4D3"/>`;

const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${body}</svg>`;

const scenes = {
  // C: play led by the child
  conecta: svg(`${ground("#F6EFE6", [930, 260, 300, "#EBDAC5"])}
    ${feet(A.ALE_SIT_VB, A.aleSit("c1", { expr: "smile" }), 450, 800, 430)}
    ${feet(A.LEO_VB, A.leo("c2", true, { expr: "smile" }), 820, 800, 230)}
    ${item(A.toy("block2"), 670, 760, 80)}${item(A.toy("block3"), 740, 770, 64)}
    ${item(A.toy("ball"), 160, 760, 90)}${item(A.heart(), 640, 330, 70)}`),
  // A (1): her own calm first
  autorregulate: svg(`${ground("#F6EFE6", [300, 300, 280, "#DCE4D3"])}
    ${feet(A.ALE_STAND_VB, A.aleStand("a1", { expr: "breathe", mug: true }), 600, 800, 300)}
    ${item(A.sparkle(), 820, 260, 70)}${item(A.sparkle(), 380, 380, 46)}`),
  // L: name the feeling
  lee: svg(`${ground("#F6EFE6", [900, 280, 280, "#EBDAC5"])}
    ${feet(A.ALE_SIT_VB, A.aleSit("l1", { expr: "validate" }), 460, 800, 430)}
    ${feet(A.LEO_VB, A.leo("l2", false, { expr: "sad" }), 830, 800, 250)}
    ${item(A.chatIcon(), 650, 300, 110)}`),
  // M: a clear, calm limit
  marca: svg(`${ground("#F6EFE6", [280, 260, 260, "#DCE4D3"])}
    ${feet(A.ALE_STAND_VB, A.aleStand("m1", { expr: "default" }), 470, 800, 280)}
    ${feet(A.LEO_VB, A.leo("m2", false, { expr: "upset" }), 790, 800, 260)}
    ${item(A.toy("car"), 1000, 765, 110)}`),
  // A (2): repair and reconnect
  arregla: svg(`${ground("#F6EFE6", [920, 300, 290, "#EBDAC5"])}
    ${feet(A.ALE_SIT_VB, A.aleSit("r1", { expr: "smile" }), 520, 800, 430)}
    ${feet(A.LEO_VB, A.leo("r2", false, { expr: "smile" }), 870, 800, 250)}
    ${item(A.heart(), 700, 300, 90)}${item(A.heart("#E3B341"), 780, 380, 50)}`),
  // the family at home, for the "about" section
  familia: svg(`${ground("#F6EFE6", [940, 240, 300, "#DCE4D3"])}
    ${feet(A.ALE_STAND_VB, A.aleStand("f1", { expr: "smile" }), 520, 800, 290)}
    ${feet(A.LEO_VB, A.leo("f2", false, { expr: "smile" }), 760, 800, 230)}
    ${feet(A.EMI_VB, A.emi("f3", { expr: "smile" }), 940, 800, 180)}
    ${item(A.toy("duck"), 250, 770, 90)}${item(A.toy("dino"), 1080, 770, 90)}`),
};

mkdirSync(new URL("../img/", import.meta.url), { recursive: true });
for (const [k, s] of Object.entries(scenes)) writeFileSync(new URL(`../img/scene-${k}.svg`, import.meta.url), s);
console.log("scenes:", Object.keys(scenes).join(", "));

// portrait hero: the whole family, for the split hero (1000 x 1200)
{
  const w = 1000, h = 1200;
  const body = `<rect width="${w}" height="${h}" fill="#EBDAC5"/>
    <circle cx="760" cy="300" r="300" fill="#F6EFE6"/><circle cx="160" cy="560" r="200" fill="#DCE4D3"/>
    <ellipse cx="500" cy="1050" rx="460" ry="80" fill="#DCE4D3"/>
    ${feet(A.ALE_STAND_VB, A.aleStand("h1", { expr: "smile" }), 400, 1060, 340)}
    ${feet(A.LEO_VB, A.leo("h2", false, { expr: "smile" }), 660, 1060, 260)}
    ${feet(A.EMI_VB, A.emi("h3", { expr: "smile" }), 860, 1060, 200)}
    ${item(A.heart(), 640, 330, 90)}${item(A.sparkle(), 820, 470, 60)}${item(A.toy("ball"), 150, 1020, 100)}`;
  writeFileSync(new URL(`../img/scene-hero.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`);
}
