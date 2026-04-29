import type { Metadata } from 'next';
import { getSkillMetadata, type SkillMetadata } from '../lib/ens';
import { downloadAndParseTar, buildTree, type TreeNode } from '../lib/ipfs';
import { InstallBlock } from './InstallBlock';
import { DetailTabs } from './DetailTabs';
import { EnsAvatar } from '../components/EnsAvatar';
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

export default async function DomainPage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const { domain } = await params;
  const ensDomain = normalizeDomain(domain);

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
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10" style={{ paddingBottom: '60px' }}>
        {/* Back link */}
        <a
          href="/explore"
          className="inline-flex items-center gap-2 no-underline transition-colors mb-6"
          style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg-3)' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          back to all skills
        </a>

        {/* Title + Install row */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5 mb-5">
          {/* Left: avatar + title */}
          <div className="flex items-center gap-4 flex-wrap">
            <EnsAvatar name={ensDomain} size={56} />
            <div>
              <h1
                className="m-0"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  fontSize: 'clamp(26px, 3vw, 40px)',
                  letterSpacing: '-0.02em',
                  color: 'var(--fg)',
                }}
              >
                {ensDomain}
              </h1>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                {metadata?.type && (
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
                    {metadata.type}
                  </span>
                )}
                {metadata?.version && (
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px]"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      background: 'var(--bg-elev-2)',
                      color: 'var(--fg-3)',
                      border: '1px solid var(--line)',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#9bc08a' }} />
                    v{metadata.version}
                  </span>
                )}
                {metadata?.author && (
                  <span className="text-[13px]" style={{ color: 'var(--fg-3)' }}>
                    by {metadata.author}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: install command */}
          {hasData && (
            <div className="lg:max-w-[380px] w-full shrink-0">
              <InstallBlock domain={ensDomain} />
              <p className="m-0 mt-2" style={{ fontSize: '12px', color: 'var(--fg-3)', lineHeight: 1.5, fontFamily: 'var(--font-mono)' }}>
                Resolves ENS, downloads from IPFS, extracts to <span style={{ color: 'var(--fg)' }}>~/.agents/skills/</span>
              </p>
            </div>
          )}
        </div>

        {/* Description */}
        {metadata?.description && (
          <p className="m-0 mb-8" style={{ color: 'var(--fg-2)', fontSize: '15px', maxWidth: '64ch', lineHeight: 1.6 }}>
            {metadata.description}
          </p>
        )}

        {error && !hasData ? (
          <div
            className="flex flex-col items-center justify-center py-24 text-center rounded-[12px]"
            style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}
          >
            <p
              className="text-[22px] mb-2"
              style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--fg)' }}
            >
              No skills found
            </p>
            <p style={{ color: 'var(--fg-3)', fontSize: '13px' }}>{error}</p>
          </div>
        ) : hasData ? (
          <div className="flex flex-col gap-6">
            {/* Full-width tabs */}
            <DetailTabs tree={tree} cid={cid!} metadata={metadata!} />

            {/* Metadata footer */}
            <div
              className="flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3 rounded-[10px]"
              style={{
                border: '1px solid var(--line)',
                background: 'var(--bg-elev)',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
              }}
            >
              <span style={{ color: 'var(--fg-3)' }}>
                <span style={{ color: 'var(--fg-4)' }}>Network</span>{' '}
                <span style={{ color: 'var(--fg)' }}>Sepolia</span>
              </span>
              <span style={{ color: 'var(--line)' }}>|</span>
              <span className="truncate" style={{ color: 'var(--fg-3)', maxWidth: '320px' }}>
                <span style={{ color: 'var(--fg-4)' }}>CID</span>{' '}
                <span style={{ color: 'var(--fg)' }}>{cid}</span>
              </span>
              <span style={{ color: 'var(--line)' }}>|</span>
              <span className="flex items-center gap-2" style={{ color: 'var(--fg-3)' }}>
                <span style={{ color: 'var(--fg-4)' }}>Gateways</span>
                <span className="flex items-center gap-1.5">
                  {['lighthouse', 'ipfs', 'dweb', 'w3s'].map((g) => (
                    <span key={g} className="inline-flex items-center gap-1" style={{ color: 'var(--fg)' }}>
                      <span style={{ color: '#6b8f5e', fontSize: '10px' }}>●</span>
                      {g}
                    </span>
                  ))}
                </span>
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center py-24" style={{ color: 'var(--fg-3)' }}>
            Loading...
          </div>
        )}
      </main>

      {/* Bottom theme toggle */}
      <div className="flex justify-center pb-8">
        <ThemeToggle />
      </div>
    </div>
  );
}
