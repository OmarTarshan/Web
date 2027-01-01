import { useState } from 'react';
import { BookOpen, Download, ExternalLink, Eye, EyeOff, FileText } from 'lucide-react';
import { PdfCanvasViewer } from './PdfCanvasViewer';

export interface UnitPdfBarProps {
  badge: string;
  title: string;
  subtitle: string;
  pageCount: number;
  url: string;
  fileName: string;
  featured?: boolean;
}

export function UnitPdfBar({
  badge,
  title,
  subtitle,
  pageCount,
  url,
  fileName,
  featured = false
}: UnitPdfBarProps) {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section
      className={`unit-pdf-bar ${featured ? 'is-featured' : ''}`}
      aria-label={title}
    >
      <div className="unit-pdf-accent-strip" aria-hidden="true" />
      <div className="unit-pdf-main">
        <div className="unit-pdf-info">
          <div className="unit-pdf-meta-row">
            <span className="unit-pdf-badge" dir="ltr">
              {featured ? <BookOpen size={13} /> : <FileText size={13} />}
              <span>{badge}</span>
            </span>
            <span className="unit-pdf-pages-pill">
              {pageCount} صفحات • PDF
            </span>
          </div>
          <h3 className="unit-pdf-title">{title}</h3>
          <p className="unit-pdf-subtitle">{subtitle}</p>
        </div>

        <div className="unit-pdf-actions">
          <button
            type="button"
            className={`unit-pdf-btn preview-btn ${showPreview ? 'active' : ''}`}
            onClick={() => setShowPreview((v) => !v)}
            aria-expanded={showPreview}
          >
            {showPreview ? <EyeOff size={16} /> : <Eye size={16} />}
            <span>{showPreview ? 'إخفاء المعاينة' : 'معاينة PDF مباشرة'}</span>
          </button>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="unit-pdf-btn"
          >
            <ExternalLink size={15} />
            <span>فتح في تبويب جديد</span>
          </a>

          <a
            href={url}
            download={fileName}
            className="unit-pdf-btn download-btn"
          >
            <Download size={15} />
            <span>تحميل PDF</span>
          </a>
        </div>
      </div>

      {showPreview && (
        <div className="unit-pdf-preview-wrap">
          <PdfCanvasViewer url={url} downloadName={fileName} title={title} />
        </div>
      )}
    </section>
  );
}
