import Link from 'next/link';
import { fetchDomainsWithMetadata } from '../lib/actions';
import { ExploreList } from '../components/ExploreList';
import { ThemeToggle } from '../components/ThemeToggle';

export const dynamic = 'force-dynamic';

export default async function ExplorePage() {
  const initialDomains = await fetchDomainsWithMetadata(0, 20);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* Main */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10" style={{ paddingBottom: '100px' }}>
        {/* Head */}
        <div className="mb-8">
          <div
            className="mb-4 flex items-center gap-2"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg-4)', letterSpacing: '0.04em' }}
          >
            <Link href="/" className="no-underline transition-colors hover:text-[var(--fg)]" style={{ color: 'var(--fg-4)' }}>
              nayym
            </Link>
            <span>/</span>
            <span>explore</span>
          </div>
          <h1
            className="m-0 mb-2"
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'clamp(32px, 4vw, 48px)',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: 'var(--fg)',
            }}
          >
            Published skills
          </h1>
          <p className="m-0" style={{ color: 'var(--fg-3)', fontSize: '14px', maxWidth: '60ch', lineHeight: 1.55 }}>
            ENS domains with a{' '}
            <span className="font-mono" style={{ color: '#9bc08a' }}>
              skill.cid
            </span>{' '}
            text record. Indexed by The Graph, content served from IPFS.
          </p>
        </div>

        <ExploreList initialDomains={initialDomains} />
      </main>

      {/* Bottom theme toggle */}
      <div className="flex justify-center pb-8">
        <ThemeToggle />
      </div>
    </div>
  );
}
