// IT 201 Study-Booklet PDF Template (based strictly on approved PDF_Design_Test template)
// Zero university or faculty names. Strict BiDi/LTR isolation for all tags, code, and English questions.

export const BOOKLET_CSS = `
@page {
  size: A4;
  margin: 0;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  width: 210mm;
  font-family: 'Cairo', 'Tajawal', 'Dubai', 'Segoe UI', 'Tahoma', sans-serif;
  font-size: 8.4pt;
  line-height: 1.46;
  color: #0f172a;
  background: #ffffff;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

/* ===== PERSISTENT ROUNDED OUTER PAGE FRAME ===== */
.page {
  width: 210mm;
  height: 297mm;
  padding: 5.5mm 6mm 5.5mm 6mm;
  background: #0d5c63;
  background: linear-gradient(180deg, #0b3b5b 0%, #0d6e6e 50%, #0b3b5b 100%);
  display: flex;
  flex-direction: column;
  page-break-after: always;
  break-after: page;
  overflow: hidden;
  position: relative;
}
.page:last-child {
  page-break-after: auto;
  break-after: auto;
}

/* Top Header Band (inside colored outer frame) */
.page-header {
  height: 11.5mm;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2mm 1.5mm 2mm;
  flex-shrink: 0;
  gap: 8px;
}
.header-pill {
  background: #ffffff;
  color: #0b3b5b;
  font-weight: 800;
  font-size: 8.2pt;
  padding: 2.2px 11px;
  border-radius: 999px;
  border: 1.5px solid #38bdf8;
  box-shadow: 0 1px 2px rgba(0,0,0,0.12);
  white-space: nowrap;
}
.header-center {
  text-align: center;
  color: #ffffff;
  line-height: 1.15;
  flex: 1;
  min-width: 0;
}
.header-center .brand-main {
  font-size: 11pt;
  font-weight: 900;
  color: #fde047;
  letter-spacing: 0.2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.header-center .brand-sub {
  font-size: 7.3pt;
  font-weight: 600;
  color: #e0f2fe;
}

/* White Rounded Interior Canvas */
.page-canvas {
  flex: 1;
  background: #ffffff;
  border-radius: 14px;
  padding: 4.2mm 4.8mm 3.8mm 4.8mm;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1.5px solid rgba(255,255,255,0.85);
}

/* Bottom Footer Band */
.page-footer {
  height: 9mm;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5mm 2mm 0 2mm;
  flex-shrink: 0;
}
.footer-pill {
  background: #ffffff;
  color: #0b3b5b;
  font-weight: 700;
  font-size: 7.6pt;
  padding: 1.8px 11px;
  border-radius: 999px;
  border: 1.2px solid #5eead4;
  white-space: nowrap;
}
.footer-dua {
  background: #fef9c3;
  color: #854d0e;
  border-color: #facc15;
  font-weight: 800;
}
.page-num-badge {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #ffffff;
  color: #0b3b5b;
  font-weight: 900;
  font-size: 9pt;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fde047;
  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
}

/* ===== UNIT / LECTURE TITLE BANNER ===== */
.lec-banner {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 3mm;
  flex-shrink: 0;
}
.lec-tag {
  background: linear-gradient(135deg, #be123c 0%, #e11d48 100%);
  color: #ffffff;
  font-weight: 800;
  font-size: 8.4pt;
  padding: 3.5px 10px;
  border-radius: 8px;
  white-space: nowrap;
}
.lec-title-bar {
  flex: 1;
  background: linear-gradient(90deg, #dcfce7 0%, #e0f2fe 100%);
  border: 1.4px solid #0d9488;
  border-radius: 8px;
  padding: 3px 11px;
  font-size: 10.1pt;
  font-weight: 900;
  color: #0f2942;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.lec-part-pill {
  background: #0f2942;
  color: #fde047;
  font-size: 7.2pt;
  font-weight: 700;
  padding: 1.5px 8px;
  border-radius: 999px;
  white-space: nowrap;
}

/* ===== SMART 2-COLUMN GRID WITH FULL-WIDTH SPANS ===== */
.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.8mm 3.8mm;
  align-content: start;
  flex: 1;
}
.col-box {
  display: flex;
  flex-direction: column;
  gap: 2.4mm;
  min-width: 0;
}
.span-full {
  grid-column: 1 / -1;
}

/* ===== NUMBERED CIRCULAR SECTION HEADERS ===== */
.sec-head {
  display: flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(90deg, #e0f2fe 0%, #bae6fd 100%);
  border-right: 4px solid #0369a1;
  border-radius: 999px 7px 7px 999px;
  padding: 2.2px 8px 2.2px 10px;
  margin-bottom: 1.4mm;
}
.sec-head.teal {
  background: linear-gradient(90deg, #ccfbf1 0%, #99f6e4 100%);
  border-right-color: #0f766e;
}
.sec-head.amber {
  background: linear-gradient(90deg, #fef3c7 0%, #fde68a 100%);
  border-right-color: #b45309;
}
.sec-head.rose {
  background: linear-gradient(90deg, #ffe4e6 0%, #fecdd3 100%);
  border-right-color: #be123c;
}
.sec-num {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #be123c;
  color: #ffffff;
  font-size: 8pt;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.sec-head.teal .sec-num { background: #0f766e; }
.sec-head.amber .sec-num { background: #b45309; }
.sec-head.rose .sec-num { background: #9f1239; }
.sec-title {
  font-size: 8.8pt;
  font-weight: 800;
  color: #0f2942;
}

/* ===== BODY LISTS & INLINE SEMANTIC HIGHLIGHTS ===== */
.notes-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.notes-list li {
  position: relative;
  padding-right: 11px;
  margin-bottom: 2.2px;
  text-align: right;
}
.notes-list li::before {
  content: "◆";
  position: absolute;
  right: 0;
  top: 0;
  color: #e11d48;
  font-size: 6.8pt;
}
.notes-list.teal-bul li::before { color: #0d9488; }

.k { color: #1d4ed8; font-weight: 800; }        /* Royal blue key term */
.r { color: #0f766e; font-weight: 800; }        /* Emerald/Teal rule */
.w { color: #be123c; font-weight: 800; }        /* Crimson trap/warning */
.hl-amber {
  background: #fef08a;
  color: #713f12;
  font-weight: 800;
  padding: 0 4px;
  border-radius: 4px;
}
.hl-mint {
  background: #d1fae5;
  color: #065f46;
  font-weight: 800;
  padding: 0 4px;
  border-radius: 4px;
}
.hl-rose {
  background: #ffe4e6;
  color: #9f1239;
  font-weight: 800;
  padding: 0 4px;
  border-radius: 4px;
}

/* ===== STRICT LTR ISOLATION FOR TAGS, CODE & ENGLISH ===== */
.ltr {
  direction: ltr;
  unicode-bidi: isolate;
  display: inline-block;
  font-family: 'Inter', 'Segoe UI', 'Consolas', sans-serif;
  font-weight: 700;
}
.eq {
  direction: ltr;
  unicode-bidi: isolate;
  display: inline-block;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
  font-size: 7.7pt;
  font-weight: 700;
  background: #f1f5f9;
  color: #0f2942;
  padding: 0.3px 4px;
  border-radius: 4px;
  border: 0.8px solid #cbd5e1;
}

/* Crisp Isolated Code Block */
.code-box {
  direction: ltr;
  unicode-bidi: isolate;
  text-align: left;
  background: #0f172a;
  color: #e2e8f0;
  border-radius: 7px;
  border: 1.2px solid #334155;
  overflow: hidden;
}
.code-box-head {
  background: #1e293b;
  color: #38bdf8;
  font-family: 'Inter', 'Segoe UI', sans-serif;
  font-size: 7.3pt;
  font-weight: 800;
  padding: 2.5px 8px;
  border-bottom: 1px solid #334155;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.code-box-head .lang-tag {
  background: #0f766e;
  color: #ffffff;
  padding: 0.5px 6px;
  border-radius: 4px;
  font-size: 6.7pt;
}
.code-box pre {
  margin: 0;
  padding: 5px 8px;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
  font-size: 7.35pt;
  line-height: 1.42;
  white-space: pre-wrap;
  word-break: break-word;
  direction: ltr;
  unicode-bidi: isolate;
  text-align: left;
}
.c-tag { color: #fb923c; font-weight: 700; }
.c-attr { color: #38bdf8; }
.c-str { color: #4ade80; }
.c-kw { color: #c084fc; font-weight: 700; }
.c-prop { color: #7dd3fc; }
.c-com { color: #94a3b8; font-style: italic; }

/* Formula / Rule & Trap Boxes */
.formula-strip {
  background: linear-gradient(90deg, #eff6ff 0%, #f0fdfa 100%);
  border: 1.3px solid #38bdf8;
  border-right: 4px solid #1d4ed8;
  border-radius: 7px;
  padding: 4px 8px;
  text-align: center;
  direction: ltr;
  unicode-bidi: isolate;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
  font-size: 8.1pt;
  font-weight: 800;
  color: #0c4a6e;
}
.trap-box {
  background: #fffbeb;
  border: 1.3px solid #f59e0b;
  border-right: 4px solid #d97706;
  border-radius: 7px;
  padding: 4px 7.5px;
  font-size: 8pt;
}
.trap-box .trap-title {
  color: #b45309;
  font-weight: 900;
  margin-bottom: 1.5px;
}

/* ===== COLOR-CODED PASTEL TABLES ===== */
table.pastel-tbl {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 7px;
  overflow: hidden;
  border: 1.2px solid #cbd5e1;
  font-size: 7.7pt;
}
table.pastel-tbl th {
  background: #be123c;
  color: #ffffff;
  font-weight: 800;
  padding: 3.2px 5px;
  text-align: center;
  border-left: 1px solid rgba(255,255,255,0.25);
}
table.pastel-tbl.navy th { background: #0f2942; }
table.pastel-tbl.teal th { background: #0f766e; }
table.pastel-tbl td {
  padding: 2.8px 5px;
  text-align: center;
  border-top: 1px solid #e2e8f0;
  border-left: 1px solid #e2e8f0;
  vertical-align: middle;
}
table.pastel-tbl td.t-right { text-align: right; }
table.pastel-tbl td.t-left { text-align: left; direction: ltr; unicode-bidi: isolate; }
.c-amber { background: #fef9c3; font-weight: 700; color: #713f12; }
.c-mint  { background: #dcfce7; font-weight: 700; color: #14532d; }
.c-sky   { background: #e0f2fe; font-weight: 700; color: #0c4a6e; }
.c-rose  { background: #ffe4e6; font-weight: 700; color: #881337; }
.c-slate { background: #f8fafc; }

/* ===== ENGLISH-ONLY EXAM Q&A SECTION ===== */
.qa-banner {
  background: linear-gradient(135deg, #be123c 0%, #9f1239 100%);
  color: #ffffff;
  font-weight: 900;
  font-size: 8.2pt;
  text-align: center;
  padding: 3.2px 8px;
  border-radius: 999px;
  margin-bottom: 1.8mm;
  box-shadow: 0 1px 2px rgba(190,18,60,0.25);
}
.qa-item {
  margin-bottom: 2mm;
  border-radius: 7px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background: #ffffff;
}
.qa-q {
  display: flex;
  flex-direction: row-reverse;
  align-items: flex-start;
  gap: 6px;
  background: #fef9c3;
  padding: 3.5px 7px;
  font-weight: 800;
  color: #0f2942;
  font-size: 8pt;
  border-bottom: 1px solid #fde047;
}
.qa-en-q {
  direction: ltr;
  unicode-bidi: isolate;
  text-align: left;
  flex: 1;
  font-family: 'Inter', 'Segoe UI', sans-serif;
  font-weight: 800;
  color: #0f2942;
  line-height: 1.38;
}
.qa-a {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  background: #ffffff;
  padding: 3.5px 7px;
  font-size: 7.95pt;
  color: #1e293b;
}
.badge-q {
  background: #be123c;
  color: #ffffff;
  font-family: 'Inter', 'Segoe UI', sans-serif;
  font-weight: 900;
  font-size: 7.3pt;
  min-width: 24px;
  height: 18px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
  direction: ltr;
  unicode-bidi: isolate;
}
.badge-a {
  background: #0f766e;
  color: #ffffff;
  font-weight: 900;
  font-size: 7.4pt;
  min-width: 22px;
  height: 18px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}

/* ===== SVG DIAGRAM CARDS ===== */
.svg-card {
  background: #f8fafc;
  border: 1.2px solid #cbd5e1;
  border-radius: 8px;
  padding: 4px 6px;
  text-align: center;
}
.svg-card svg {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 0 auto;
  direction: ltr;
}
.svg-cap {
  font-size: 7.3pt;
  font-weight: 700;
  color: #334155;
  margin-top: 2px;
}
`;

