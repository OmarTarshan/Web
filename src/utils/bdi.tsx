import React from 'react';

/**
 * Returns true ONLY for genuine code syntax/tags/attributes/selectors/calls,
 * so normal English terms (e.g., Master Page, SRS, Draft, Footer, Web Designer)
 * render as smooth inline text instead of choppy bordered pill boxes.
 */
function isCodeSyntax(token: string): boolean {
  const s = token.trim();
  if (!s) return false;
  // HTML/ASP.NET tags, directives, attributes with =, function calls (), CSS selectors/rules, file extensions, operators
  if (/[<>{};=@#()[\]]/.test(s)) return true;
  if (/^\.[a-zA-Z_-]+$/.test(s)) return true; // CSS class selector or extension (.aspx, .master)
  if (/^[a-z-]+\s*:\s*[^:\s]/i.test(s)) return true; // CSS property: value
  if (/\.(html|css|js|aspx|master|cs|pdf|png|jpg)\b/i.test(s)) return true;
  if (/(::|=>|\/\/|\/\*|!important)/i.test(s)) return true;
  return false;
}

/**
 * Renders Arabic prose with clean RTL/LTR BiDi isolation:
 * - Strips any stray unmatched backticks so literal ` never appears visibly.
 * - Actual code syntax renders as a compact soft inline code chip.
 * - Regular English terms render smoothly inline (no box borders!) wrapped in <bdi dir="ltr">.
 * - **bold** segments render as <strong>.
 */
export function RichText({ text }: { text: string }) {
  // Normalize balanced `...` and **...**, then strip any leftover stray backticks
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

        // Remove any stray unmatched backticks from plain prose
        const cleaned = part.replace(/`/g, '');
        if (!cleaned) return null;

        // Wrap bare English runs in <bdi dir="ltr" class="en-term"> for smooth RTL alignment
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
