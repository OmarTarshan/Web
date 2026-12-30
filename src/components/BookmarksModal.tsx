import { useState } from 'react';
import { Star, Trash2, X } from 'lucide-react';
import { BookmarkEntry, TabId } from '../types';

interface BookmarksModalProps {
  open: boolean;
  bookmarks: BookmarkEntry[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onNavigate: (tab: TabId, itemId: string) => void;
}

export function BookmarksModal({
  open,
  bookmarks,
  onClose,
  onRemove,
  onNavigate
}: BookmarksModalProps) {
  const [filter, setFilter] = useState<'all' | 'lesson' | 'flashcard' | 'question'>('all');

  if (!open) return null;

  const filtered =
    filter === 'all' ? bookmarks : bookmarks.filter((b) => b.type === filter);

  return (
    <div
      className="saved-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="المحفوظات"
      onClick={onClose}
    >
      <div className="saved-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="saved-modal-head">
          <div className="saved-head-title">
            <Star size={20} fill="currentColor" className="saved-star-icon" />
            <h3>المحفوظات — مراجعة سريعة قبل الامتحان</h3>
            <span className="saved-count-badge">{bookmarks.length}</span>
          </div>
          <button
            type="button"
            className="icon-action-btn"
            onClick={onClose}
            aria-label="إغلاق"
          >
            <X size={18} />
          </button>
        </div>

        <div className="pill-group" style={{ marginBottom: '14px' }}>
          <button
            type="button"
            className={`pill-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            الكل
          </button>
          <button
            type="button"
            className={`pill-btn ${filter === 'lesson' ? 'active' : ''}`}
            onClick={() => setFilter('lesson')}
          >
            الدروس
          </button>
          <button
            type="button"
            className={`pill-btn ${filter === 'flashcard' ? 'active' : ''}`}
            onClick={() => setFilter('flashcard')}
          >
            البطاقات
          </button>
          <button
            type="button"
            className={`pill-btn ${filter === 'question' ? 'active' : ''}`}
            onClick={() => setFilter('question')}
          >
            الأسئلة
          </button>
        </div>

        <div className="saved-modal-body">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>لا توجد عناصر محفوظة في هذا التصنيف حالياً. اضغط على ⭐ بجانب أي درس أو بطاقة أو سؤال لحفظه هنا.</p>
            </div>
          ) : (
            filtered.map((item) => (
              <div key={item.id} className="saved-item-card">
                <button
                  type="button"
                  className="saved-item-link"
                  onClick={() => {
                    onNavigate(item.tab, item.id);
                    onClose();
                  }}
                >
                  <span className="saved-item-title">{item.title}</span>
                  <span className="saved-item-sub">{item.subtitle}</span>
                </button>
                <button
                  type="button"
                  className="icon-action-btn danger-hover"
                  onClick={() => onRemove(item.id)}
                  aria-label="حذف من المحفوظات"
                  title="إزالة"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
