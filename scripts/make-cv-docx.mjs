/* ============================================================
   make-cv-docx.mjs — build a 2-page Word CV that mirrors the
   dark "Signal CV" web style (see src/index.css tokens).

   Zero npm dependencies: emits WordprocessingML (OOXML) and
   packs the .docx (a ZIP) with a small store-only zip writer.
   Content is imported live from src/data/resume.ts, so the
   document stays in sync with the site.

   Run:  node scripts/make-cv-docx.mjs  (or: npm run cv:docx)
   Out:  cv-andrii-dmytriiev.docx  (repo root)

   NOTE: the phone + website in resume.ts are FAKE placeholders
   and are intentionally omitted from the document.
   ============================================================ */

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import {
  profile,
  focusAreas,
  experience,
  skillGroups,
  projects,
  education,
  certifications,
  languages,
  terminalLines,
} from "../src/data/resume.ts";

/* ---------- design tokens (mirrors src/index.css @theme) ----------
   Default: the dark on-screen "Signal CV" style.
   --light: paper style, following the site's own print stylesheet
   (ink #16202a, rules #d4dde3), with the neon accents darkened for
   readability on white. */

const THEME = process.argv.includes("--light") ? "light" : "dark";

const C =
  THEME === "light"
    ? {
        abyss: "FFFFFF", // page background = paper white
        ink: "FFFFFF",
        panel: "F8FBFD",
        raised: "EDF4F9",
        edge: "D4DDE3",
        fog: "16202A",
        mist: "33586E",
        dim: "6A8090",
        signal: "0E7C99",
        pulse: "189A52",
        amp: "B26A0F",
        wave: "8A4FC0",
        alarm: "D64550",
        pillBg: "FFF4E2",
        pillEdge: "E8CB9A",
      }
    : {
        abyss: "04070C",
        ink: "0A121B",
        panel: "0D1723",
        raised: "122031",
        edge: "1C3242",
        fog: "E9F4F6",
        mist: "CEECFF",
        dim: "61798A",
        signal: "38E1FF",
        pulse: "55F28E",
        amp: "FFB454",
        wave: "C98BFF",
        alarm: "FF6B7A",
        pillBg: "1D1813", // ~10% amp over abyss
        pillEdge: "503B25", // ~30% amp over abyss
      };

/* Web fonts are not installed on this PC → closest built-ins:
   Space Grotesk -> Bahnschrift, Manrope -> Segoe UI, IBM Plex Mono -> Consolas */
const F = { display: "Bahnschrift", body: "Segoe UI", mono: "Consolas" };

/* A4, margins 12mm / 14mm — same as the page's @page rule */
const PG = { w: 11906, h: 16838, tb: 680, lr: 794 };
const CONTENT_W = PG.w - 2 * PG.lr; // 10318 twips

/* era accents: resume.ts eraMeta colors */
const ERA = { ai: C.pulse, software: C.signal, telecom: C.amp };
const ACCENT = { pulse: C.pulse, signal: C.signal, amp: C.amp, wave: C.wave };
const FOCUS_COLOR = { brain: C.pulse, server: C.signal, zap: C.amp, radio: C.wave };

/* ---------- curated condensations (fit two pages) ---------- */

const SUMMARIES = {
  "Orange France":
    "Development and enhancement of software automation modules for mobile network management within the Nokia CSON EdenNet platform — alongside enterprise-hosted open-source LLMs and AI-assisted development to lift code quality and testing efficiency.",
  RESONANCE:
    "Developed Python automation tools and spatial data workflows to audit FTTH network engineering studies within Public Initiative Networks (RIP).",
  TDF:
    "Managed radio network deployment projects (FH links and LTE sites, client Free Mobile) from kick-off to acceptance — scripting the repetitive project-management chores in Python and VBA from day one.",
  "Sade Telecom (CDI)":
    "Headed the post-deployment department for Orange's FTTH network — technical acceptance, snag management and QoS follow-up, automating the monitoring of studies with Python and VBA.",
};

