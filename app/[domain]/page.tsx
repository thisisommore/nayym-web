import { getSkillMetadata, type SkillMetadata } from '../lib/ens';
import { downloadAndParseTar, buildTree, type TreeNode } from '../lib/ipfs';
import { SkillBrowser } from './SkillBrowser';
import { CopyButton } from './CopyButton';

function normalizeDomain(domain: string): string {
  if (!domain.includes('.')) {
    return `${domain}.eth`;
  }
  return domain;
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
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {ensDomain}
            </h1>
            {metadata?.version && (
              <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 text-xs font-medium">
                v{metadata.version}
              </span>
            )}
            {metadata?.author && (
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                by {metadata.author}
              </span>
            )}
          </div>
          {metadata?.description && (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {metadata.description}
            </p>
          )}
          {cid && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-zinc-500 dark:text-zinc-400">Root Hash:</span>
              <CopyButton text={cid} />
            </div>
          )}
        </div>
      </header>
      <main className="flex-1 max-w-6xl mx-auto w-full p-6">
        {error && !hasData ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <svg className="w-16 h-16 text-zinc-300 dark:text-zinc-700 mb-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
              No skills found
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-md">
              {error}
            </p>
            <p className="text-xs text-zinc-400 mt-4">
              ENS domain: {ensDomain}
            </p>
          </div>
        ) : hasData ? (
          <SkillBrowser tree={tree} cid={cid} />
        ) : (
          <div className="flex items-center justify-center py-24 text-zinc-400 dark:text-zinc-600">
            Loading...
          </div>
        )}
      </main>
    </div>
  );
}
