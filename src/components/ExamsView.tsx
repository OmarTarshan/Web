import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  RotateCcw,
  Star,
  Trophy,
  XCircle
} from 'lucide-react';
import { examDefinitions, quizQuestions } from '../data/quizzes';
import { ExamDefinition, QuizQuestion } from '../types';
import { RichText } from '../utils/bdi';

interface ExamsViewProps {
  bookmarkedIds: string[];
  onToggleBookmark: (id: string, title: string, subtitle: string) => void;
}

export function ExamsView({
  bookmarkedIds,
  onToggleBookmark
}: ExamsViewProps) {
  const [selectedExam, setSelectedExam] = useState<ExamDefinition>(examDefinitions[0]);
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [phase, setPhase] = useState<'setup' | 'active' | 'result'>('setup');

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (phase !== 'active' || !timerEnabled) return;
    if (secondsLeft <= 0) {
      setPhase('result');
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, timerEnabled, secondsLeft]);

  const startExam = () => {
    const pool =
      selectedExam.category === 'all'
        ? [...quizQuestions]
        : quizQuestions.filter((q) => q.category === selectedExam.category);
    // Deterministic slice for clean, repeatable study (balanced across pillars if 'all')
    let chosen: QuizQuestion[];
    if (selectedExam.category === 'all') {
      const byCat = {
        html: pool.filter((q) => q.category === 'html').slice(0, 7),
        css: pool.filter((q) => q.category === 'css').slice(0, 6),
        integration: pool.filter((q) => q.category === 'integration').slice(0, 5),
        aspnet: pool.filter((q) => q.category === 'aspnet').slice(0, 7)
      };
      chosen = [...byCat.html, ...byCat.css, ...byCat.integration, ...byCat.aspnet];
    } else {
      chosen = pool.slice(0, selectedExam.questionCount);
    }

    setQuestions(chosen);
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(selectedExam.defaultMinutes * 60);
    setPhase('active');
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (phase === 'setup') {
    return (
      <div className="neo-card exam-setup-card">
        <h3 className="exam-setup-title">اختر الاختبار أو الامتحان الشامل</h3>
        <div className="exam-list-grid">
          {examDefinitions.map((ex) => (
            <button
              key={ex.id}
              type="button"
              className={`exam-option-card ${selectedExam.id === ex.id ? 'selected' : ''}`}
              onClick={() => setSelectedExam(ex)}
            >
              <div className="exam-opt-head">
                <span className="exam-opt-title">{ex.title}</span>
                <span className="meta-pill">{ex.questionCount} سؤال</span>
              </div>
              <p className="exam-opt-desc">
                <RichText text={ex.description} />
              </p>
            </button>
          ))}
        </div>

        <div className="timer-config">
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={timerEnabled}
              onChange={(e) => setTimerEnabled(e.target.checked)}
            />
            <span>
              تفعيل المؤقت الزمني ({selectedExam.defaultMinutes} دقيقة)
            </span>
          </label>
        </div>

        <button type="button" className="btn-primary btn-lg" onClick={startExam}>
          ابدأ الامتحان الآن
        </button>
      </div>
    );
  }

  if (phase === 'active') {
    const q = questions[currentIdx];
    const progress = ((currentIdx + 1) / questions.length) * 100;
    const isBookmarked = bookmarkedIds.includes(q.id);

    return (
      <div className="exam-active-wrap">
        <div className="exam-topbar">
          <div className="exam-meta">
            <span className="topic-pill">{selectedExam.title}</span>
            <span className="progress-label">
              سؤال {currentIdx + 1} من {questions.length}
            </span>
          </div>
          <div className="exam-controls">
            {timerEnabled && (
              <span className={`timer-badge ${secondsLeft < 60 ? 'urgent' : ''}`} dir="ltr">
                <Clock size={15} /> {formatTime(secondsLeft)}
              </span>
            )}
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setPhase('setup')}
            >
              خروج
            </button>
          </div>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="neo-card question-card">
          <div className="question-card-head">
            <span className="meta-pill" dir="ltr">
              {q.category.toUpperCase()}
            </span>
            <button
              type="button"
              className={`star-btn ${isBookmarked ? 'saved' : ''}`}
              onClick={() =>
                onToggleBookmark(
                  q.id,
                  q.question.replace(/`/g, ''),
                  `سؤال ${q.category.toUpperCase()}`
                )
              }
              title="حفظ السؤال في المحفوظات"
            >
              <Star size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>

          <h3 className="question-text">
            <RichText text={q.question} />
          </h3>

          {q.code && (
            <pre className="question-code" dir="ltr">
              <code>{q.code}</code>
            </pre>
          )}

          <div className="options-stack">
            {q.options.map((opt, idx) => {
              const selected = answers[q.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  className={`option-btn ${selected ? 'selected' : ''}`}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                >
                  <span className="option-letter" dir="ltr">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="option-label">
                    <RichText text={opt} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="exam-nav-buttons">
          <button
            type="button"
            className="btn-secondary"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          >
            السابق
          </button>

          {currentIdx < questions.length - 1 ? (
            <button
              type="button"
              className="btn-primary"
              onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
            >
              التالي
            </button>
          ) : (
            <button
              type="button"
              className="btn-success"
              onClick={() => setPhase('result')}
            >
              تسليم الامتحان وعرض النتيجة
            </button>
          )}
        </div>
      </div>
    );
  }

  // Result Phase
  const correctCount = questions.filter((q) => answers[q.id] === q.answerIndex).length;
  const pct = Math.round((correctCount / questions.length) * 100);

  return (
    <div className="exam-result-wrap">
      <div className="neo-card result-hero">
        <Trophy size={38} className="result-trophy" />
        <h3>نتيجة {selectedExam.title}</h3>
        <div className="result-score" dir="ltr">
          {correctCount} / {questions.length} ({pct}%)
        </div>
        <p className="result-msg">
          {pct >= 85
            ? 'أداء ممتاز! أنت مستعد تماماً لامتحان IT 201.'
            : pct >= 65
              ? 'أداء جيد جداً — راجع الأخطاء أدناه لتثبيت الفهم.'
              : 'بداية جيدة — راجع الشرح والبطاقات ثم أعد المحاولة.'}
        </p>
        <div className="result-actions">
          <button type="button" className="btn-primary" onClick={startExam}>
            <RotateCcw size={16} /> إعادة الامتحان
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setPhase('setup')}
          >
            اختيار امتحان آخر
          </button>
        </div>
      </div>

      <div className="cards-stack">
        {questions.map((q, idx) => {
          const userAns = answers[q.id];
          const isCorrect = userAns === q.answerIndex;
          return (
            <div
              key={q.id}
              className={`neo-card review-card ${isCorrect ? 'is-ok' : 'is-err'}`}
            >
              <div className="review-head">
                <span className="review-badge">
                  {isCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                  <span>سؤال {idx + 1}</span>
                </span>
                <span className="meta-pill" dir="ltr">
                  {q.category.toUpperCase()}
                </span>
              </div>
              <h4 className="review-question">
                <RichText text={q.question} />
              </h4>
              <div className="review-answers">
                <div>
                  <strong>إجابتك: </strong>
                  {userAns !== undefined ? (
                    <RichText text={q.options[userAns]} />
                  ) : (
                    <span>لم تتم الإجابة</span>
                  )}
                </div>
                {!isCorrect && (
                  <div className="correct-answer-line">
                    <strong>الإجابة الصحيحة: </strong>
                    <RichText text={q.options[q.answerIndex]} />
                  </div>
                )}
              </div>
              <div className="review-explanation">
                <strong>الشرح: </strong>
                <RichText text={q.explanation} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
