import React from 'react';

function isCodeSyntax(token: string): boolean {
  const s = token.trim();
  if (!s) return false;
  if (/[<>{};=@#()[\]]/.test(s)) return true;
  if (/^\.[a-zA-Z_-]+$/.test(s)) return true;
  if (/^[a-z-]+\s*:\s*[^:\s]/i.test(s)) return true;
  if (/\.(html|css|js|aspx|master|cs|pdf|png|jpg)\b/i.test(s)) return true;
  if (/(::|=>|\/\/|\/\*|!important)/i.test(s)) return true;
  return false;
}

export function RichText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          const inner = part.slice(1, -1).trim();
          if (!inner) return null;
          if (isCodeSyntax(inner)) {
            return (
              <bdi key={idx} dir="ltr" className="code-chip-wrap">
                <code className="inline-code">{inner}</code>
              </bdi>
            );
          }
          return (
            <bdi key={idx} dir="ltr" className="en-term">
              {inner}
            </bdi>
          );
        }

        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="prose-strong">
              {part.slice(2, -2).replace(/`/g, '')}
            </strong>
          );
        }

        const cleaned = part.replace(/`/g, '');
        if (!cleaned) return null;

        const subParts = cleaned.split(
          /([A-Za-z][A-Za-z0-9_.\-+/:]*(?:\s+[A-Za-z0-9][A-Za-z0-9_.\-+/:]*)*)/g
        );
        return (
          <React.Fragment key={idx}>
            {subParts.map((sp, sIdx) => {
              if (!sp) return null;
              if (/^[A-Za-z]/.test(sp)) {
                return (
                  <bdi key={sIdx} dir="ltr" className="en-term">
                    {sp}
                  </bdi>
                );
              }
              return <React.Fragment key={sIdx}>{sp}</React.Fragment>;
            })}
          </React.Fragment>
        );
      })}
    </>
  );
}
