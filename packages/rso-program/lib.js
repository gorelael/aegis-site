// Shared builder for the Aegis RSO Program Package Word templates.
// Text markup: **bold**, [[fill-in]] (yellow highlight, for the facility to complete).
const fs = require("fs");
const d = require("docx");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  AlignmentType, Header, Footer, PageNumber, LevelFormat, BorderStyle, PageOrientation, TabStopType } = d;

const NAVY = "0B2A4A", GOLD = "E5AC00", GREY = "5C6B7A", LINE = "C9D5E2";

function runs(text, base = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g;
  let i = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > i) out.push(new TextRun({ text: text.slice(i, m.index), ...base }));
    const t = m[0];
    if (t.startsWith("**")) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...base }));
    else out.push(new TextRun({ text: "[" + t.slice(2, -2) + "]", highlight: "yellow", ...base }));
    i = m.index + t.length;
  }
  if (i < text.length) out.push(new TextRun({ text: text.slice(i), ...base }));
  return out;
}

const P = (t, o = {}) => new Paragraph({ children: runs(t, o.run || {}), spacing: { after: 120 }, ...o.para });
const H1 = (t) => new Paragraph({ heading: d.HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const H2 = (t) => new Paragraph({ heading: d.HeadingLevel.HEADING_2, children: [new TextRun(t)] });
const H3 = (t) => new Paragraph({ heading: d.HeadingLevel.HEADING_3, children: [new TextRun(t)] });
const UL = (items) => items.map((t) => new Paragraph({ numbering: { reference: "bul", level: 0 }, children: runs(t), spacing: { after: 60 } }));
let olN = 0;
const OL = (items) => { const ref = "num" + (olN++ % 150); return items.map((t) => new Paragraph({ numbering: { reference: ref, level: 0 }, children: runs(t), spacing: { after: 60 } })); };
const Ref = (t) => new Paragraph({ children: runs(t, { size: 18, color: GREY, italics: true }), spacing: { after: 160 } });

function cell(t, w, o = {}) {
  return new TableCell({
    width: { size: w, type: WidthType.DXA },
    shading: o.fill ? { type: ShadingType.CLEAR, color: "auto", fill: o.fill } : undefined,
    margins: { top: 60, bottom: 60, left: 90, right: 90 },
    children: String(t).split("\n").map((line) => new Paragraph({ children: runs(line, o.run || {}), spacing: { after: 0 } })),
  });
}
// table(widths, header[], rows[][], {blank: n} adds empty rows for logs)
function table(widths, head, rows = [], o = {}) {
  const total = widths.reduce((a, b) => a + b, 0);
  const trs = [];
  if (head) trs.push(new TableRow({ tableHeader: true, children: head.map((h, i) => cell(h, widths[i], { fill: NAVY, run: { bold: true, color: "FFFFFF", size: o.size || 18 } })) }));
  rows.forEach((r, k) => trs.push(new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, widths[i], { run: { size: o.size || 18 }, fill: o.zebra && k % 2 ? "F3F6F9" : undefined })) })));
  for (let k = 0; k < (o.blank || 0); k++) trs.push(new TableRow({ height: { value: o.rowH || 400, rule: d.HeightRule.ATLEAST }, children: widths.map((w) => cell("", w)) }));
  const b = { style: BorderStyle.SINGLE, size: 4, color: LINE };
  return new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: widths, borders: { top: b, bottom: b, left: b, right: b, insideHorizontal: b, insideVertical: b }, rows: trs });
}
// A shaded "how to use" box
function note(lines) {
  return new Table({ width: { size: 9360, type: WidthType.DXA }, columnWidths: [9360],
    borders: { top: { style: BorderStyle.SINGLE, size: 12, color: GOLD }, bottom: { style: BorderStyle.SINGLE, size: 4, color: GOLD }, left: { style: BorderStyle.SINGLE, size: 4, color: GOLD }, right: { style: BorderStyle.SINGLE, size: 4, color: GOLD }, insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE } },
    rows: [new TableRow({ children: [new TableCell({ width: { size: 9360, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, color: "auto", fill: "FFF8E1" }, margins: { top: 120, bottom: 120, left: 160, right: 160 },
      children: lines.map((t, i) => new Paragraph({ children: runs(t, { size: 19 }), spacing: { after: i === lines.length - 1 ? 0 : 80 } })) })] })] });
}
const brk = () => new Paragraph({ children: [new d.PageBreak()] });
const sp = () => new Paragraph({ children: [], spacing: { after: 60 } });
const sig = (labels) => table([3600, 3600, 2160], ["Name and title", "Signature", "Date"], labels.map((l) => [l, "", ""]), { rowH: 560 });

function build(file, title, docNo, children, o = {}) {
  const land = !!o.landscape;
  const numbering = { config: [{ reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] }] };
  for (let i = 0; i < 150; i++) numbering.config.push({ reference: "num" + i, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] });
  const doc = new Document({
    creator: "Aegis Health Physics", title,
    styles: {
      default: { document: { run: { font: "Arial", size: 21, color: "263746" } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: "Arial", size: 34, bold: true, color: NAVY }, paragraph: { spacing: { before: 120, after: 160 }, keepNext: true, outlineLevel: 0 } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: "Arial", size: 26, bold: true, color: NAVY }, paragraph: { spacing: { before: 280, after: 100 }, keepNext: true, outlineLevel: 1, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: GOLD, space: 2 } } } },
        { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: "Arial", size: 22, bold: true, color: NAVY }, paragraph: { spacing: { before: 200, after: 80 }, keepNext: true, outlineLevel: 2 } },
      ],
    },
    numbering,
    sections: [{
      properties: { page: { size: land ? { width: 12240, height: 15840, orientation: PageOrientation.LANDSCAPE } : { width: 12240, height: 15840 }, margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } } },
      headers: { default: new Header({ children: [new Paragraph({ tabStops: [{ type: TabStopType.RIGHT, position: land ? 12960 : 10080 }], children: [new TextRun({ text: "[Facility name]", highlight: "yellow", size: 16, color: GREY }), new TextRun({ text: "\t" + title + " · " + docNo, size: 16, color: GREY })] })] }) },
      footers: { default: new Footer({ children: [new Paragraph({ tabStops: [{ type: TabStopType.RIGHT, position: land ? 12960 : 10080 }], children: [new TextRun({ text: "Aegis Health Physics RSO Program Package · Template: adapt to your license and current regulations", size: 15, color: GREY }), new TextRun({ children: ["\tPage ", PageNumber.CURRENT, " of ", PageNumber.TOTAL_PAGES], size: 15, color: GREY })] })] }) },
      children: children.flat(Infinity),
    }],
  });
  return Packer.toBuffer(doc).then((b) => fs.writeFileSync(file, b));
}

const COMMON_NOTE = [
  "**How to use this template.** Replace every [[highlighted field]] with your facility's information, delete what does not apply, and keep the final, signed version with your license records.",
  "Citations are to U.S. NRC regulations (10 CFR). In an Agreement State, use your state's equivalent rule numbers; the requirements are compatible but numbering and some details differ. Your license conditions and the commitments in your license application control where they are more specific.",
  "This template supports, and does not replace, the judgment of your Radiation Safety Officer. Check it against the current regulations before you adopt it.",
];

module.exports = { brk, d, P, H1, H2, H3, UL, OL, Ref, table, note, sp, sig, build, COMMON_NOTE, NAVY, GOLD };
