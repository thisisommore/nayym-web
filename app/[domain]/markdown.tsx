'use client';

import { useState } from 'react';

interface MarkdownProps {
  source: string;
}

function CopyCodeButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {}
      }}
      className="text-[10px] px-2 py-0.5 rounded cursor-pointer transition-all"
      style={{
        fontFamily: 'var(--font-mono)',
        background: copied ? 'rgba(107,143,94,0.15)' : 'var(--bg-elev-2)',
        color: copied ? '#6b8f5e' : 'var(--fg-3)',
        border: '1px solid var(--line)',
      }}
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

function highlightCode(code: string, lang?: string): React.ReactElement {
  const keywords = [
    'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
    'import', 'from', 'export', 'default', 'async', 'await', 'try', 'catch',
    'throw', 'new', 'class', 'extends', 'static', 'this', 'super', 'typeof',
    'interface', 'type', 'enum', 'namespace', 'module', 'declare', 'abstract',
    'public', 'private', 'protected', 'readonly', 'implements', 'yield',
    'break', 'continue', 'switch', 'case', 'default', 'do', 'finally',
    'in', 'instanceof', 'of', 'void', 'with', 'debugger',
    'def', 'print', 'len', 'range', 'True', 'False', 'None', 'self', 'lambda',
    'use', 'struct', 'impl', 'fn', 'pub', 'mut', 'match', 'ref', 'where',
    'package', 'func', 'go', 'chan', 'select', 'defer', 'panic', 'recover',
    'map', 'struct', 'goto', 'fallthrough',
  ];

  const types = [
    'string', 'number', 'boolean', 'any', 'unknown', 'never', 'void', 'null',
    'undefined', 'object', 'array', 'Promise', 'Record', 'Map', 'Set', 'Date',
    'int', 'float', 'bool', 'str', 'Vec', 'Option', 'Result', 'String',
    'int8', 'int16', 'int32', 'int64', 'uint8', 'uint16', 'uint32', 'uint64',
    'float32', 'float64', 'byte', 'rune',
  ];

  const builtins = [
    'console', 'Math', 'JSON', 'Object', 'Array', 'String', 'Number',
    'Boolean', 'Date', 'RegExp', 'Error', 'Promise', 'Set', 'Map',
    'document', 'window', 'process', 'require', 'module', 'exports',
    'global', 'fetch', 'setTimeout', 'setInterval', 'clearTimeout',
    'print', 'input', 'open', 'len', 'range', 'enumerate', 'zip',
    'fmt', 'println', 'make', 'append', 'copy', 'delete', 'close',
  ];

  const kwSet = new Set(keywords);
  const typeSet = new Set(types);
  const builtinSet = new Set(builtins);

  const lines = code.split('\n');

  return (
    <>
      {lines.map((line, i) => {
        const tokens: React.ReactElement[] = [];
        let remaining = line;
        let key = 0;

        const pushText = (text: string, className?: string) => {
          if (!text) return;
          if (className) {
            tokens.push(<span key={key++} className={className}>{text}</span>);
          } else {
            tokens.push(<span key={key++}>{text}</span>);
          }
        };

        while (remaining.length > 0) {
          // String literals
          const stringMatch = remaining.match(/^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/);
          if (stringMatch) {
            pushText(stringMatch[0], 'md-code-string');
            remaining = remaining.slice(stringMatch[0].length);
            continue;
          }

          // Comments
          const commentMatch = remaining.match(/^(\/\/.*$|#.*$)/);
          if (commentMatch) {
            pushText(commentMatch[0], 'md-code-comment');
            remaining = remaining.slice(commentMatch[0].length);
            continue;
          }

          // Numbers
          const numMatch = remaining.match(/^(\d+\.?\d*|0x[0-9a-fA-F]+|0b[01]+|0o[0-7]+)/);
          if (numMatch) {
            pushText(numMatch[0], 'md-code-number');
            remaining = remaining.slice(numMatch[0].length);
            continue;
          }

          // Identifiers / keywords
          const identMatch = remaining.match(/^[a-zA-Z_][a-zA-Z0-9_]*/);
          if (identMatch) {
            const word = identMatch[0];
            if (kwSet.has(word)) {
              pushText(word, 'md-code-keyword');
            } else if (typeSet.has(word)) {
              pushText(word, 'md-code-type');
            } else if (builtinSet.has(word)) {
              pushText(word, 'md-code-builtin');
            } else {
              pushText(word);
            }
            remaining = remaining.slice(word.length);
            continue;
          }

          // Punctuation / operators / whitespace (consume one char)
          pushText(remaining[0]);
          remaining = remaining.slice(1);
        }

        return (
          <div key={i} className="md-code-line">
            <span className="md-line-number">{i + 1}</span>
            <span className="md-line-content">{tokens}</span>
          </div>
        );
      })}
    </>
  );
}

export function MarkdownRenderer({ source }: MarkdownProps) {
  // Strip YAML frontmatter
  const body = source.replace(/^---\n[\s\S]*?\n---\n?/, '');

  const lines = body.split('\n');
  const elements: React.ReactElement[] = [];
  let i = 0;
  let key = 0;

  const nextKey = () => `md-${key++}`;

  while (i < lines.length) {
    const line = lines[i];

    // Empty line
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Code block
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      i++;
      const codeLines: string[] = [];
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      const code = codeLines.join('\n');
      elements.push(
        <div key={nextKey()} className="md-code-block">
          <div className="md-code-header">
            <span className="md-code-lang">{lang || 'text'}</span>
            <CopyCodeButton text={code} />
          </div>
          <pre className="md-code-pre">{highlightCode(code, lang)}</pre>
        </div>
      );
      continue;
    }

    // Heading
    const hMatch = line.match(/^(#{1,3})\s+(.*)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const text = parseInline(hMatch[2]);
      const levelNum = level;
      const className = `md-h${levelNum}`;
      if (levelNum === 1) {
        elements.push(<h1 key={nextKey()} className={className}>{text}</h1>);
      } else if (levelNum === 2) {
        elements.push(<h2 key={nextKey()} className={className}>{text}</h2>);
      } else {
        elements.push(<h3 key={nextKey()} className={className}>{text}</h3>);
      }
      i++;
      continue;
    }

    // Unordered list
    if (line.match(/^[-*+]\s+/)) {
      const items: React.ReactElement[] = [];
      while (i < lines.length && lines[i].match(/^[-*+]\s+/)) {
        const text = parseInline(lines[i].replace(/^[-*+]\s+/, ''));
        items.push(<li key={nextKey()} className="md-li">{text}</li>);
        i++;
      }
      elements.push(<ul key={nextKey()} className="md-ul">{items}</ul>);
      continue;
    }

    // Ordered list
    if (line.match(/^\d+\.\s+/)) {
      const items: React.ReactElement[] = [];
      while (i < lines.length && lines[i].match(/^\d+\.\s+/)) {
        const text = parseInline(lines[i].replace(/^\d+\.\s+/, ''));
        items.push(<li key={nextKey()} className="md-li">{text}</li>);
        i++;
      }
      elements.push(<ol key={nextKey()} className="md-ol">{items}</ol>);
      continue;
    }

    // Blockquote
    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <blockquote key={nextKey()} className="md-blockquote">
          {parseInline(quoteLines.join(' '))}
        </blockquote>
      );
      continue;
    }

    // Horizontal rule
    if (line.match(/^---+$/)) {
      elements.push(<hr key={nextKey()} className="md-hr" />);
      i++;
      continue;
    }

    // Paragraph
    const paraLines: string[] = [line];
      i++;
    while (i < lines.length && lines[i].trim() !== '' && !lines[i].startsWith('```') && !lines[i].match(/^(#{1,3})\s+/) && !lines[i].match(/^[-*+]\s+/) && !lines[i].match(/^\d+\.\s+/)) {
      paraLines.push(lines[i]);
      i++;
    }
    elements.push(<p key={nextKey()} className="md-p">{parseInline(paraLines.join(' '))}</p>);
  }

  return <div className="md-root">{elements}</div>;
}

function parseInline(text: string): React.ReactElement[] {
  const result: React.ReactElement[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    // Code span
    const codeMatch = remaining.match(/^`([^`]+)`/);
    if (codeMatch) {
      result.push(
        <code key={key++} className="md-inline-code">{codeMatch[1]}</code>
      );
      remaining = remaining.slice(codeMatch[0].length);
      continue;
    }

    // Bold
    const boldMatch = remaining.match(/^\*\*([^*]+)\*\*/);
    if (boldMatch) {
      result.push(<strong key={key++} className="md-strong">{parseInline(boldMatch[1])}</strong>);
      remaining = remaining.slice(boldMatch[0].length);
      continue;
    }

    // Italic
    const italicMatch = remaining.match(/^\*([^*]+)\*/);
    if (italicMatch) {
      result.push(<em key={key++} className="md-em">{italicMatch[1]}</em>);
      remaining = remaining.slice(italicMatch[0].length);
      continue;
    }

    // Link
    const linkMatch = remaining.match(/^\[([^\]]+)\]\(([^)]+)\)/);
    if (linkMatch) {
      result.push(
        <a key={key++} href={linkMatch[2]} target="_blank" rel="noopener noreferrer" className="md-link">
          {linkMatch[1]}
        </a>
      );
      remaining = remaining.slice(linkMatch[0].length);
      continue;
    }

    // Strikethrough
    const strikeMatch = remaining.match(/^~~([^~]+)~~/);
    if (strikeMatch) {
      result.push(<del key={key++} className="md-del">{strikeMatch[1]}</del>);
      remaining = remaining.slice(strikeMatch[0].length);
      continue;
    }

    // Plain text (consume until next special char)
    const nextSpecial = remaining.search(/[`\[*~]/);
    if (nextSpecial === -1) {
      result.push(<span key={key++}>{remaining}</span>);
      break;
    } else if (nextSpecial > 0) {
      result.push(<span key={key++}>{remaining.slice(0, nextSpecial)}</span>);
      remaining = remaining.slice(nextSpecial);
    } else {
      // Next char is special but didn't match any pattern — consume it as plain text
      result.push(<span key={key++}>{remaining[0]}</span>);
      remaining = remaining.slice(1);
    }
  }

  return result;
}
