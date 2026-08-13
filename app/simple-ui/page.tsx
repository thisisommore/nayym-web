import { WipBanner } from '../components/WipBanner';
import { ThemeToggle } from '../components/ThemeToggle';

export default function SimpleUiPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      <WipBanner />
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <p
          className="m-0 text-center"
          style={{ color: 'var(--fg-3)', fontSize: '14px', maxWidth: '40ch', lineHeight: 1.55 }}
        >
          Simple UI area — work in progress.
        </p>
      </main>
      <div className="flex justify-center pb-8">
        <ThemeToggle />
      </div>
    </div>
  );
}
