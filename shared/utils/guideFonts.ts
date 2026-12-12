// Example Google Fonts for the templates generator's guide-text overlay. Add,
// remove, or swap entries here to change what's offered — each needs a label,
// the CSS font-family name, the matching Google Fonts `family=` query param
// (for the on-screen preview), and a self-hosted .ttf under /public/fonts
// (for PDF export — jsPDF/svg2pdf can only embed a font it can read as a real
// TTF file, which is why we don't just point it at the Google Fonts
// CSS/woff2). Shared between the client page and the server PDF endpoint so
// both always agree on what's available.
export type GuideFont = {
 id: string;
 label: string;
 family: string;
 googleFamilyParam: string;
 ttfFile: string;
 // Real x-height ÷ unitsPerEm, measured from each font's OS/2.sxHeight table
 // (via fontTools) — used to size the guide text off the actual x-height
 // instead of assuming a generic ~0.5 ratio, which left script fonts (whose
 // x-height usually runs closer to 0.3–0.4) sitting well short of the ruled
 // x-height line.
 xHeightRatio: number;
 // Suggested slant-guide angle (degrees from vertical, matching this app's
 // slantAngle) that roughly matches this font's own natural stroke angle —
 // measured visually against a reference grid, not a precise metric like
 // xHeightRatio. Applied when the guide font is picked from the dropdown;
 // the slant slider can still be adjusted afterward.
 defaultSlantAngle: number;
 // Which heading the font is listed under in the guide font dropdown.
 group: GuideFontGroup;
 // Set for a font that is the italic style of its family (e.g. Playfair
 // Display Italic), so the SVG text, canvas measuring, and PDF/PNG embedding
 // all ask for that style rather than the family's upright one.
 style?: "italic";
};

export const GUIDE_FONT_GROUPS = [
 "Pointed Pen",
 "Italic",
 "Blackletter",
 "Uncial",
 "Sans Serif",
] as const;
export type GuideFontGroup = (typeof GUIDE_FONT_GROUPS)[number];

export const GOOGLE_FONTS: GuideFont[] = [
 {
  id: "pinyon-script",
  label: "Pinyon Script",
  family: "Pinyon Script",
  googleFamilyParam: "Pinyon+Script",
  ttfFile: "/fonts/PinyonScript-Regular.ttf",
  xHeightRatio: 0.371,
  defaultSlantAngle: 34,
  group: "Pointed Pen",
 },
 {
  id: "petit-formal-script",
  label: "Petit Formal Script",
  family: "Petit Formal Script",
  googleFamilyParam: "Petit+Formal+Script",
  ttfFile: "/fonts/PetitFormalScript-Regular.ttf",
  xHeightRatio: 0.579,
  defaultSlantAngle: 12,
  group: "Pointed Pen",
 },
 {
  id: "ballet",
  label: "Ballet",
  family: "Ballet",
  googleFamilyParam: "Ballet",
  ttfFile: "/fonts/Ballet-Regular.ttf",
  xHeightRatio: 0.339,
  defaultSlantAngle: 42,
  group: "Pointed Pen",
 },
 {
  id: "monsieur-la-doulaise",
  label: "Monsieur La Doulaise",
  family: "Monsieur La Doulaise",
  googleFamilyParam: "Monsieur+La+Doulaise",
  ttfFile: "/fonts/MonsieurLaDoulaise-Regular.ttf",
  xHeightRatio: 0.164,
  defaultSlantAngle: 45,
  group: "Pointed Pen",
 },
 {
  id: "tangerine",
  label: "Tangerine",
  family: "Tangerine",
  googleFamilyParam: "Tangerine",
  ttfFile: "/fonts/Tangerine-Regular.ttf",
  xHeightRatio: 0.255,
  defaultSlantAngle: 23,
  group: "Italic",
 },
 {
  id: "playfair-display-italic",
  label: "Playfair Display Italic",
  family: "Playfair Display",
  googleFamilyParam: "Playfair+Display:ital@1",
  ttfFile: "/fonts/PlayfairDisplay-Italic.ttf",
  xHeightRatio: 0.514,
  // The font's own post.italicAngle
  defaultSlantAngle: 14,
  group: "Italic",
  style: "italic",
 },
 {
  id: "unifraktur-maguntia",
  label: "UnifrakturMaguntia",
  family: "UnifrakturMaguntia",
  googleFamilyParam: "UnifrakturMaguntia",
  ttfFile: "/fonts/UnifrakturMaguntia-Book.ttf",
  xHeightRatio: 0.535,
  defaultSlantAngle: 0,
  group: "Blackletter",
 },
 {
  id: "unifraktur-cook",
  label: "UnifrakturCook",
  family: "UnifrakturCook",
  googleFamilyParam: "UnifrakturCook:wght@700",
  ttfFile: "/fonts/UnifrakturCook-Bold.ttf",
  // This font's OS/2.sxHeight (0.156) is wrong, so this is the measured
  // height of its lowercase x glyph instead. It only ships in bold.
  xHeightRatio: 0.527,
  defaultSlantAngle: 0,
  group: "Blackletter",
 },
 {
  id: "texturina",
  label: "Texturina",
  family: "Texturina",
  googleFamilyParam: "Texturina",
  ttfFile: "/fonts/Texturina-Regular.ttf",
  xHeightRatio: 0.5,
  defaultSlantAngle: 0,
  group: "Blackletter",
 },
 {
  id: "grenze-gotisch",
  label: "Grenze Gotisch",
  family: "Grenze Gotisch",
  googleFamilyParam: "Grenze+Gotisch",
  ttfFile: "/fonts/GrenzeGotisch-Regular.ttf",
  xHeightRatio: 0.448,
  defaultSlantAngle: 0,
  group: "Blackletter",
 },
 {
  id: "pirata-one",
  label: "Pirata One",
  family: "Pirata One",
  googleFamilyParam: "Pirata+One",
  ttfFile: "/fonts/PirataOne-Regular.ttf",
  xHeightRatio: 0.594,
  defaultSlantAngle: 0,
  group: "Blackletter",
 },
 {
  id: "uncial-antiqua",
  label: "Uncial Antiqua",
  family: "Uncial Antiqua",
  googleFamilyParam: "Uncial+Antiqua",
  ttfFile: "/fonts/UncialAntiqua-Regular.ttf",
  xHeightRatio: 0.527,
  defaultSlantAngle: 0,
  group: "Uncial",
 },
 {
  id: "tenor-sans",
  label: "Tenor Sans",
  family: "Tenor Sans",
  googleFamilyParam: "Tenor+Sans",
  ttfFile: "/fonts/TenorSans-Regular.ttf",
  xHeightRatio: 0.5,
  defaultSlantAngle: 0,
  group: "Sans Serif",
 },
 {
  id: "jost",
  label: "Jost",
  family: "Jost",
  googleFamilyParam: "Jost",
  // Static 400 instance of Google Fonts' variable Jost[wght].ttf, since
  // jsPDF can't embed a variable font.
  ttfFile: "/fonts/Jost-Regular.ttf",
  xHeightRatio: 0.46,
  defaultSlantAngle: 0,
  group: "Sans Serif",
 },
];

