import React from 'react';

/**
 * Renders Arabic prose where backtick-delimited segments (e.g. `<h1>`, `getElementById()`)
 * are rendered as inline LTR technical badges wrapped in <bdi dir="ltr">.
 * Double-asterisk **text** renders as bold.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          const inner = part.slice(1, -1);
          return (
            <code key={idx} className="inline-code">
              <bdi dir="ltr">{inner}</bdi>
            </code>
          );
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
