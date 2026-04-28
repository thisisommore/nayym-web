'use client';

import { useState } from 'react';
import { fetchDomains } from '../lib/actions';

export function DomainList({ initialDomains }: { initialDomains: string[] }) {
  const [domains, setDomains] = useState(initialDomains);
  const [skip, setSkip] = useState(initialDomains.length);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialDomains.length === 20);

  const loadMore = async () => {
    setLoading(true);
    try {
      const newDomains = await fetchDomains(skip, 20);
      setDomains((prev) => [...prev, ...newDomains]);
      setSkip((prev) => prev + newDomains.length);
      setHasMore(newDomains.length === 20);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  if (domains.length === 0) {
    return (
      <p className="text-center text-zinc-500 dark:text-zinc-400 py-12">
        No skills published yet.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {domains.map((name) => {
          const slug = name.replace(/\.eth$/i, '');
          return (
            <a
              key={name}
              href={`/${slug}`}
              className="group flex items-center gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-sm transition-all"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-mono text-sm font-medium">
                {name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  {name}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                  Browse skills
                </p>
              </div>
              <svg
                className="ml-auto w-4 h-4 text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          );
        })}
      </div>
      {hasMore && (
        <div className="flex justify-center pt-2">
          <button
            onClick={loadMore}
            disabled={loading}
            className="h-10 px-6 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Loading...' : 'Load More'}
          </button>
        </div>
      )}
    </div>
  );
}