/** Fonts offered in the dropdown, in display order, keyed by group. */
export const GUIDE_FONT_OPTIONS = GUIDE_FONT_GROUPS.map((group) => ({
 group,
 fonts: GOOGLE_FONTS.filter((f) => f.group === group),
}));

/** The font a new design starts with. */
export const DEFAULT_GUIDE_FONT = GUIDE_FONT_OPTIONS[0]!.fonts[0]!;

// Matches a saved guide-text SVG element's `font-family` attribute (e.g.
// `"'Monsieur La Doulaise', cursive"`) back to its GuideFont entry, the same
// way the server (renderTemplateFile.ts) detects which font a saved design
// uses when it wasn't generated with one live in memory.
export function matchGuideFontFromFamilyAttr(
 fontFamilyAttr: string | null | undefined,
): GuideFont | undefined {
 const name = fontFamilyAttr
  ?.split(",")[0]
  ?.trim()
  .replace(/^['"]|['"]$/g, "");
 return name ? GOOGLE_FONTS.find((f) => f.family === name) : undefined;
}

// jsPDF/svg2pdf only render a font it has embedded via addFont — the CSS
// @font-face used for the on-screen preview doesn't carry over. Fetch the
// self-hosted .ttf and register it under the exact CSS family name so
// svg2pdf's font lookup matches it. `pdf` is a jsPDF instance (typed `any`
// here since jsPDF ships no usable public type for it).
export async function registerGuideFont(
 pdf: any,
 font: GuideFont,
): Promise<void> {
 const res = await fetch(font.ttfFile);
 const bytes = new Uint8Array(await res.arrayBuffer());
 let binary = "";
 const chunkSize = 0x8000;
 for (let i = 0; i < bytes.length; i += chunkSize) {
  binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
 }
 const vfsName = font.ttfFile.split("/").pop()!;
 pdf.addFileToVFS(vfsName, btoa(binary));
 pdf.addFont(vfsName, font.family, font.style ?? "normal");
}

// svg2pdf positions text (e.g. resolving `text-anchor="middle"`) using the
// *browser's* live glyph metrics for the SVG's font-family, not the font
// registered into the PDF above — those are separate concerns. templates.vue
// gets this for free by always preloading every guide font's stylesheet for
// the live preview, but a page that only ever renders a saved SVG (e.g. the
// order-summary download button) has no @font-face for it at all, so the
// browser measures against a fallback font with different glyph widths and
// any centered/right-aligned guide text comes out visibly off. This injects
// the font's stylesheet (idempotently) and waits for it to actually be
// usable before any font-metric-dependent code runs.
export async function ensureGuideFontLoaded(font: GuideFont): Promise<void> {
 if (typeof document === "undefined" || !("fonts" in document)) return;
 const linkId = `guide-font-link-${font.id}`;
 let link = document.getElementById(linkId) as HTMLLinkElement | null;
 if (!link) {
  link = document.createElement("link");
  link.id = linkId;
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${font.googleFamilyParam}&display=swap`;
  document.head.appendChild(link);
 }
 // The browser has no @font-face for this family until the stylesheet
 // itself has finished loading — calling document.fonts.load() any earlier
 // is a silent no-op (no matching rule to load yet), not an error, so this
 // step is easy to skip by accident and have nothing downstream catch it.
 await new Promise<void>((resolve) => {
  if ((link as any).sheet) return resolve(); // already loaded (link reused)
  link!.addEventListener("load", () => resolve(), { once: true });
  link!.addEventListener("error", () => resolve(), { once: true });
 });
 await document.fonts.load(`${font.style ?? "normal"} 16px "${font.family}"`);
 await document.fonts.ready;
}