/* indices into each role's highlights in resume.ts */
const KEEP_HIGHLIGHTS = {
  "Orange France": [0, 3, 4, 6, 8],
  RESONANCE: [0, 1, 2],
  TDF: [0, 1, 2],
  "Sade Telecom (CDI)": [0, 1, 2],
};

const PROJECT_DESC = {
  rag: "All-purpose Retrieval-Augmented Generation toolkit: multi-format ingestion (text, Markdown, PDF, code, JSON) with per-file-type chunking and incremental vector indexing; hybrid retrieval (vector + BM25 with RRF fusion), listwise LLM reranking and contextual retrieval deliver citation-backed answers — every LLM path on local Ollama or any OpenAI-compatible gateway.",
  py2rust:
    "Educational multi-agent system that translates Python programs into compilable, output-identical Rust: a Writer Agent plans and codes, a Reviewer & Tester Agent compiles, diffs stdout against the Python oracle and adds an LLM code review — with a custom orchestration engine owning the feedback loop, built without agent frameworks on purpose.",
};

const INTERESTS_LINE =
  "📚 Books — classic & philosophical literature · 🧘 Worldview — secular Buddhism · 🏃 Sport — running, walking, mountain hiking · 🌍 Travel — new cultures, new ideas · 🪗 Music — I play the bayan (Russian button accordion)";

/* ---------- tiny XML builders ---------- */

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const txt = (s) =>
  `<w:t${/^\s|\s$/.test(s) ? ' xml:space="preserve"' : ""}>${esc(s)}</w:t>`;

/* run: property order follows CT_RPr */
function rpr(o = {}) {
  let x = "";
  if (o.style) x += `<w:rStyle w:val="${o.style}"/>`;
  const f = o.font || F.body;
  x += `<w:rFonts w:ascii="${f}" w:hAnsi="${f}"/>`;
  if (o.bold) x += "<w:b/>";
  if (o.italic) x += "<w:i/>";
  if (o.color) x += `<w:color w:val="${o.color}"/>`;
  if (o.ls) x += `<w:spacing w:val="${o.ls}"/>`;
  if (o.sz) x += `<w:sz w:val="${o.sz}"/><w:szCs w:val="${o.sz}"/>`;
  if (o.noUnderline) x += '<w:u w:val="none"/>';
  if (o.chipBorder) x += `<w:bdr w:val="single" w:sz="4" w:space="2" w:color="${o.chipBorder}"/>`;
  if (o.shade) x += `<w:shd w:val="clear" w:color="auto" w:fill="${o.shade}"/>`;
  return `<w:rPr>${x}</w:rPr>`;
}

const R = (t, o = {}) => `<w:r>${rpr(o)}${txt(t)}` + "</w:r>";
const TABR = (o = {}) => `<w:r>${rpr(o)}<w:tab/></w:r>`;

/* pictographs beyond the built-in fonts need Segoe UI Emoji, or Word renders tofu */
const isPicto = (s) => s.codePointAt(0) > 0x2b00 || s.codePointAt(0) === 0x2705;
const EMO_RE = /(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)/gu;
const emoRuns = (text, o = {}) =>
  text
    .split(EMO_RE)
    .filter(Boolean)
    .map((seg) => R(seg, isPicto(seg) ? { ...o, font: "Segoe UI Emoji" } : o));

/* paragraph: pPr child order follows CT_PPr */
function P(runs, o = {}) {
  let p = "";
  if (o.keepNext) p += "<w:keepNext/>";
  if (o.pageBreakBefore) p += "<w:pageBreakBefore/>";
  if (o.ruleUnder)
    p +=
      `<w:pBdr><w:bottom w:val="single" w:sz="4" w:space="4" w:color="${C.edge}"/></w:pBdr>`;
  if (o.tabs)
    p += `<w:tabs>${o.tabs.map((t) => `<w:tab w:val="${t.val}" w:pos="${t.pos}"/>`).join("")}</w:tabs>`;
  const line = o.line ?? 240,
    rule = o.lineRule ?? "auto";
  p += `<w:spacing w:before="${o.before ?? 0}" w:after="${o.after ?? 0}" w:line="${line}" w:lineRule="${rule}"/>`;
  if (o.indent)
    p += `<w:ind w:left="${o.indent.left}"${o.indent.hanging ? ` w:hanging="${o.indent.hanging}"` : ""}/>`;
  if (o.align) p += `<w:jc w:val="${o.align}"/>`;
  return `<w:p><w:pPr>${p}</w:pPr>${runs.join("")}</w:p>`;
}

