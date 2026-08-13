'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark' | 'system';

function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function ThemeToggle() {
  const mounted = useMounted();
  const [theme, setTheme] = useState<Theme>('system');
  const [readSaved, setReadSaved] = useState(false);
  if (mounted && !readSaved) {
    setReadSaved(true);
    const saved = localStorage.getItem('nayym-theme') as Theme | null;
    if (saved) setTheme(saved);
  }

  useEffect(() => {
    const root = document.documentElement;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');

    const apply = () => {
      const effective = theme === 'system' ? (mql.matches ? 'dark' : 'light') : theme;
      root.setAttribute('data-theme', effective);
    };

    apply();
    mql.addEventListener('change', apply);
    return () => mql.removeEventListener('change', apply);
  }, [theme]);

  const change = (v: Theme) => {
    setTheme(v);
    localStorage.setItem('nayym-theme', v);
  };

  if (!mounted) {
    return (
      <div className="inline-flex items-center gap-0.5 rounded-full p-[3px]" style={{ border: '1px solid var(--line)', background: 'var(--bg)' }}>
        <span className="w-[26px] h-[26px] rounded-full" />
        <span className="w-[26px] h-[26px] rounded-full" />
        <span className="w-[26px] h-[26px] rounded-full" />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-0.5 rounded-full p-[3px]" style={{ border: '1px solid var(--line)', background: 'var(--bg)' }}>
      {(['light', 'system', 'dark'] as Theme[]).map((t) => (
        <button
          key={t}
          onClick={() => change(t)}
          className="w-[26px] h-[26px] rounded-full flex items-center justify-center transition-all cursor-pointer"
          style={{
            color: theme === t ? 'var(--bg)' : 'var(--fg-3)',
            background: theme === t ? 'var(--fg)' : 'transparent',
          }}
          title={t.charAt(0).toUpperCase() + t.slice(1)}
        >
          {t === 'light' && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
          {t === 'system' && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          )}
          {t === 'dark' && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      ))}
    </div>
  );
}
