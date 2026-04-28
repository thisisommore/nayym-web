'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [domain, setDomain] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = domain.trim();
    if (!trimmed) return;
    const slug = trimmed.replace(/\.eth$/i, '');
    router.push(`/${slug}`);
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-zinc-950">
      <main className="flex flex-1 w-full max-w-xl flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-2">
          ENS Skill Store
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-8 text-center">
          Browse skills published on ENS domains
        </p>
        <form onSubmit={handleSubmit} className="w-full flex gap-2">
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="Enter ENS name (e.g. neku)"
            className="flex-1 h-12 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400"
          />
          <button
            type="submit"
            className="h-12 px-6 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
          >
            Browse
          </button>
        </form>
        <p className="mt-3 text-xs text-zinc-400">
          Try <span className="font-mono text-zinc-600 dark:text-zinc-300">neku</span> for an example
        </p>
      </main>
    </div>
  );
}