const SPACER = (h = 60) =>
  `<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="${h}" w:lineRule="exact"/></w:pPr></w:p>`;

/* panel = one-cell table, .panel-style: shading + edge border + era accent on the left */
function PANEL(paras, accent) {
  const b = (side, sz, color) =>
    `<w:${side} w:val="single" w:sz="${sz}" w:space="0" w:color="${color}"/>`;
  return (
    `<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblBorders>` +
    b("top", 4, C.edge) +
    `<w:left w:val="single" w:sz="20" w:space="0" w:color="${accent}"/>` +
    b("bottom", 4, C.edge) +
    b("right", 4, C.edge) +
    `</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar>` +
    `<w:top w:w="50" w:type="dxa"/><w:left w:w="130" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:right w:w="110" w:type="dxa"/>` +
    `</w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="${CONTENT_W}"/></w:tblGrid>` +
    `<w:tr><w:tc><w:tcPr><w:tcW w:w="5000" w:type="pct"/>` +
    `<w:shd w:val="clear" w:color="auto" w:fill="${C.panel}"/></w:tcPr>` +
    paras.join("") +
    `</w:tc></w:tr></w:tbl>`
  );
}

/* gradient accent text (mirrors .grad-text: signal → pulse → amp) */
const GRAD = (s, o = {}) => {
  const cut = [Math.ceil(s.length / 3), Math.ceil((2 * s.length) / 3)];
  const parts = [s.slice(0, cut[0]), s.slice(cut[0], cut[1]), s.slice(cut[1])];
  return parts.map((p, i) => R(p, { ...o, color: [C.signal, C.pulse, C.amp][i] }));
};

/* [ NN / EYEBROW ] mono tag */
const SECTAG = (num, eyebrow) => [
  R("[", { font: F.mono, color: C.signal, sz: 15 }),
  R(` ${num} / ${eyebrow.toUpperCase()} `, { font: F.mono, color: C.dim, sz: 15, ls: 30 }),
  R("]", { font: F.mono, color: C.signal, sz: 15 }),
];

const TITLE = (pre, accent) => [
  R(pre, { font: F.display, bold: true, sz: 26, color: C.fog }),
  ...GRAD(accent, { font: F.display, bold: true, sz: 26 }),
];

const LEDE = (t) => [R(t, { sz: 16, color: C.mist, italic: true })];

/* bullet "› text" with hanging indent */
const BULLET = (t, accent) =>
  P(
    [
      R("› ", { color: accent, sz: 16 }),
      R(t, { sz: 16, color: C.fog }),
    ],
    { indent: { left: 200, hanging: 200 }, after: 10, line: 236 }
  );

/* "LABEL: a · b · c" mono stack line */
function stackLine(stack, accent) {
  const runs = [];
  for (const [k, v] of Object.entries(stack)) {
    if (runs.length) runs.push(R("   │   ", { font: F.mono, color: C.dim, sz: 14 }));
    runs.push(R(`${k}: `, { font: F.mono, color: accent, sz: 14, bold: true }));
    runs.push(R(v.join(" · "), { font: F.mono, color: C.mist, sz: 14 }));
  }
  return P(runs, { before: 30, line: 236 });
}

/* ---------- hyperlinks ---------- */

let relSeq = 99;
const rels = [];
function hyperlink(url, label, o = {}) {
  const id = `rId${++relSeq}`;
  rels.push(
    `<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${esc(url)}" TargetMode="External"/>`
  );
  return (
    `<w:hyperlink r:id="${id}">` +
    `<w:r>${rpr({ style: "Hyperlink", ...o, noUnderline: false })}${txt(label)}</w:r>` +
    "</w:hyperlink>"
  );
}
const LINK = (url, label, o = {}) => hyperlink(url, label, { font: F.mono, color: C.signal, sz: o.sz ?? 15, ...o });

