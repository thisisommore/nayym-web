'use client';

import { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { fetchDomainsWithMetadata } from '../lib/actions';
import type { DomainWithMetadata } from '../lib/actions';

const PALETTES = [
  ['#8ba57d', '#6b8f5e'],
  ['#5298ff', '#8b5cf6'],
  ['#22d3a4', '#3b82f6'],
  ['#f59e0b', '#ef4444'],
  ['#a78bfa', '#ec4899'],
  ['#10b981', '#06b6d4'],
  ['#f472b6', '#8b5cf6'],
  ['#fb923c', '#dc2626'],
  ['#60a5fa', '#a78bfa'],
];

function pal(name: string): [string, string] {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return PALETTES[h % PALETTES.length] as [string, string];
}

interface ExploreListProps {
  initialDomains: DomainWithMetadata[];
}

type SortMode = 'recent' | 'name';
type FilterType = 'all' | 'group' | 'single';

export function ExploreList({ initialDomains }: ExploreListProps) {
  const [domains, setDomains] = useState<DomainWithMetadata[]>(initialDomains);
  const [skip, setSkip] = useState(initialDomains.length);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialDomains.length === 20);
  const [q, setQ] = useState('');
  const [type, setType] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortMode>('recent');

  const loadMore = useCallback(async () => {
    setLoading(true);
    try {
      const newDomains = await fetchDomainsWithMetadata(skip, 20);
      setDomains((prev) => [...prev, ...newDomains]);
      setSkip((prev) => prev + newDomains.length);
      setHasMore(newDomains.length === 20);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, [skip]);

  const filtered = useMemo(() => {
    let arr = domains.filter((s) => {
      const matchesQ =
        !q ||
        s.domain.toLowerCase().includes(q.toLowerCase()) ||
        (s.metadata.description || '').toLowerCase().includes(q.toLowerCase()) ||
        (s.metadata.author || '').toLowerCase().includes(q.toLowerCase());
      const matchesType = type === 'all' || s.metadata.type === type;
      return matchesQ && matchesType;
    });
    if (sort === 'name') {
      arr = arr.sort((a, b) => a.domain.localeCompare(b.domain));
    }
    return arr;
  }, [domains, q, type, sort]);

  const empty = filtered.length === 0 && !loading;

  return (
    <>
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center gap-3 p-3.5 rounded-[12px]"
        style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}
      >
        {/* Search */}
        <div
          className="flex items-center gap-2.5 flex-1 min-w-[220px] h-9 px-3.5 rounded-lg transition-colors border border-[var(--line)] focus-within:border-[var(--fg-3)]"
          style={{ background: 'var(--bg)' }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--fg-4)', flex: 'none' }}>
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search domain, description, author..."
            className="flex-1 bg-transparent border-0 outline-none text-[13px]"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}
          />
        </div>

        {/* Type filter */}
        <div className="flex gap-0.5 p-[3px] rounded-lg" style={{ background: 'var(--bg)', border: '1px solid var(--line)' }}>
          {(['all', 'group', 'single'] as FilterType[]).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className="px-2.5 py-1.5 rounded-md text-[12px] cursor-pointer transition-colors"
              style={{
                fontFamily: 'var(--font-mono)',
                background: type === t ? 'var(--bg-elev-2)' : 'transparent',
                color: type === t ? 'var(--fg)' : 'var(--fg-3)',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortMode)}
          className="h-9 px-3 rounded-lg text-[12px] cursor-pointer outline-none"
          style={{
            fontFamily: 'var(--font-mono)',
            background: 'var(--bg)',
            border: '1px solid var(--line)',
            color: 'var(--fg)',
          }}
        >
          <option value="recent">↓ recent</option>
          <option value="name">↓ name</option>
        </select>
      </div>

      {/* Stats */}
      <div
        className="flex gap-6 mt-5 mb-3"
        style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg-3)' }}
      >
        <span>
          <b style={{ color: 'var(--fg)', fontWeight: 600 }}>{filtered.length}</b> of {domains.length} skills
        </span>
        <span>
          <b style={{ color: 'var(--fg)', fontWeight: 600 }}>sepolia</b> · chain 11155111
        </span>
      </div>

      {/* List */}
      <div
        className="rounded-[12px] overflow-hidden"
        style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}
      >
        {/* Header */}
        <div
          className="hidden md:grid items-center px-5 py-3"
          style={{
            gridTemplateColumns: '1fr 1.6fr 90px 100px',
            gap: '16px',
            borderBottom: '1px solid var(--line)',
            background: 'var(--bg-elev-2)',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--fg-4)',
          }}
        >
          <div>Domain</div>
          <div>Description</div>
          <div>Type</div>
          <div style={{ textAlign: 'right' }}>Version</div>
        </div>

        {empty ? (
          <div className="py-16 text-center">
            <p className="text-[15px] mb-1" style={{ color: 'var(--fg)' }}>
              No matches
            </p>
            <p style={{ color: 'var(--fg-3)', fontSize: '13px' }}>
              Try a different search or clear your filters.
            </p>
          </div>
        ) : (
          filtered.map((s) => {
            const [c1, c2] = pal(s.domain);
            const slug = s.domain.replace(/\.eth$/, '');
            return (
              <Link
                key={s.domain}
                href={`/${slug}`}
                className="block md:grid items-center px-5 py-3.5 no-underline transition-colors"
                style={{
                  gridTemplateColumns: '1fr 1.6fr 90px 100px',
                  gap: '16px',
                  borderBottom: '1px solid var(--line)',
                  color: 'var(--fg)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'var(--bg-elev-2)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                }}
              >
                {/* Domain */}
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-5 h-5 rounded-full shrink-0"
                    style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                  />
                  <span
                    className="text-[13.5px] font-medium truncate"
                    style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}
                  >
                    {s.domain}
                  </span>
                </div>

                {/* Description - hidden on mobile */}
                <div
                  className="hidden md:block text-[13px] truncate"
                  style={{ color: 'var(--fg-3)' }}
                  title={s.metadata.description || ''}
                >
                  {s.metadata.description || '-'}
                </div>

                {/* Type - hidden on mobile */}
                <div className="hidden md:block">
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px]"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      background: 'var(--bg-elev-2)',
                      color: 'var(--fg-3)',
                      border: '1px solid var(--line)',
                      textTransform: 'lowercase',
                    }}
                  >
                    {s.metadata.type || 'unknown'}
                  </span>
                </div>

                {/* Version - hidden on mobile */}
                <div
                  className="hidden md:block text-right text-[12px]"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-4)' }}
                >
                  v{s.metadata.version || '-'}
                </div>

                {/* Mobile meta row */}
                <div className="flex md:hidden items-center gap-2 mt-1">
                  <span
                    className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px]"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      background: 'var(--bg-elev-2)',
                      color: 'var(--fg-3)',
                      border: '1px solid var(--line)',
                      textTransform: 'lowercase',
                    }}
                  >
                    {s.metadata.type || 'unknown'}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--fg-4)' }}>
                    v{s.metadata.version || '-'}
                  </span>
                  <span className="truncate text-[12px]" style={{ color: 'var(--fg-3)' }}>
                    {s.metadata.description || '-'}
                  </span>
                </div>
              </Link>
            );
          })
        )}
      </div>

      {/* Load more */}
      {hasMore && (
        <div className="flex justify-center pt-4">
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
    </>
  );
}
