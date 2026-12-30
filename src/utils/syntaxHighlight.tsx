import React from 'react';

interface Token {
  type: 'plain' | 'comment' | 'tag' | 'attr' | 'string' | 'keyword' | 'prop' | 'number';
  value: string;
}

function tokenizeHtml(code: string): Token[] {
  const tokens: Token[] = [];
  const regex =
    /(<!--[\s\S]*?-->)|(<%@[\s\S]*?%>)|(<\/?[a-zA-Z][a-zA-Z0-9:-]*)|(\/?>)|("[^"]*"|'[^']*')|(\b[a-zA-Z-]+(?==))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', value: code.slice(lastIndex, match.index) });
    }
    if (match[1]) {
      tokens.push({ type: 'comment', value: match[1] });
    } else if (match[2]) {
      tokens.push({ type: 'keyword', value: match[2] });
    } else if (match[3] || match[4]) {
      tokens.push({ type: 'tag', value: match[3] || match[4] });
    } else if (match[5]) {
      tokens.push({ type: 'string', value: match[5] });
    } else if (match[6]) {
      tokens.push({ type: 'attr', value: match[6] });
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < code.length) {
    tokens.push({ type: 'plain', value: code.slice(lastIndex) });
  }
  return tokens;
}

function tokenizeCss(code: string): Token[] {
  const tokens: Token[] = [];
  const regex =
    /(\/\*[\s\S]*?\*\/)|("[^"]*"|'[^']*')|([.#]?[a-zA-Z_-][a-zA-Z0-9_-]*(?=\s*\{))|([a-zA-Z-]+(?=\s*:))|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|%|em|rem|vh|vw|s)?\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', value: code.slice(lastIndex, match.index) });
    }
    if (match[1]) {
      tokens.push({ type: 'comment', value: match[1] });
    } else if (match[2]) {
      tokens.push({ type: 'string', value: match[2] });
    } else if (match[3]) {
      tokens.push({ type: 'tag', value: match[3] });
    } else if (match[4]) {
      tokens.push({ type: 'prop', value: match[4] });
    } else if (match[5]) {
      tokens.push({ type: 'number', value: match[5] });
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < code.length) {
    tokens.push({ type: 'plain', value: code.slice(lastIndex) });
  }
  return tokens;
}

function tokenizeCSharp(code: string): Token[] {
  const tokens: Token[] = [];
  const regex =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("[^"]*")|(\b(?:using|protected|public|private|void|int|string|bool|if|else|for|new|true|false|out|object|var|return|class)\b)|(\b(?:HtmlTable|HtmlTableRow|HtmlTableCell|EventArgs|ServerValidateEventArgs)\b)|(\b\d+\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', value: code.slice(lastIndex, match.index) });
    }
    if (match[1]) {
      tokens.push({ type: 'comment', value: match[1] });
    } else if (match[2]) {
      tokens.push({ type: 'string', value: match[2] });
    } else if (match[3]) {
      tokens.push({ type: 'keyword', value: match[3] });
    } else if (match[4]) {
      tokens.push({ type: 'prop', value: match[4] });
    } else if (match[5]) {
      tokens.push({ type: 'number', value: match[5] });
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < code.length) {
    tokens.push({ type: 'plain', value: code.slice(lastIndex) });
  }
  return tokens;
}

export function HighlightedCode({ code, lang }: { code: string; lang: string }) {
  const lower = lang.toLowerCase();
  const tokens =
    lower === 'css'
      ? tokenizeCss(code)
      : lower === 'csharp' || lower === 'c#' || lower === 'cs'
        ? tokenizeCSharp(code)
        : tokenizeHtml(code);

  return (
    <code>
      {tokens.map((tok, i) =>
        tok.type === 'plain' ? (
          <React.Fragment key={i}>{tok.value}</React.Fragment>
        ) : (
          <span key={i} className={`tok-${tok.type}`}>
            {tok.value}
          </span>
        )
      )}
    </code>
  );
}