/* ---------- document body ---------- */

const body = [];

/* — letterhead (hero) — */
body.push(
  P(
    [
      R("● ", { font: F.mono, color: C.amp, sz: 15 }),
      R(" ON MISSION AT ORANGE · TOULOUSE, FRANCE ", {
        font: F.mono,
        color: C.amp,
        sz: 15,
        ls: 24,
        shade: C.pillBg,
        chipBorder: C.pillEdge,
      }),
    ],
    { after: 60 }
  ),
  P(
    [
      R("// ", { font: F.mono, color: C.dim, sz: 16 }),
      R("AI ENGINEER — APPLIED AI × SOFTWARE ENGINEERING", {
        font: F.mono,
        color: C.dim,
        sz: 16,
        ls: 22,
      }),
    ],
    { after: 20 }
  ),
  P([R(profile.firstName.toUpperCase(), { font: F.display, bold: true, sz: 50, color: C.fog })], {
    line: 210,
  }),
  P(GRAD(profile.lastName.toUpperCase(), { font: F.display, bold: true, sz: 50 }), { line: 210, after: 40 }),
  P(
    [
      R("$ ", { font: F.mono, color: C.pulse, sz: 16 }),
      ...emoRuns(profile.tagline, { font: F.mono, color: C.dim, sz: 16 }),
    ],
    { after: 40 }
  ),
  P(
    [
      ...emoRuns("📍 ", { font: F.mono, color: C.dim, sz: 15 }),
      R(profile.location, { font: F.mono, color: C.mist, sz: 15 }),
      R(" │ ✉ ", { font: F.mono, color: C.dim, sz: 15 }),
      LINK(`mailto:${profile.email}`, profile.email),
      R(" │ ", { font: F.mono, color: C.dim, sz: 15 }),
      LINK(profile.github, "GitHub @Shtoltz-A"),
      R(" │ ", { font: F.mono, color: C.dim, sz: 15 }),
      LINK(profile.linkedin, "in/andrii-dmytriiev"),
    ],
    { after: 80, ruleUnder: true }
  ),
  SPACER()
);

/* — 01 / PROFILE — */
body.push(
  P(SECTAG("01", "Profile"), { keepNext: true, after: 20 }),
  P(TITLE("From Physical Networks to ", "Intelligent Systems."), { keepNext: true, after: 40 }),
  P([R(profile.summary, { sz: 16, color: C.mist })], { after: 40, line: 252 }),
  ...focusAreas.map((f) =>
    P(
      [
        R("◆ ", { color: FOCUS_COLOR[f.icon], sz: 15 }),
        R(`${f.title} `, { bold: true, sz: 16, color: C.fog }),
        R(`— ${f.text}`, { sz: 16, color: C.mist }),
      ],
      { indent: { left: 60 }, after: 12, line: 236 }
    )
  ),
  SPACER()
);

/* — 02 / CAREER — */
body.push(
  P(SECTAG("02", "Career"), { keepNext: true, after: 20 }),
  P(TITLE("From field audits to ", "LLM pipelines."), { keepNext: true, after: 20 }),
  P(LEDE("Four roles, two industries, one habit: automate the tedious and keep the deployments boring."), {
    keepNext: true,
    after: 50,
  })
);

for (const role of experience) {
  const accent = ERA[role.eras[0]];
  const bullets = (KEEP_HIGHLIGHTS[role.company] ?? [0, 1, 2]).map((i) => role.highlights[i]).filter(Boolean);
  body.push(
    PANEL(
      [
        P(
          [
            R(role.company, { font: F.display, bold: true, sz: 20, color: C.fog }),
            TABR({ font: F.mono, sz: 14 }),
            R(`${role.location}  ·  `, { font: F.mono, sz: 14, color: C.dim }),
            R(role.period, { font: F.mono, sz: 15, color: accent }),
          ],
          { keepNext: true, tabs: [{ val: "right", pos: CONTENT_W - 310 }], after: 12 }
        ),
        P([R(role.role, { font: F.mono, sz: 14, color: C.mist })], { keepNext: true, after: 18 }),
        P([R(SUMMARIES[role.company] ?? role.summary.split("\n")[0], { sz: 15, color: C.mist })], {
          keepNext: true,
          after: 20,
          line: 240,
        }),
        ...bullets.map((b) => BULLET(b, accent)),
        stackLine(role.stack, accent),
      ],
      accent
    ),
    SPACER()
  );
}

