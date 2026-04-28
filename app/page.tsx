'use client';

import { useEffect, useState } from 'react';

export default function LandingPage() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => setTheme(mql.matches ? 'dark' : 'light');
    apply();
    mql.addEventListener('change', apply);
    return () => mql.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div
      className="min-h-screen grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]"
      style={{ background: 'var(--bg)' }}
    >
      {/* LEFT */}
      <div
        className="flex flex-col justify-between px-8 py-10 lg:px-14 lg:py-12 relative overflow-hidden"
        style={{ borderRight: '1px solid var(--line)' }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{
              background: 'linear-gradient(135deg, #8ba57d 0%, #6b8f5e 100%)',
              boxShadow: '0 0 12px rgba(139, 165, 125, 0.35)',
            }}
          />
          <span
            className="text-[22px] tracking-tight"
            style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}
          >
            naym
          </span>
          <span
            className="ml-1 px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider"
            style={{
              fontFamily: 'var(--font-mono)',
              color: 'var(--fg-3)',
              border: '1px solid var(--line)',
            }}
          >
            Skill Store
          </span>
        </div>

        <div className="flex flex-col gap-7 max-w-[560px] mt-16 lg:mt-0">
          <h1
            className="m-0"
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'clamp(44px, 5.2vw, 76px)',
              lineHeight: 0.98,
              letterSpacing: '-0.025em',
              color: 'var(--fg)',
            }}
          >
            A skill store
            <br />
            for the <em style={{ color: '#9bc08a', textShadow: '0 0 24px rgba(155,192,138,0.35)' }}>open</em> web.
          </h1>

          <p
            className="m-0 max-w-[460px]"
            style={{
              color: 'var(--fg-2)',
              fontSize: '15px',
              lineHeight: 1.55,
            }}
          >
            Publish your agent skills to ENS domains. Anyone can browse, inspect, and install them - no registry, no gatekeepers, just on-chain pointers and IPFS content.
          </p>

          <div
            className="grid grid-cols-2 gap-0 mt-2"
            style={{ borderTop: '1px solid var(--line)' }}
          >
            {[
              { n: '01', t: 'ENS-native.', d: 'Skills are anchored to human-readable names.' },
              { n: '02', t: 'IPFS-backed.', d: 'Content is content-addressed and resilient.' },
              { n: '03', t: 'Metadata-rich.', d: 'Description, author, version in text records.' },
              { n: '04', t: 'Open protocol.', d: 'Anyone can publish or install via CLI.' },
            ].map((p) => (
              <div
                key={p.n}
                className="flex flex-col gap-1 py-4"
                style={{
                  borderRight: p.n === '01' || p.n === '03' ? '1px solid var(--line)' : undefined,
                  paddingRight: p.n === '01' || p.n === '03' ? '20px' : '0',
                  paddingLeft: p.n === '02' || p.n === '04' ? '20px' : '0',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--fg-3)' }}>
                  {p.n}
                </span>
                <span style={{ fontSize: '13px', color: 'var(--fg)', fontWeight: 450 }}>{p.t}</span>
                <span style={{ fontSize: '12px', color: 'var(--fg-3)', lineHeight: 1.4 }}>{p.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="flex justify-between items-end mt-12 lg:mt-0"
          style={{ fontSize: '11px', color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}
        >
          <span>naym.eth</span>
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="px-2 py-1 rounded cursor-pointer"
            style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex flex-col px-8 py-10 lg:px-14 lg:py-12 relative">
        <div
          className="flex justify-between items-center pb-5"
          style={{ borderBottom: '1px solid var(--line)' }}
        >
          <span className="caps">Get Started</span>
          <span className="inline-flex items-center gap-2" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--fg-2)' }}>
            <span className="relative w-1.5 h-1.5 rounded-full" style={{ background: 'var(--fg)' }}>
              <span
                className="absolute inset-[-3px] rounded-full border"
                style={{ borderColor: 'var(--fg)', opacity: 0.3, animation: 'pulse 2s ease-out infinite' }}
              />
            </span>
            Sepolia online
          </span>
        </div>

        <div className="py-8">
          <h2
            className="m-0 mb-1.5"
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: '32px',
              letterSpacing: '-0.02em',
              color: 'var(--fg)',
            }}
          >
            Start exploring.
          </h2>
          <p className="m-0" style={{ color: 'var(--fg-3)', fontSize: '13px' }}>
            Browse published skills or install the CLI to publish your own.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <a
            href="/explore"
            className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 rounded-[10px] border text-[15px] font-medium tracking-tight no-underline transition-all hover:-translate-y-0.5"
            style={{
              borderColor: 'var(--line)',
              background: 'var(--bg-elev)',
              color: 'var(--fg)',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            Explore Skills
          </a>

          <a
            href="https://gitlab.com/cc123max/naym"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 rounded-[10px] border text-[15px] font-medium tracking-tight no-underline transition-all hover:-translate-y-0.5"
            style={{
              borderColor: 'var(--line)',
              background: 'var(--bg-elev)',
              color: 'var(--fg)',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CLI
          </a>
        </div>

        <div className="mt-auto pt-6" style={{ borderTop: '1px solid var(--line)' }}>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium"
              style={{ background: 'var(--bg-elev-2)', color: 'var(--fg-2)' }}
            >
              N
            </div>
            <div>
              <p className="m-0 text-[13px] font-medium" style={{ color: 'var(--fg)' }}>
                neko.eth
              </p>
              <p className="m-0 text-[11px]" style={{ color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}>
                1 skill published
              </p>
            </div>
            <a
              href="/neko"
              className="ml-auto inline-flex items-center gap-1 text-[11px] no-underline px-3 py-1.5 rounded-full transition-colors"
              style={{
                fontFamily: 'var(--font-mono)',
                color: 'var(--fg-2)',
                border: '1px solid var(--line)',
                background: 'var(--bg-elev)',
              }}
            >
              View
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes pulse {
          0% { transform: scale(0.8); opacity: 0.4; }
          100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
