'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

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

interface MarqueeProps {
  domains: string[];
  compact?: boolean;
}

export function Marquee({ domains, compact }: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(2);
  const hasMeasured = useRef(false);

  const baseList = useMemo(() => {
    return domains.length > 0 ? domains : ['neko.eth', 'smartagent.eth'];
  }, [domains]);

  // Reset measurement when domains change
  useEffect(() => {
    hasMeasured.current = false;
  }, [domains.length]);

  // Measure content width and calculate needed copies
  useEffect(() => {
    if (hasMeasured.current) return;
    const el = containerRef.current;
    if (!el) return;

    const totalWidth = el.scrollWidth;
    const oneCopyWidth = totalWidth / copies;
    const viewportWidth = window.innerWidth;

    // We need enough copies so one copy spans at least the viewport.
    // Then we add one more duplicate for seamless looping.
    const needed = Math.max(2, Math.ceil(viewportWidth / oneCopyWidth) + 1);

    if (needed !== copies) {
      setCopies(needed);
    } else {
      hasMeasured.current = true;
    }
  }, [copies]);

  const allItems = useMemo(() => {
    return Array.from({ length: copies }, () => baseList).flat();
  }, [baseList, copies]);

  if (allItems.length === 0) return null;

  // With N copies, animate from 0 to -(N-1)/N * 100%
  const translatePct = -((copies - 1) / copies) * 100;
  const duration = Math.max(20, allItems.length * 2.5); // scale speed with item count

  return (
    <div
      className="relative overflow-hidden"
      style={{
        borderTop: compact ? undefined : '1px solid var(--line)',
        borderBottom: compact ? undefined : '1px solid var(--line)',
        padding: compact ? '4px 0' : '16px 0',
        WebkitMaskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
        maskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
      }}
    >
      <div
        ref={containerRef}
        className="flex gap-3.5"
        style={{
          width: 'max-content',
          animation: `marquee-scroll ${duration}s linear infinite`,
          ['--marquee-translate' as string]: `${translatePct}%`,
        }}
      >
        {allItems.map((domain, i) => {
          const [c1, c2] = pal(domain);
          const slug = domain.replace(/\.eth$/, '');
          return (
            <a
              key={`${domain}-${i}`}
              href={`/${slug}`}
              className="inline-flex items-center gap-2 no-underline transition-colors"
              style={{
                padding: '5px 12px',
                border: '1px solid var(--line)',
                borderRadius: '999px',
                fontFamily: 'var(--font-mono)',
                fontSize: '12.5px',
                color: 'var(--fg-2)',
                background: 'var(--bg-elev)',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--line-strong)';
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--fg)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--line)';
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--fg-2)';
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
              />
              {domain}
              <span style={{ color: 'var(--fg-4)' }}>·</span>
              <span style={{ color: 'var(--fg-4)', fontSize: '11px' }}>browse</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