/* — 03 / SKILLS (page 2) — */
body.push(
  P(SECTAG("03", "Skills"), { keepNext: true, pageBreakBefore: true, after: 20 }),
  P(TITLE("Professional ", "skills."), { keepNext: true, after: 20 }),
  P(
    LEDE(
      "AI engineering built on a solid software foundation, backed by deep telecom domain expertise and technical project management."
    ),
    { keepNext: true, after: 46 }
  ),
  ...skillGroups.map((g) =>
    P(
      [
        R(`${g.label}  `, { bold: true, sz: 16, color: C.fog }),
        R(g.skills.join("  ·  "), { font: F.mono, sz: 13, color: C.mist }),
      ],
      { after: 24, line: 240 }
    )
  ),
  SPACER()
);

/* — 04 / PROJECTS — */
body.push(
  P(SECTAG("04", "Projects"), { keepNext: true, after: 20 }),
  P(TITLE("Open-source tools ", "& experiments."), { keepNext: true, after: 20 }),
  P(
    LEDE("A growing collection of open-source AI apps, multi-agent workflows, and developer tools built from scratch."),
    { keepNext: true, after: 46 }
  )
);

for (const p of projects) {
  const accent = ACCENT[p.accent];
  const repo = p.repo.replace(/^https?:\/\//, "");
  body.push(
    PANEL(
      [
        P(
          [
            R(p.name, { font: F.display, bold: true, sz: 20, color: C.fog }),
            TABR({ font: F.mono, sz: 14 }),
            R(p.year, { font: F.mono, sz: 14, color: C.dim }),
          ],
          { keepNext: true, tabs: [{ val: "right", pos: CONTENT_W - 310 }], after: 10 }
        ),
        P([R(p.tagline, { font: F.mono, sz: 15, color: accent })], { keepNext: true, after: 16 }),
        P([R(PROJECT_DESC[p.id] ?? p.description.split("\n")[0], { sz: 15, color: C.mist })], {
          keepNext: true,
          after: 18,
          line: 240,
        }),
        P(
          [
            R(p.stack.slice(0, 10).join(" · "), { font: F.mono, sz: 13, color: C.mist }),
            R("   │   ", { font: F.mono, color: C.dim, sz: 13 }),
            LINK(p.repo, repo, { sz: 13 }),
          ],
          { line: 240 }
        ),
      ],
      accent
    ),
    SPACER()
  );
}

/* — 05 / FOUNDATIONS — */
body.push(
  P(SECTAG("05", "Foundations"), { keepNext: true, after: 20 }),
  P(TITLE("Credentials & ", "foundations."), { keepNext: true, after: 20 }),
  P(LEDE("An electrical-engineering base, five languages, and what fills the rest of the week."), {
    keepNext: true,
    after: 46,
  })
);

for (const e of education) {
  body.push(
    P(
      [
        R(e.school, { bold: true, sz: 17, color: C.fog }),
        TABR({ font: F.mono, sz: 14 }),
        R(e.period, { font: F.mono, sz: 14, color: C.signal }),
      ],
      { tabs: [{ val: "right", pos: CONTENT_W - 310 }], after: 6, keepNext: true }
    ),
    P([R(e.degree, { sz: 15, color: C.mist })], { after: 20, line: 240 })
  );
}

const SUBTAG = (t) =>
  P([R("[ ", { font: F.mono, color: C.signal, sz: 14 }), R(t.toUpperCase(), { font: F.mono, color: C.dim, sz: 14, ls: 30 }), R(" ]", { font: F.mono, color: C.signal, sz: 14 })], {
    keepNext: true,
    before: 30,
    after: 14,
  });

body.push(SUBTAG("Certifications"));
for (const c of certifications) {
  body.push(
    P(
      [
        R(`› `, { color: C.pulse, sz: 15 }),
        R(`${c.name} `, { sz: 15, color: C.fog }),
        R(`— ${c.issuer} · ${c.year}`, { font: F.mono, sz: 13, color: C.dim }),
      ],
      { indent: { left: 220, hanging: 220 }, after: 10, line: 240 }
    )
  );
}

body.push(SUBTAG("Languages"));
body.push(
  P(
    languages.flatMap((l, i) => [
      ...(i ? [R("   ", { font: F.mono, sz: 15, color: C.dim })] : []),
      R(`${l.name} `, { sz: 15, color: C.fog }),
      R("●".repeat(l.dots) + "○".repeat(5 - l.dots), { font: F.mono, color: C.pulse, sz: 12 }),
      R(` ${l.level}`, { font: F.mono, sz: 13, color: C.dim }),
    ]),
    { after: 22, line: 240 }
  )
);

body.push(SUBTAG("Interests"));
body.push(P(emoRuns(INTERESTS_LINE, { sz: 15, color: C.mist }), { line: 240, after: 30 }));

/* — terminal transcript (the About-section easter egg, closes page 2) — */
body.push(SPACER());
body.push(
  PANEL(
    [
      P(
        [
          R("● ", { font: F.mono, color: C.alarm, sz: 13 }),
          R("● ", { font: F.mono, color: C.amp, sz: 13 }),
          R("●", { font: F.mono, color: C.pulse, sz: 13 }),
          TABR({}),
          R("andrii@prod: ~/cv", { font: F.mono, color: C.dim, sz: 13 }),
        ],
        { tabs: [{ val: "right", pos: CONTENT_W - 310 }], keepNext: true, after: 26 }
      ),
      ...terminalLines.flatMap((l) =>
        l.kind === "cmd"
          ? [
              P(
                [
                  R("» ", { font: F.mono, color: C.pulse, sz: 15 }),
                  R("~ ", { font: F.mono, color: C.signal, sz: 15 }),
                  R(l.text, { font: F.mono, color: C.fog, sz: 15 }),
                ],
                { keepNext: true, after: 4, line: 236 }
              ),
            ]
          : [P([R(l.text.replace(/→/g, "»"), { font: F.mono, color: C.dim, sz: 13 })], { indent: { left: 240 }, after: 20, line: 236 })]
      ),
    ],
    C.edge
  )
);

/* ---------- package parts ---------- */

const sectPr =
  `<w:sectPr><w:footerReference w:type="default" r:id="rId3"/>` +
  `<w:pgSz w:w="${PG.w}" w:h="${PG.h}"/>` +
  `<w:pgMar w:top="${PG.tb}" w:right="${PG.lr}" w:bottom="${PG.tb}" w:left="${PG.lr}" w:header="400" w:footer="300" w:gutter="0"/>` +
  `<w:cols w:space="0"/></w:sectPr>`;

const XML_HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';

const W_NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';

const documentXml =
  `${XML_HEAD}<w:document ${W_NS}><w:background w:color="${C.abyss}"/><w:body>` +
  body.join("") +
  sectPr +
  "</w:body></w:document>";

const footerXml =
  `${XML_HEAD}<w:ftr ${W_NS}><w:p><w:pPr>` +
  `<w:tabs><w:tab w:val="right" w:pos="${CONTENT_W}"/></w:tabs>` +
  `<w:spacing w:before="0" w:after="0"/></w:pPr>` +
  R("ANDRII DMYTRIIEV", { font: F.mono, color: C.dim, sz: 13, ls: 24 }) +
  R(" · applied ai engineer", { font: F.mono, color: C.dim, sz: 13 }) +
  TABR({ font: F.mono, sz: 13 }) +
  R("PAGE ", { font: F.mono, color: C.dim, sz: 13 }) +
  `<w:fldSimple w:instr=" PAGE  \\* MERGEFORMAT "><w:r><w:rPr><w:rFonts w:ascii="${F.mono}" w:hAnsi="${F.mono}"/><w:color w:val="${C.signal}"/><w:sz w:val="13"/><w:szCs w:val="13"/></w:rPr><w:t>1</w:t></w:r></w:fldSimple>` +
  R(" / 2", { font: F.mono, color: C.dim, sz: 13 }) +
  "</w:p></w:ftr>";

const stylesXml =
  `${XML_HEAD}<w:styles ${W_NS}>` +
  `<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${F.body}" w:hAnsi="${F.body}"/><w:sz w:val="17"/><w:szCs w:val="17"/><w:color w:val="${C.fog}"/><w:lang w:val="en-US" w:eastAsia="fr-FR" w:bidi="ar-SA"/></w:rPr></w:rPrDefault>` +
  `<w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>` +
  `<w:style w:type="character" w:default="1" w:styleId="DefaultParagraphFont"><w:name w:val="Default Paragraph Font"/></w:style>` +
  `<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>` +
  `<w:style w:type="character" w:styleId="Hyperlink"><w:name w:val="Hyperlink"/><w:basedOn w:val="DefaultParagraphFont"/><w:rPr><w:color w:val="${C.signal}"/></w:rPr></w:style>` +
  "</w:styles>";

const settingsXml =
  `${XML_HEAD}<w:settings ${W_NS}>` +
  "<w:displayBackgroundShape/>" +
  `<w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat>` +
  "</w:settings>";

const documentRels =
  `${XML_HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
  `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
  `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>` +
  `<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>` +
  rels.join("") +
  "</Relationships>";

const rootRels =
  `${XML_HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
  `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>` +
  "</Relationships>";

const contentTypes =
  `${XML_HEAD}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
  `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
  `<Default Extension="xml" ContentType="application/xml"/>` +
  `<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>` +
  `<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>` +
  `<Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>` +
  `<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>` +
  "</Types>";

/* ---------- store-only ZIP writer ---------- */

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

function zipStore(entries) {
  const DOS_TIME = (12 << 11) | (0 << 5) | 0;
  const DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, "utf8");
    const crc = crc32(data);
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(0x0800, 6); // UTF-8 names
    lh.writeUInt16LE(0, 8); // stored
    lh.writeUInt16LE(DOS_TIME, 10);
    lh.writeUInt16LE(DOS_DATE, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(data.length, 18);
    lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28);
    chunks.push(lh, nameBuf, data);
    const cd = Buffer.alloc(46);
    cd.writeUInt32LE(0x02014b50, 0);
    cd.writeUInt16LE(20, 4);
    cd.writeUInt16LE(20, 6);
    cd.writeUInt16LE(0x0800, 8);
    cd.writeUInt16LE(0, 10);
    cd.writeUInt16LE(DOS_TIME, 12);
    cd.writeUInt16LE(DOS_DATE, 14);
    cd.writeUInt32LE(crc, 16);
    cd.writeUInt32LE(data.length, 20);
    cd.writeUInt32LE(data.length, 24);
    cd.writeUInt16LE(nameBuf.length, 28);
    cd.writeUInt32LE(0, 38); // external attrs
    cd.writeUInt32LE(offset, 42);
    central.push(Buffer.concat([cd, nameBuf]));
    offset += 30 + nameBuf.length + data.length;
  }
  const cdBuf = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cdBuf.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...chunks, cdBuf, end]);
}

/* ---------- write ---------- */

const parts = {
  "[Content_Types].xml": contentTypes,
  "_rels/.rels": rootRels,
  "word/document.xml": documentXml,
  "word/_rels/document.xml.rels": documentRels,
  "word/styles.xml": stylesXml,
  "word/settings.xml": settingsXml,
  "word/footer1.xml": footerXml,
};

const buf = zipStore(
  Object.entries(parts).map(([name, xml]) => ({ name, data: Buffer.from(xml, "utf8") }))
);

const out = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  THEME === "light" ? "cv-andrii-dmytriiev-light.docx" : "cv-andrii-dmytriiev.docx"
);
writeFileSync(out, buf);
console.log(`✓ ${out} (${THEME})`);
console.log(`  ${(buf.length / 1024).toFixed(1)} KB · ${Object.keys(parts).length} parts · ${rels.length} links`);
