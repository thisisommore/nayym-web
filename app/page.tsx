import { fetchDomains } from './lib/actions';
import { SearchForm } from './components/SearchForm';
import { DomainList } from './components/DomainList';

export default async function Home() {
  const initialDomains = await fetchDomains(0, 20);

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-zinc-950">
      <main className="flex flex-col w-full max-w-3xl px-6 py-16 gap-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            ENS Skill Store
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Browse skills published on ENS domains
          </p>
          <SearchForm />
        </div>

        <div>
          <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-4">
            Published Skills
          </h2>
          <DomainList initialDomains={initialDomains} />
        </div>
      </main>
    </div>
  );
}
