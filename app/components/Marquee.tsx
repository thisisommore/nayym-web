'use client';

import { useMemo } from 'react';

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
  const items = useMemo(() => {
    const list = domains.length > 0 ? domains : ['neko.eth', 'smartagent.eth'];
    // duplicate for seamless loop
    return [...list, ...list];
  }, [domains]);

  if (items.length === 0) return null;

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
        className="flex gap-3.5"
        style={{
          width: 'max-content',
          animation: 'marquee-scroll 40s linear infinite',
        }}
      >
        {items.map((domain, i) => {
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