export function renderPage({
  pageNum,
  unitHeaderTitle,
  unitHeaderSub,
  lecTag,
  lecTitle,
  partLabel,
  bodyHtml
}) {
  return `
<section class="page" data-page="${pageNum}">
  <header class="page-header">
    <div class="header-pill"><span class="ltr" dir="ltr">IT 201 — Web Development</span></div>
    <div class="header-center">
      <div class="brand-main">${unitHeaderTitle}</div>
      <div class="brand-sub">${unitHeaderSub}</div>
    </div>
    <div class="header-pill">قسم <span class="ltr" dir="ltr">IT</span></div>
  </header>

  <main class="page-canvas">
    <div class="lec-banner">
      <div class="lec-tag">${lecTag}</div>
      <div class="lec-title-bar">
        <span>${lecTitle}</span>
        <span class="lec-part-pill">${partLabel}</span>
      </div>
    </div>
    <div class="content-grid">
      ${bodyHtml}
    </div>
  </main>

  <footer class="page-footer">
    <div class="footer-pill"><span class="ltr" dir="ltr">© 2026 • Developed by Eng. Omar Tarshan</span></div>
    <div class="page-num-badge">${pageNum}</div>
    <div class="footer-pill footer-dua">دعواتكم</div>
  </footer>
</section>`;
}

export function wrapDocument(title, pagesHtml) {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8" />
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Inter:wght@500;700;800&family=JetBrains+Mono:wght@600;700&display=swap" rel="stylesheet">
<style>${BOOKLET_CSS}</style>
</head>
<body>
${pagesHtml}
</body>
</html>`;
}

export function qaItem(qNum, enQuestion, arAnswer) {
  return `
<div class="qa-item">
  <div class="qa-q">
    <span class="qa-en-q" dir="ltr">${enQuestion}</span>
    <span class="badge-q" dir="ltr">Q${qNum}</span>
  </div>
  <div class="qa-a">
    <span class="badge-a">جـ</span>
    <span>${arAnswer}</span>
  </div>
</div>`;
}
