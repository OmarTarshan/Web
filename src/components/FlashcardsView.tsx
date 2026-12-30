import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Star
} from 'lucide-react';
import { flashcards } from '../data/flashcards';
import { PillarId } from '../types';
import { RichText } from '../utils/bdi';

const MASTERED_KEY = 'it201_web_mastered_cards_v1';

interface FlashcardsViewProps {
  bookmarkedIds: string[];
  onToggleBookmark: (id: string, title: string, subtitle: string) => void;
}

const categoryLabels: Record<PillarId, string> = {
  html: 'HTML',
  css: 'CSS',
  integration: 'HTML + CSS',
  aspnet: 'ASP.NET'
};

export function FlashcardsView({
  bookmarkedIds,
  onToggleBookmark
}: FlashcardsViewProps) {
  const [filter, setFilter] = useState<'all' | PillarId | 'saved'>('all');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [mastered, setMastered] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(MASTERED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(MASTERED_KEY, JSON.stringify(mastered));
    } catch {
      // ignore
    }
  }, [mastered]);

  const deck = useMemo(() => {
    if (filter === 'all') return flashcards;
    if (filter === 'saved') {
      return flashcards.filter((c) => bookmarkedIds.includes(c.id));
    }
    return flashcards.filter((c) => c.category === filter);
  }, [filter, bookmarkedIds]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const current = deck[safeIndex];

  const handleFilterChange = (next: 'all' | PillarId | 'saved') => {
    setFilter(next);
    setIndex(0);
    setFlipped(false);
  };

  const handlePrev = () => {
    if (deck.length === 0) return;
    setFlipped(false);
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  };

  const handleNext = () => {
    if (deck.length === 0) return;
    setFlipped(false);
    setIndex((i) => (i + 1) % deck.length);
  };

  const toggleMastered = (id: string) => {
    setMastered((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="flashcards-wrap">
      <div className="fc-toolbar">
        <div className="pill-group">
          <button
            type="button"
            className={`pill-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterChange('all')}
          >
            الكل
          </button>
          <button
            type="button"
            className={`pill-btn ${filter === 'html' ? 'active' : ''}`}
            onClick={() => handleFilterChange('html')}
          >
            <bdi dir="ltr">HTML</bdi>
          </button>
          <button
            type="button"
            className={`pill-btn ${filter === 'css' ? 'active' : ''}`}
            onClick={() => handleFilterChange('css')}
          >
            <bdi dir="ltr">CSS</bdi>
          </button>
          <button
            type="button"
            className={`pill-btn ${filter === 'integration' ? 'active' : ''}`}
            onClick={() => handleFilterChange('integration')}
          >
            <bdi dir="ltr">HTML + CSS</bdi>
          </button>
          <button
            type="button"
            className={`pill-btn ${filter === 'aspnet' ? 'active' : ''}`}
            onClick={() => handleFilterChange('aspnet')}
          >
            <bdi dir="ltr">ASP.NET</bdi>
          </button>
          <button
            type="button"
            className={`pill-btn ${filter === 'saved' ? 'active' : ''}`}
            onClick={() => handleFilterChange('saved')}
          >
            ⭐ المحفوظة
          </button>
        </div>

        <span className="progress-pill">
          تم إتقان: {mastered.length} / {flashcards.length}
        </span>
      </div>

      {!current ? (
        <div className="neo-card empty-state">
          <p>لا توجد بطاقات محفوظة حتى الآن. اضغط على أيقونة النجمة في أي بطاقة لحفظها هنا.</p>
        </div>
      ) : (
        <div className="fc-stage-area">
          <div className="fc-meta-bar">
            <span className="topic-pill" dir="ltr">
              {categoryLabels[current.category]}
            </span>
            <span className="fc-counter">
              بطاقة {safeIndex + 1} من {deck.length}
            </span>
            <button
              type="button"
              className={`star-btn ${bookmarkedIds.includes(current.id) ? 'saved' : ''}`}
              onClick={() =>
                onToggleBookmark(
                  current.id,
                  current.front.replace(/`/g, ''),
                  categoryLabels[current.category]
                )
              }
              title="حفظ البطاقة"
            >
              <Star
                size={16}
                fill={bookmarkedIds.includes(current.id) ? 'currentColor' : 'none'}
              />
            </button>
          </div>

          <div
            className="fc-scene"
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            aria-label="اضغط لقلب البطاقة"
          >
            <div className={`fc-card ${flipped ? 'is-flipped' : ''}`}>
              <div className="fc-face fc-front">
                <span className="fc-side-tag">السؤال</span>
                <div className="fc-question-text">
                  <RichText text={current.front} />
                </div>
                <span className="fc-tap-hint">
                  <RotateCw size={14} /> اضغط لقلب البطاقة ومعرفة الإجابة
                </span>
              </div>

              <div className="fc-face fc-back">
                <span className="fc-side-tag answer">الإجابة النموذجية</span>
                <div className="fc-answer-text">
                  <RichText text={current.back} />
                </div>
                {current.code && (
                  <pre className="fc-code" dir="ltr">
                    <code>{current.code}</code>
                  </pre>
                )}
              </div>
            </div>
          </div>

          <div className="fc-controls">
            <button type="button" className="btn-secondary" onClick={handlePrev}>
              <ChevronRight size={18} />
              <span>السابقة</span>
            </button>

            <button
              type="button"
              className={`btn-master ${mastered.includes(current.id) ? 'done' : ''}`}
              onClick={() => toggleMastered(current.id)}
            >
              <CheckCircle2 size={17} />
              <span>
                {mastered.includes(current.id) ? 'تم إتقانها' : 'تحديد كمتقنة'}
              </span>
            </button>

            <button type="button" className="btn-primary" onClick={handleNext}>
              <span>التالية</span>
              <ChevronLeft size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
