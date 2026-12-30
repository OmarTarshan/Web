import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Code2,
  Columns2,
  Eye,
  EyeOff,
  FileCode,
  HelpCircle,
  Info,
  Play,
  RotateCcw,
  Sparkles,
  XCircle
} from 'lucide-react';
import { compilerChallenges } from '../data/compilerChallenges';
import { ValidationResult } from '../types';
import { RichText } from '../utils/bdi';
import { HighlightedCode } from '../utils/syntaxHighlight';

const SOLVED_KEY = 'it201_web_solved_challenges_v1';

function buildPreviewDoc(
  editorMode: 'split' | 'single',
  htmlCode: string,
  cssCode: string,
  singleCode: string
): string {
  const baseStyle = `
  body {
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    margin: 16px;
    color: #0f172a;
    background: #ffffff;
  }`;

  if (editorMode === 'single') {
    const trimmed = singleCode.trim();
    if (/<!doctype|<html[\s>]/i.test(trimmed)) {
      return trimmed;
    }
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>${baseStyle}</style>
</head>
<body>
${singleCode}
</body>
</html>`;
  }

  // Split mode: auto-link CSS box AND seamlessly support <style> or inline style inside HTML box
  const trimmedHtml = htmlCode.trim();
  if (/<!doctype|<html[\s>]/i.test(trimmedHtml)) {
    if (/<\/head>/i.test(trimmedHtml)) {
      return trimmedHtml.replace(/<\/head>/i, `<style>\n${cssCode}\n</style>\n</head>`);
    }
    return `<style>\n${cssCode}\n</style>\n${trimmedHtml}`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>${baseStyle}
${cssCode}
</style>
</head>
<body>
${htmlCode}
</body>
</html>`;
}

export function LiveCompiler() {
  const [mode, setMode] = useState<'challenges' | 'playground'>('challenges');
  const [editorMode, setEditorMode] = useState<'split' | 'single'>('split');
  const [challengeIdx, setChallengeIdx] = useState(0);

  // Strictly empty initial values — guidance is ONLY in clean LTR placeholder attributes
  const [htmlCode, setHtmlCode] = useState('');
  const [cssCode, setCssCode] = useState('');
  const [singleCode, setSingleCode] = useState('');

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

  const clearCode = () => {
    setHtmlCode('');
    setCssCode('');
    setSingleCode('');
    setValidation(null);
  };

  const handleSelectChallenge = (idx: number) => {
    setChallengeIdx(idx);
    clearCode();
    setShowHint(false);
    setShowSolution(false);
  };

  const handleSwitchMode = (nextMode: 'challenges' | 'playground') => {
    setMode(nextMode);
    clearCode();
    setShowHint(false);
    setShowSolution(false);
  };

  const handleSwitchEditorMode = (next: 'split' | 'single') => {
    if (next === editorMode) return;
    setEditorMode(next);
    setValidation(null);
  };

  const srcDoc = useMemo(
    () => buildPreviewDoc(editorMode, htmlCode, cssCode, singleCode),
    [editorMode, htmlCode, cssCode, singleCode]
  );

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

  const htmlPlaceholder =
    mode === 'challenges'
      ? challenge.htmlPlaceholder
      : '<!-- Write HTML here, e.g. <h1>Welcome</h1> <p>Hello World</p> -->';

  const cssPlaceholder =
    mode === 'challenges'
      ? challenge.cssPlaceholder
      : '/* Write CSS here, e.g. h1 { color: #0284c7; text-align: center; } */';

  const singlePlaceholder =
    mode === 'challenges'
      ? challenge.singlePlaceholder ||
        '<!-- Write HTML + <style>...</style> or inline style="..." here -->'
      : '<!-- Write full HTML + <style>...</style> or inline style="..." in one box -->';

  return (
    <div className="compiler-shell">
      {/* Top Mode Switcher */}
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

      {/* Upgraded Structured Challenge / Task Card */}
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

          <div className="challenge-header-card">
            <div className="challenge-badges">
              <span className="topic-pill">{challenge.difficulty}</span>
              <span className="meta-pill" dir="ltr">
                {challenge.pillar === 'integration'
                  ? 'HTML + CSS'
                  : challenge.pillar.toUpperCase()}
              </span>
            </div>
            <h3 className="challenge-title">{challenge.title}</h3>
            <p className="challenge-prompt">
              <RichText text={challenge.prompt} />
            </p>
          </div>

          {/* Interactive Visual Requirements Checklist */}
          <div className="checklist-section">
            <div className="checklist-head">
              <span className="checklist-label">قائمة المتطلبات (تتحدث تلقائياً عند التحقق)</span>
              {validation && (
                <span className={`checklist-status-pill ${validation.passed ? 'ok' : 'err'}`}>
                  {validation.passed ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  <span>{validation.summary}</span>
                </span>
              )}
            </div>

            <div className="req-checklist-grid">
              {challenge.requirements.map((req, idx) => {
                const check = validation?.checks[idx];
                const stateClass = !check ? 'neutral' : check.passed ? 'passed' : 'failed';
                return (
                  <div key={idx} className={`req-check-item ${stateClass}`}>
                    <span className="req-check-icon" aria-hidden="true">
                      {!check ? (
                        <Circle size={16} />
                      ) : check.passed ? (
                        <CheckCircle2 size={17} />
                      ) : (
                        <XCircle size={17} />
                      )}
                    </span>
                    <div className="req-check-body">
                      <div className="req-check-title">
                        <RichText text={req} />
                      </div>
                      {check && !check.passed && check.feedback && (
                        <div className="req-check-hint">{check.feedback}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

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
            <button type="button" className="btn-ghost" onClick={clearCode}>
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
                    <HighlightedCode code={challenge.htmlSolution} lang="html" />
                  </pre>
                </div>
                <div>
                  <div className="solution-label" dir="ltr">
                    CSS Solution
                  </div>
                  <pre dir="ltr">
                    <HighlightedCode code={challenge.cssSolution} lang="css" />
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Flexible Editor Mode Toggle + Concise Helper Note */}
      <div className="editor-mode-strip">
        <div className="editor-mode-toggle" role="tablist" aria-label="وضع المحرر">
          <button
            type="button"
            role="tab"
            aria-selected={editorMode === 'split'}
            className={`editor-mode-btn ${editorMode === 'split' ? 'active' : ''}`}
            onClick={() => handleSwitchEditorMode('split')}
          >
            <Columns2 size={15} />
            <span>HTML + CSS منفصل</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={editorMode === 'single'}
            className={`editor-mode-btn ${editorMode === 'single' ? 'active' : ''}`}
            onClick={() => handleSwitchEditorMode('single')}
          >
            <FileCode size={15} />
            <span>ملف واحد (Internal CSS)</span>
          </button>
        </div>

        <div className="editor-helper-note">
          <Info size={15} className="helper-info-icon" />
          <span>
            {editorMode === 'split' ? (
              <RichText text="صندوقا `HTML` و`CSS` مربوطان تلقائياً (لا حاجة لـ `<!DOCTYPE>` أو `<link>`). يمكنك أيضاً كتابة `<style>` أو `style` مباشرة داخل `HTML`." />
            ) : (
              <RichText text={'اكتب كل شيء في ملف واحد باستخدام `Internal CSS` (`<style>...</style>`) أو `Inline CSS` (`style="..."`) أو مستند `HTML` كامل.'} />
            )}
          </span>
        </div>
      </div>

      {/* Split-Screen Live Editor & Preview */}
      <div className="compiler-workspace">
        <div className="editors-column">
          {editorMode === 'split' ? (
            <>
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
                      onClick={clearCode}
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
            </>
          ) : (
            <div className="editor-card single-editor-card">
              <div className="editor-card-head">
                <span className="editor-lang single" dir="ltr">
                  HTML + INTERNAL CSS
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className="editor-hint-text">تحديث فوري أثناء الكتابة</span>
                  {mode === 'playground' && (
                    <button
                      type="button"
                      className="btn-inline-clear"
                      onClick={clearCode}
                    >
                      <RotateCcw size={13} /> مسح
                    </button>
                  )}
                </div>
              </div>
              <textarea
                dir="ltr"
                spellCheck={false}
                className="code-textarea single-textarea"
                value={singleCode}
                onChange={(e) => setSingleCode(e.target.value)}
                placeholder={singlePlaceholder}
                aria-label="Single File HTML and CSS Editor"
              />
            </div>
          )}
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
