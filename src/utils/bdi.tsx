import React from 'react';

/**
 * Renders Arabic prose with clean RTL/LTR BiDi isolation:
 * - Backtick-delimited segments (`<h1>`, `getElementById()`) render as subtle
 *   LTR code chips wrapped in <bdi dir="ltr"> with unicode-bidi isolation so
 *   surrounding Arabic parentheses never visually break or invert.
 * - **bold** segments render as <strong>.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          const inner = part.slice(1, -1);
          return (
            <bdi key={idx} dir="ltr" className="code-chip-wrap">
              <code className="inline-code">{inner}</code>
            </bdi>
          );
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="prose-strong">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
