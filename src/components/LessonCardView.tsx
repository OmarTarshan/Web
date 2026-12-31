import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileText,
  Lightbulb,
  MonitorPlay,
  Play,
  Star,
  VideoOff
} from 'lucide-react';
import { CodeBlockData, LessonCard, LiveDemoData } from '../types';
import { RichText } from '../utils/bdi';
import { HighlightedCode } from '../utils/syntaxHighlight';
import { PdfCanvasViewer } from './PdfCanvasViewer';

interface LessonCardViewProps {
  lesson: LessonCard;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

function CodeBlock({ block }: { block: CodeBlockData }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(block.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="code-block">
      <div className="code-block-header">
        <span className="code-block-title">{block.title}</span>
        <div className="code-block-actions">
          <span className="code-lang-pill" dir="ltr">
            {block.lang.toUpperCase()}
          </span>
          <button
            type="button"
            className="code-copy-btn"
            onClick={handleCopy}
            title="نسخ الكود"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'تم النسخ' : 'نسخ'}</span>
          </button>
        </div>
      </div>
      <pre dir="ltr">
        <HighlightedCode code={block.code} lang={block.lang} />
      </pre>
    </div>
  );
}

function VisualDemoPreview({
  demo,
  codeExample,
  extraCode
}: {
  demo: LiveDemoData;
  codeExample?: CodeBlockData;
  extraCode?: CodeBlockData;
}) {
  let rawHtml = demo.html || '';
  let rawCss = demo.css || '';

  if (demo.fromCode && codeExample) {
    const lang = codeExample.lang.toLowerCase();
    if (lang === 'html') {
      rawHtml = codeExample.code;
      if (extraCode && extraCode.lang.toLowerCase() === 'css') {
        rawCss = `${extraCode.code}\n${rawCss}`;
      }
    } else if (lang === 'css') {
      rawCss = `${codeExample.code}\n${rawCss}`;
    }
  }

  // Prevent form submissions or "#" links inside the preview iframe from navigating
  const safeScript = `<script>document.addEventListener('submit',function(e){e.preventDefault();});document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a'):null;if(a&&a.getAttribute('href')==='#')e.preventDefault();});</script>`;
  const baseStyle = `<style>*{box-sizing:border-box;}html,body{direction:ltr;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;margin:0;padding:12px 14px;background:#ffffff;color:#0f172a;line-height:1.5;}${rawCss}</style>`;

  let doc: string;
  if (/<!DOCTYPE\s+html>/i.test(rawHtml) || /<html\b/i.test(rawHtml)) {
    // Full HTML document from codeExample: strip missing external styles.css and inject safe preview style
    const cleaned = rawHtml.replace(/<link[^>]+href=["']styles\.css["'][^>]*>/gi, '');
    doc = cleaned.includes('</head>')
      ? cleaned.replace('</head>', `${baseStyle}</head>`)
      : `${baseStyle}${cleaned}`;
    doc = doc.includes('</body>') ? doc.replace('</body>', `${safeScript}</body>`) : `${doc}${safeScript}`;
  } else {
    doc = `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8" />
${baseStyle}
</head>
<body>${rawHtml}${safeScript}</body>
</html>`;
  }

  return (
    <div className="lesson-demo-box">
      <div className="lesson-demo-head">
        <div className="demo-dots" aria-hidden="true">
          <span className="demo-dot d-red" />
          <span className="demo-dot d-amber" />
          <span className="demo-dot d-green" />
        </div>
        <span className="demo-badge">المعاينة — النتيجة المباشرة (Live Output)</span>
      </div>
      <iframe
        title="Visual Example Output"
        className="lesson-demo-iframe"
        style={{ height: `${demo.height || 140}px` }}
        sandbox="allow-scripts"
        srcDoc={doc}
      />
    </div>
  );
}

export function LessonCardView({
  lesson,
  isBookmarked,
  onToggleBookmark
}: LessonCardViewProps) {
  const [showVideo, setShowVideo] = useState(false);
  const [showPdf, setShowPdf] = useState(false);

  return (
    <article className="neo-card lesson-card" id={lesson.id}>
      <div className="lesson-card-top">
        <div className="lesson-badges">
          <span className="topic-pill" dir="ltr">
            {lesson.badge}
          </span>
          {lesson.materialFile && (
            <span className="meta-pill pdf-pill">
              <FileText size={13} /> ملف PDF مرفق
            </span>
          )}
        </div>
        <button
          type="button"
          className={`star-btn ${isBookmarked ? 'saved' : ''}`}
          onClick={onToggleBookmark}
          aria-label={isBookmarked ? 'إزالة من المحفوظات' : 'حفظ الدرس'}
          title={isBookmarked ? 'إزالة من المحفوظات' : 'حفظ الدرس في المحفوظات'}
        >
          <Star size={17} fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>

      <h3 className="lesson-title">
        <RichText text={lesson.title} />
      </h3>
      <p className="lesson-subtitle" dir="ltr">
        {lesson.subtitle}
      </p>

      {/* Inline Embedded YouTube Video Player (Lazy-loaded on click) */}
      {lesson.videoId && lesson.videoTitle && (
        <div className="video-module">
          <div className="video-callout">
            <div className="video-callout-info">
              <span className="video-yt-badge" dir="ltr">
                <MonitorPlay size={13} /> Video #{lesson.videoNumber}
              </span>
              <span className="video-callout-title" dir="ltr">
                {lesson.videoTitle}
              </span>
            </div>
            <button
              type="button"
              className={`btn-video-toggle ${showVideo ? 'open' : ''}`}
              onClick={() => setShowVideo((v) => !v)}
            >
              {showVideo ? <VideoOff size={15} /> : <Play size={15} fill="currentColor" />}
              <span>{showVideo ? 'إخفاء الفيديو' : 'عرض الفيديو'}</span>
            </button>
          </div>

          {showVideo && (
            <div className="video-embed-wrap">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}?rel=0`}
                title={lesson.videoTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          )}
        </div>
      )}

      {/* Local ASP.NET Material File (Inline PDF Viewer + Direct Download) */}
      {lesson.materialFile && (
        <div className="material-module">
          <div className="material-bar">
            <div className="material-info">
              <span className="material-icon-box">
                <FileText size={16} />
              </span>
              <div>
                <div className="material-title">{lesson.materialFile.label}</div>
                <div className="material-filename" dir="ltr">
                  {lesson.materialFile.name}
                </div>
              </div>
            </div>
            <div className="material-actions">
              <button
                type="button"
                className={`btn-pdf-toggle ${showPdf ? 'open' : ''}`}
                onClick={() => setShowPdf((v) => !v)}
              >
                {showPdf ? <EyeOff size={15} /> : <Eye size={15} />}
                <span>{showPdf ? 'إخفاء المعاينة' : 'معاينة الملف'}</span>
              </button>
              <a
                href={lesson.materialFile.url}
                download={lesson.materialFile.name}
                className="btn-pdf-download"
              >
                <Download size={15} />
                <span>تحميل PDF</span>
              </a>
            </div>
          </div>

          {showPdf && (
            <PdfCanvasViewer
              url={lesson.materialFile.url}
              downloadName={lesson.materialFile.name}
              title={lesson.materialFile.label}
            />
          )}
        </div>
      )}

      {/* Highlighted Summary Callout */}
      <div className="summary-box">
        <RichText text={lesson.summary} />
      </div>

      {/* Structured Concept Cards instead of plain bullet walls */}
      <div className="concept-cards-grid">
        {lesson.keyPoints.map((pt, i) => (
          <div key={i} className="concept-mini-card">
            <span className="concept-index" dir="ltr">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="concept-body">
              <RichText text={pt} />
            </div>
          </div>
        ))}
      </div>

      {lesson.table && (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                {lesson.table.headers.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lesson.table.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {lesson.codeExample && <CodeBlock block={lesson.codeExample} />}
      {lesson.extraCode && <CodeBlock block={lesson.extraCode} />}
      {lesson.liveDemo && (
        <VisualDemoPreview
          demo={lesson.liveDemo}
          codeExample={lesson.codeExample}
          extraCode={lesson.extraCode}
        />
      )}

      {lesson.note && (
        <div className="note-box">
          <strong>ملاحظة: </strong>
          <RichText text={lesson.note} />
        </div>
      )}

      {lesson.examTip && (
        <div className="exam-tip-box">
          <Lightbulb size={18} className="tip-icon" />
          <div>
            <strong>توقع امتحاني: </strong>
            <RichText text={lesson.examTip} />
          </div>
        </div>
      )}
    </article>
  );
}
