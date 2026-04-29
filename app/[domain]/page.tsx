import type { Metadata } from 'next';
import { getSkillMetadata, type SkillMetadata } from '../lib/ens';
import { downloadAndParseTar, buildTree, type TreeNode } from '../lib/ipfs';
import { SkillBrowser } from './SkillBrowser';
import { CopyButton, CopyTextButton } from './CopyButton';
import { ThemeToggle } from '../components/ThemeToggle';

function normalizeDomain(domain: string): string {
  if (!domain.includes('.')) {
    return `${domain}.eth`;
  }
  return domain;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ domain: string }>;
}): Promise<Metadata> {
  const { domain } = await params;
  const ensDomain = normalizeDomain(domain);
  let title = `${ensDomain} skill`;
  let description = `Browse skills published on ${ensDomain}`;

  try {
    const metadata = await getSkillMetadata(ensDomain);
    if (metadata?.description) {
      description = metadata.description;
    }
  } catch {
    // ignore
  }

  return { title, description };
}

/* ─── Stats Card ─── */

function StatCard({
  icon,
  label,
  value,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-[10px] transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: 'var(--bg-elev)',
        border: '1px solid var(--line)',
        boxShadow: 'var(--shadow)',
      }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: 'var(--bg-elev-2)' }}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-[10px] caps mb-0.5">{label}</div>
        {value ? (
          <div className="text-[13px] font-medium truncate" style={{ color: 'var(--fg)' }}>
            {value}
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}

/* ─── Install Terminal ─── */

function InstallTerminal({ domain }: { domain: string }) {
  const cmd = `naym install ${domain}`;
  return (
    <div className="install-terminal">
      <div className="install-terminal-header">
        <span className="install-terminal-dot" style={{ background: '#ef5350' }} />
        <span className="install-terminal-dot" style={{ background: '#ffca28' }} />
        <span className="install-terminal-dot" style={{ background: '#66bb6a' }} />
        <span className="ml-2 text-[10px]" style={{ color: 'var(--fg-4)' }}>zsh</span>
      </div>
      <div className="install-terminal-body">
        <code className="flex items-center gap-2" style={{ color: 'var(--fg-2)' }}>
          <span style={{ color: '#9bc08a', fontWeight: 500 }}>$</span>
          <span style={{ color: 'var(--fg)' }}>{cmd}</span>
        </code>
        <CopyTextButton text={cmd} label="Copy" />
      </div>
    </div>
  );
}

/* ─── Domain Avatar ─── */

function DomainAvatar({ domain }: { domain: string }) {
  const initial = domain.charAt(0).toUpperCase();
  const hue = domain.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;
  return (
    <div
      className="w-16 h-16 rounded-[14px] flex items-center justify-center text-xl font-semibold shrink-0"
      style={{
        background: `linear-gradient(135deg, hsl(${hue}, 50%, 55%) 0%, hsl(${hue}, 45%, 40%) 100%)`,
        color: '#fff',
        boxShadow: `0 4px 16px hsla(${hue}, 50%, 40%, 0.25)`,
      }}
    >
      {initial}
    </div>
  );
}

/* ─── Main Page ─── */

export default async function DomainPage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const { domain } = await params;
  const ensDomain = normalizeDomain(domain);
  const baseDomain = ensDomain.replace(/\.eth$/, '');

  let metadata: SkillMetadata | null = null;
  let tree: TreeNode[] = [];
  let error: string | null = null;

  try {
    metadata = await getSkillMetadata(ensDomain);
    if (!metadata?.cid) {
      error = `No skill.cid text record found for ${ensDomain}`;
    } else {
      const files = await downloadAndParseTar(metadata.cid);
      tree = buildTree(files);
      if (tree.length === 0) {
        error = 'No files found in the skill archive.';
      }
    }
  } catch (err) {
    error = err instanceof Error ? err.message : 'Unknown error';
  }

  const cid = metadata?.cid;
  const hasData = cid && tree.length > 0;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* Header */}
      <header
        className="flex items-center justify-between px-6 py-4 lg:px-14"
        style={{ borderBottom: '1px solid var(--line)' }}
      >
        <a
          href="/"
          className="flex items-center gap-2.5 no-underline"
          style={{ color: 'var(--fg)' }}
        >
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
        </a>
        <div className="flex items-center gap-3">
          <a
            href="/explore"
            className="caps no-underline transition-colors hover:text-[var(--fg)]"
            style={{ color: 'var(--fg-3)' }}
          >
            Explore
          </a>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero */}
      <section className="hero-gradient relative">
        <div className="max-w-6xl mx-auto w-full px-6 lg:px-14 pt-10 pb-8">
          <div className="flex items-start gap-5 animate-fade-in-up">
            <DomainAvatar domain={baseDomain} />
            <div className="flex-1 min-w-0">
              {/* Domain name */}
              <h1 className="m-0 flex items-baseline gap-1 flex-wrap">
                <span
                  className="animate-fade-in-up"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 400,
                    fontSize: 'clamp(36px, 4.5vw, 56px)',
                    lineHeight: 1.1,
                    letterSpacing: '-0.03em',
                    color: 'var(--fg)',
                  }}
                >
                  {baseDomain}
                </span>
                <span
                  className="animate-fade-in-up delay-100"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 400,
                    fontSize: 'clamp(28px, 3.5vw, 44px)',
                    lineHeight: 1.1,
                    color: 'var(--fg-3)',
                  }}
                >
                  .eth
                </span>
              </h1>

              {/* Metadata pills */}
              <div className="flex items-center gap-2 mt-3 flex-wrap animate-fade-in-up delay-200">
                {metadata?.version ? (
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium"
                    style={{ background: 'var(--bg-elev-2)', color: 'var(--fg-3)', border: '1px solid var(--line)' }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2v20M2 12h20" />
                    </svg>
                    v{metadata.version}
                  </span>
                ) : null}
                {metadata?.type ? (
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium"
                    style={{ background: 'var(--bg-elev-2)', color: 'var(--fg-3)', border: '1px solid var(--line)' }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {metadata.type === 'group' ? (
                        <>
                          <rect x="3" y="3" width="7" height="7" rx="1" />
                          <rect x="14" y="3" width="7" height="7" rx="1" />
                          <rect x="14" y="14" width="7" height="7" rx="1" />
                          <rect x="3" y="14" width="7" height="7" rx="1" />
                        </>
                      ) : (
                        <>
                          <rect x="3" y="3" width="18" height="18" rx="2" />
                          <path d="M3 9h18" />
                        </>
                      )}
                    </svg>
                    {metadata.type}
                  </span>
                ) : null}
                {metadata?.author ? (
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium"
                    style={{ background: 'var(--bg-elev-2)', color: 'var(--fg-3)', border: '1px solid var(--line)' }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    {metadata.author}
                  </span>
                ) : null}
              </div>

              {/* Description */}
              {metadata?.description ? (
                <p
                  className="m-0 mt-3 max-w-[560px] animate-fade-in-up delay-300"
                  style={{ color: 'var(--fg-2)', fontSize: '15px', lineHeight: 1.55 }}
                >
                  {metadata.description}
                </p>
              ) : null}

              {/* Install terminal */}
              <div className="mt-6 max-w-[480px] animate-fade-in-up delay-400">
                <InstallTerminal domain={ensDomain} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Ribbon */}
      {metadata && (
        <section
          className="animate-fade-in-up delay-500"
          style={{ borderBottom: '1px solid var(--line)', background: 'var(--bg-elev)' }}
        >
          <div className="max-w-6xl mx-auto w-full px-6 lg:px-14 py-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatCard
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--fg-3)' }}>
                    <path d="M12 2v20M2 12h20" />
                  </svg>
                }
                label="Version"
                value={metadata.version || '—'}
              />
              <StatCard
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--fg-3)' }}>
                    {metadata.type === 'group' ? (
                      <>
                        <rect x="3" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="14" width="7" height="7" rx="1" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                      </>
                    ) : (
                      <>
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <path d="M3 9h18" />
                      </>
                    )}
                  </svg>
                }
                label="Type"
                value={metadata.type || '—'}
              />
              <StatCard
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--fg-3)' }}>
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                }
                label="Author"
                value={metadata.author || '—'}
              />
              <StatCard
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--fg-3)' }}>
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18M9 21V9" />
                  </svg>
                }
                label="CID"
              >
                {cid ? <CopyButton text={cid} /> : <span style={{ color: 'var(--fg-4)' }}>—</span>}
              </StatCard>
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 lg:px-14 py-6">
        {error && !hasData ? (
          <div
            className="flex flex-col items-center justify-center py-24 text-center rounded-[12px] animate-scale-in"
            style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}
          >
            <div
              className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
              style={{ background: 'var(--bg-elev-2)', border: '1px solid var(--line)' }}
            >
              <svg className="w-7 h-7" style={{ color: 'var(--fg-4)' }} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
            </div>
            <p
              className="text-[22px] mb-2"
              style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--fg)' }}
            >
              No skills found
            </p>
            <p style={{ color: 'var(--fg-3)', fontSize: '13px' }}>{error}</p>
          </div>
        ) : hasData ? (
          <SkillBrowser tree={tree} cid={cid!} />
        ) : (
          <div className="flex items-center justify-center py-24" style={{ color: 'var(--fg-3)' }}>
            Loading...
          </div>
        )}
      </main>
    </div>
  );
}
