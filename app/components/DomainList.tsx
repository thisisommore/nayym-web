'use client';

import { useState } from 'react';
import { fetchDomains } from '../lib/actions';

export function DomainList({ initialDomains }: { initialDomains: string[] }) {
  const [domains, setDomains] = useState(initialDomains);
  const [skip, setSkip] = useState(initialDomains.length);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialDomains.length === 20);

  const loadMore = async () => {
    setLoading(true);
    try {
      const newDomains = await fetchDomains(skip, 20);
      setDomains((prev) => [...prev, ...newDomains]);
      setSkip((prev) => prev + newDomains.length);
      setHasMore(newDomains.length === 20);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  if (domains.length === 0) {
    return (
      <p className="text-center py-12" style={{ color: 'var(--fg-3)', fontSize: '13px' }}>
        No skills published yet.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {domains.map((name) => {
        const slug = name.replace(/\.eth$/i, '');
        return (
          <a
            key={name}
            href={`/${slug}`}
            className="group flex items-center gap-4 rounded-lg px-4 py-3 no-underline transition-all"
            style={{
              border: '1px solid var(--line)',
              background: 'var(--bg-elev)',
              color: 'var(--fg)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--line-strong)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'var(--bg-elev-2)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--line)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'var(--bg-elev)';
            }}
          >
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-medium"
              style={{ background: 'var(--bg-elev-2)', color: 'var(--fg-2)' }}
            >
              {name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-[14px] font-medium truncate" style={{ color: 'var(--fg)' }}>
                {name}
              </p>
              <p className="text-[11px] truncate" style={{ color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}>
                Browse skills
              </p>
            </div>
            <svg
              className="ml-auto w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1"
              style={{ color: 'var(--fg-4)' }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        );
      })}
      {hasMore && (
        <div className="flex justify-center pt-3">
          <button
            onClick={loadMore}
            disabled={loading}
            className="h-10 px-6 rounded-[10px] text-[13px] font-medium cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              border: '1px solid var(--line)',
              background: 'var(--bg-elev)',
              color: 'var(--fg-2)',
            }}
            onMouseEnter={(e) => {
              if (!loading) (e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-elev-2)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-elev)';
            }}
          >
            {loading ? 'Loading...' : 'Load More'}
          </button>
        </div>
      )}
    </div>
  );
}
