import { useState } from 'react';
import { Check, Copy, ExternalLink, Lightbulb, Play, Star } from 'lucide-react';
import { CodeBlockData, LessonCard } from '../types';
import { RichText } from '../utils/bdi';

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
        <code>{block.code}</code>
      </pre>
    </div>
  );
}

export function LessonCardView({
  lesson,
  isBookmarked,
  onToggleBookmark
}: LessonCardViewProps) {
  return (
    <article className="neo-card lesson-card" id={lesson.id}>
      <div className="lesson-card-top">
        <div className="lesson-badges">
          <span className="topic-pill" dir="ltr">
            {lesson.badge}
          </span>
          {lesson.hasLocalSummary && (
            <span className="meta-pill">ملخص محاضرة + ملف PDF</span>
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

      {lesson.videoTitle && lesson.videoUrl && (
        <div className="video-callout">
          <div className="video-callout-info">
            <span className="video-yt-badge" dir="ltr">
              <Play size={13} fill="currentColor" /> YouTube #{lesson.videoNumber}
            </span>
            <span className="video-callout-title" dir="ltr">
              {lesson.videoTitle}
            </span>
          </div>
          <a
            href={lesson.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-yt"
          >
            <span>شاهد الفيديو</span>
            <ExternalLink size={15} />
          </a>
        </div>
      )}

      <div className="summary-box">
        <RichText text={lesson.summary} />
      </div>

      <ul className="points-list">
        {lesson.keyPoints.map((pt, i) => (
          <li key={i}>
            <RichText text={pt} />
          </li>
        ))}
      </ul>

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
