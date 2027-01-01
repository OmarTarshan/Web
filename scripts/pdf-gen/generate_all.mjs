// Master Generator for all 5 IT 201 Study-Booklet PDFs
// Usage: node Web/scripts/pdf-gen/generate_all.mjs

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { renderPage, wrapDocument } from './template.mjs';
import { UNIT1_HTML_PAGES } from './unit1_html.mjs';
import { UNIT2_CSS_PAGES } from './unit2_css.mjs';
import { UNIT3_INTEGRATION_PAGES } from './unit3_integration.mjs';
import { UNIT4_ASPNET_PAGES } from './unit4_aspnet.mjs';
import { UNIT5_MASTER_PAGES } from './unit5_master.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_ROOT = path.resolve(__dirname, '..', '..');
const PDF_OUT_DIR = path.join(WEB_ROOT, 'public', 'pdfs');
const HTML_TMP_DIR = path.join(__dirname, '.html-out');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

fs.mkdirSync(PDF_OUT_DIR, { recursive: true });
fs.mkdirSync(HTML_TMP_DIR, { recursive: true });

const BOOKS = [
  {
    id: 'IT201_01_HTML_Summary_AR',
    title: 'IT 201 — الوحدة الأولى: ملخص شامل للغة HTML5',
    pages: UNIT1_HTML_PAGES
  },
  {
    id: 'IT201_02_CSS_Summary_AR',
    title: 'IT 201 — الوحدة الثانية: ملخص شامل للغة CSS3',
    pages: UNIT2_CSS_PAGES
  },
  {
    id: 'IT201_03_HTML_CSS_Integration_Summary_AR',
    title: 'IT 201 — الوحدة الثالثة: دمج HTML + CSS وبناء المكونات',
    pages: UNIT3_INTEGRATION_PAGES
  },
  {
    id: 'IT201_04_ASPNET_Summary_AR',
    title: 'IT 201 — الوحدة الرابعة: ملخص شامل لـ ASP.NET Web Forms',
    pages: UNIT4_ASPNET_PAGES
  },
  {
    id: 'IT201_Master_Full_Course_Revision_AR',
    title: 'IT 201 — المراجعة النهائية الشاملة للمنهج كاملًا',
    pages: UNIT5_MASTER_PAGES
  }
];

for (const book of BOOKS) {
  const htmlPath = path.join(HTML_TMP_DIR, `${book.id}.html`);
  const pdfPath = path.join(PDF_OUT_DIR, `${book.id}.pdf`);

  const pagesHtml = book.pages.map(renderPage).join('\n');
  const fullHtml = wrapDocument(book.title, pagesHtml);
  fs.writeFileSync(htmlPath, fullHtml, 'utf8');

  execFileSync(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href
    ],
    { stdio: 'inherit', timeout: 60000 }
  );

  const sizeKb = (fs.statSync(pdfPath).size / 1024).toFixed(1);
  console.log(`✓ ${book.id}.pdf (${book.pages.length} expected pages, ${sizeKb} KB) -> ${pdfPath}`);
}
