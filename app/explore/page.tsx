import { fetchDomains } from '../lib/actions';
import { DomainList } from '../components/DomainList';
import { ThemeToggle } from '../components/ThemeToggle';

export default async function ExplorePage() {
  const initialDomains = await fetchDomains(0, 20);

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
          <span className="caps">Explore</span>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-10">
        <div className="mb-8">
          <h1
            className="m-0 mb-1"
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: '32px',
              letterSpacing: '-0.02em',
              color: 'var(--fg)',
            }}
          >
            Published Skills
          </h1>
          <p className="m-0" style={{ color: 'var(--fg-3)', fontSize: '13px' }}>
            ENS domains with skill.cid text records
          </p>
        </div>
        <DomainList initialDomains={initialDomains} />
      </main>
    </div>
  );
}
