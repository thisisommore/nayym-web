import { fetchDomainsWithMetadata } from '../lib/actions';
import { ExploreList } from '../components/ExploreList';
import { ThemeToggle } from '../components/ThemeToggle';

export default async function ExplorePage() {
  const initialDomains = await fetchDomainsWithMetadata(0, 20);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* Header */}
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
          <span className="caps">Explore</span>
          <ThemeToggle />
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10" style={{ paddingBottom: '100px' }}>
        {/* Head */}
        <div className="mb-8">
          <div
            className="mb-4"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg-4)', letterSpacing: '0.04em' }}
          >
            naym / explore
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
    </div>
  );
}
