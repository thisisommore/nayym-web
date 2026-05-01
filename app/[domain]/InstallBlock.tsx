'use client';

import { useState } from 'react';

export function InstallBlock({ domain }: { domain: string }) {
  const cmd = `nayym install ${domain}`;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div
      className="flex items-center justify-between gap-4 px-4 py-3 rounded-[10px]"
      style={{
        background: 'var(--bg-sunken)',
        border: '1px solid var(--line)',
        fontFamily: 'var(--font-mono)',
        fontSize: '13px',
      }}
    >
      <code className="flex items-center gap-2 min-w-0">
        <span style={{ color: '#9bc08a', fontWeight: 500 }}>$</span>
        <span className="truncate" style={{ color: 'var(--fg)' }}>{cmd}</span>
      </code>
      <button
        onClick={handleCopy}
        className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md cursor-pointer transition-all duration-150"
        style={{
          fontSize: '11px',
          background: copied ? 'rgba(107,143,94,0.12)' : 'var(--bg-elev-2)',
          color: copied ? '#6b8f5e' : 'var(--fg-3)',
          border: '1px solid var(--line)',
        }}
        onMouseEnter={(e) => {
          if (!copied) (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--line-strong)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--line)';
        }}
      >
        {copied ? (
          <>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <span style={{ fontWeight: 500 }}>Copied</span>
          </>
        ) : (
          <>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
