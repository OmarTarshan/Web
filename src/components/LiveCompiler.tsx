import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
  XCircle
} from 'lucide-react';
import { compilerChallenges } from '../data/compilerChallenges';
import { ValidationResult } from '../types';
import { RichText } from '../utils/bdi';

const SOLVED_KEY = 'it201_web_solved_challenges_v1';

export function LiveCompiler() {
  const [mode, setMode] = useState<'challenges' | 'playground'>('challenges');
  const [challengeIdx, setChallengeIdx] = useState(0);

  // Strictly empty initial values — guidance is ONLY in placeholder attributes
  const [htmlCode, setHtmlCode] = useState('');
  const [cssCode, setCssCode] = useState('');

  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [validation, setValidation] = useState<ValidationResult | null>(null);

  const [solvedIds, setSolvedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SOLVED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const challenge = compilerChallenges[challengeIdx];

  useEffect(() => {
    try {
      localStorage.setItem(SOLVED_KEY, JSON.stringify(solvedIds));
    } catch {
      // ignore storage errors
    }
  }, [solvedIds]);

  const handleSelectChallenge = (idx: number) => {
    setChallengeIdx(idx);
    setHtmlCode('');
    setCssCode('');
    setShowHint(false);
    setShowSolution(false);
    setValidation(null);
  };

  const handleSwitchMode = (nextMode: 'challenges' | 'playground') => {
    setMode(nextMode);
    setHtmlCode('');
    setCssCode('');
    setShowHint(false);
    setShowSolution(false);
    setValidation(null);
  };

  const srcDoc = useMemo(() => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  body {
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    margin: 16px;
    color: #0f172a;
    background: #ffffff;
  }
${cssCode}
</style>
</head>
<body>
${htmlCode}
</body>
</html>`;
  }, [htmlCode, cssCode]);

  const handleValidate = () => {
    const iframe = iframeRef.current;
    if (!iframe || !iframe.contentDocument || !iframe.contentWindow) {
      return;
    }
    const result = challenge.validate(iframe.contentDocument, iframe.contentWindow);
    setValidation(result);
    if (result.passed && !solvedIds.includes(challenge.id)) {
      setSolvedIds((prev) => [...prev, challenge.id]);
    }
  };

  const handleReset = () => {
    setHtmlCode('');
    setCssCode('');
    setValidation(null);
  };

  const htmlPlaceholder =
    mode === 'challenges'
      ? challenge.htmlPlaceholder
      : 'اكتب كود HTML هنا... مثال: <h1>Hello World</h1> <p>Start coding!</p>';

  const cssPlaceholder =
    mode === 'challenges'
      ? challenge.cssPlaceholder
      : 'اكتب قواعد CSS هنا... مثال: h1 { color: #0284c7; text-align: center; }';

  return (
    <div className="compiler-shell">
      {/* Mode Switcher */}
      <div className="compiler-mode-bar">
        <div className="pill-group">
          <button
            type="button"
            className={`pill-btn ${mode === 'challenges' ? 'active' : ''}`}
            onClick={() => handleSwitchMode('challenges')}
          >
            <Sparkles size={15} />
            <span>التحديات العملية الامتحانية</span>
          </button>
          <button
            type="button"
            className={`pill-btn ${mode === 'playground' ? 'active' : ''}`}
            onClick={() => handleSwitchMode('playground')}
          >
            <Code2 size={15} />
            <span>مساحة تجريب حرة (Playground)</span>
          </button>
        </div>
        {mode === 'challenges' && (
          <span className="progress-pill">
            المُنجز: {solvedIds.length} / {compilerChallenges.length}
          </span>
        )}
      </div>

      {/* Challenge Selector & Prompt */}
      {mode === 'challenges' && (
        <div className="neo-card challenge-panel">
          <div className="challenge-selector">
            {compilerChallenges.map((ch, idx) => {
              const isSolved = solvedIds.includes(ch.id);
              const isActive = idx === challengeIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`challenge-chip ${isActive ? 'active' : ''} ${isSolved ? 'solved' : ''}`}
                  onClick={() => handleSelectChallenge(idx)}
                >
                  <span>تحدي {idx + 1}</span>
                  {isSolved && <CheckCircle2 size={14} />}
                </button>
              );
            })}
          </div>

          <div className="challenge-header">
            <div>
              <div className="challenge-badges">
                <span className="topic-pill">{challenge.difficulty}</span>
                <span className="meta-pill" dir="ltr">
                  {challenge.pillar === 'integration'
                    ? 'HTML + CSS'
                    : challenge.pillar.toUpperCase()}
                </span>
              </div>
              <h3 className="challenge-title">{challenge.title}</h3>
            </div>
          </div>

          <p className="challenge-prompt">
            <RichText text={challenge.prompt} />
          </p>

          <ul className="req-list">
            {challenge.requirements.map((req, i) => (
              <li key={i}>
                <RichText text={req} />
              </li>
            ))}
          </ul>

          <div className="challenge-actions">
            <button type="button" className="btn-primary" onClick={handleValidate}>
              <Play size={16} />
              <span>تحقق من النتيجة</span>
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowHint((v) => !v)}
            >
              <HelpCircle size={16} />
              <span>{showHint ? 'إخفاء التلميح' : 'تلميح'}</span>
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowSolution((v) => !v)}
            >
              {showSolution ? <EyeOff size={16} /> : <Eye size={16} />}
              <span>{showSolution ? 'إخفاء الحل النموذجي' : 'إظهار الحل النموذجي'}</span>
            </button>
            <button type="button" className="btn-ghost" onClick={handleReset}>
              <RotateCcw size={15} />
              <span>مسح الكود</span>
            </button>
          </div>

          {showHint && (
            <div className="hint-box">
              <strong>تلميح: </strong>
              <RichText text={challenge.hint} />
            </div>
          )}

          {showSolution && (
            <div className="solution-box">
              <div className="solution-grid">
                <div>
                  <div className="solution-label" dir="ltr">
                    HTML Solution
                  </div>
                  <pre dir="ltr">
                    <code>{challenge.htmlSolution}</code>
                  </pre>
                </div>
                <div>
                  <div className="solution-label" dir="ltr">
                    CSS Solution
                  </div>
                  <pre dir="ltr">
                    <code>{challenge.cssSolution}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}

          {validation && (
            <div className={`validation-box ${validation.passed ? 'ok' : 'err'}`}>
              <div className="validation-summary">
                {validation.passed ? (
                  <CheckCircle2 size={20} />
                ) : (
                  <XCircle size={20} />
                )}
                <span>{validation.summary}</span>
              </div>
              <ul className="validation-checks">
                {validation.checks.map((chk, idx) => (
                  <li key={idx} className={chk.passed ? 'pass' : 'fail'}>
                    <span>{chk.passed ? '✔' : '✘'}</span>
                    <div>
                      <strong>{chk.label}</strong>
                      {!chk.passed && chk.feedback && (
                        <div className="check-feedback">{chk.feedback}</div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Split-Screen Live Editor & Preview */}
      <div className="compiler-workspace">
        <div className="editors-column">
          <div className="editor-card">
            <div className="editor-card-head">
              <span className="editor-lang html" dir="ltr">
                HTML
              </span>
              <span className="editor-hint-text">تحديث فوري أثناء الكتابة</span>
            </div>
            <textarea
              dir="ltr"
              spellCheck={false}
              className="code-textarea"
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              placeholder={htmlPlaceholder}
              aria-label="HTML Code Editor"
            />
          </div>

          <div className="editor-card">
            <div className="editor-card-head">
              <span className="editor-lang css" dir="ltr">
                CSS
              </span>
              {mode === 'playground' && (
                <button
                  type="button"
                  className="btn-inline-clear"
                  onClick={handleReset}
                >
                  <RotateCcw size={13} /> مسح الكل
                </button>
              )}
            </div>
            <textarea
              dir="ltr"
              spellCheck={false}
              className="code-textarea"
              value={cssCode}
              onChange={(e) => setCssCode(e.target.value)}
              placeholder={cssPlaceholder}
              aria-label="CSS Code Editor"
            />
          </div>
        </div>

        <div className="preview-column">
          <div className="preview-card">
            <div className="preview-card-head">
              <div className="preview-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="preview-title" dir="ltr">
                Live Browser Preview
              </span>
            </div>
            <iframe
              ref={iframeRef}
              title="Live HTML and CSS Preview"
              className="preview-iframe"
              sandbox="allow-scripts allow-same-origin"
              srcDoc={srcDoc}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
