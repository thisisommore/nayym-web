import type { Metadata } from 'next';
import { getSkillMetadata, type SkillMetadata } from '../lib/ens';
import { downloadAndParseTar, buildTree, type TreeNode } from '../lib/ipfs';
import { SkillBrowser } from './SkillBrowser';
import { CopyButton } from './CopyButton';
import { InstallBlock } from './InstallBlock';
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
      <header
        className="flex items-center justify-between px-8 py-5 lg:px-14"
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

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        <div className="mb-6">
          <div className="flex items-center gap-3 flex-wrap mb-2">
            <h1
              className="m-0"
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 400,
                fontSize: '32px',
                letterSpacing: '-0.02em',
                color: 'var(--fg)',
              }}
            >
              {ensDomain}
            </h1>
            {metadata?.version ? (
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                style={{ background: 'var(--bg-elev-2)', color: 'var(--fg-3)' }}
              >
                v{metadata.version}
              </span>
            ) : (
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                style={{ background: 'var(--bg-elev-2)', color: 'var(--err)' }}
              >
                no version
              </span>
            )}
            {metadata?.type ? (
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                style={{ background: 'var(--bg-elev-2)', color: 'var(--fg-3)' }}
              >
                {metadata.type}
              </span>
            ) : (
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                style={{ background: 'var(--bg-elev-2)', color: 'var(--err)' }}
              >
                no type
              </span>
            )}
            {metadata?.author && (
              <span className="text-[13px]" style={{ color: 'var(--fg-3)' }}>
                by {metadata.author}
              </span>
            )}
          </div>
          {metadata?.description && (
            <p className="m-0 mb-3" style={{ color: 'var(--fg-2)', fontSize: '14px' }}>
              {metadata.description}
            </p>
          )}
          {cid && (
            <div className="flex items-center gap-2 text-[13px]">
              <span style={{ color: 'var(--fg-3)' }}>Root Hash:</span>
              <CopyButton text={cid} />
            </div>
          )}
          <div className="mt-4 max-w-[480px]">
            <InstallBlock domain={ensDomain} />
          </div>
        </div>

        {error && !hasData ? (
          <div
            className="flex flex-col items-center justify-center py-24 text-center rounded-[10px]"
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
          <SkillBrowser tree={tree} cid={cid} />
        ) : (
          <div className="flex items-center justify-center py-24" style={{ color: 'var(--fg-3)' }}>
            Loading...
          </div>
        )}
      </main>
    </div>
  );
}
