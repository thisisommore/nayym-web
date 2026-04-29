'use client';

import { useState } from 'react';
import { SkillBrowser } from './SkillBrowser';
import type { TreeNode } from '../lib/ipfs';

interface DetailTabsProps {
  tree: TreeNode[];
  cid: string;
  metadata: {
    cid: string | null;
    description: string | null;
    author: string | null;
    version: string | null;
    type: 'group' | 'single' | null;
  };
}

function findSkillMd(tree: TreeNode[]): TreeNode | null {
  for (const node of tree) {
    if (node.type === 'file' && /^skill\.md$/i.test(node.name)) {
      return node;
    }
    if (node.type === 'directory') {
      const found = findSkillMd(node.children);
      if (found) return found;
    }
  }
  return null;
}

function FileTreeView({ nodes, depth = 0 }: { nodes: TreeNode[]; depth?: number }) {
  if (!nodes || nodes.length === 0) return null;
  return (
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: 1.85 }}>
      {nodes.map((node) => (
        <div key={node.path}>
          <div className="flex items-center gap-2.5 py-0.5">
            <span style={{ paddingLeft: `${depth * 18}px` }} />
            {node.type === 'directory' ? (
              <>
                <span style={{ color: '#9bc08a' }}>▸</span>
                <span style={{ color: 'var(--fg)', fontWeight: 500 }}>{node.name}/</span>
              </>
            ) : (
              <>
                <span style={{ color: 'var(--fg-4)' }}>─</span>
                <span style={{ color: 'var(--fg-3)' }}>{node.name}</span>
              </>
            )}
          </div>
          {node.type === 'directory' && <FileTreeView nodes={node.children} depth={depth + 1} />}
        </div>
      ))}
    </div>
  );
}

export function DetailTabs({ tree, cid, metadata }: DetailTabsProps) {
  const isSingle = metadata.type === 'single';
  const [tab, setTab] = useState<'skill' | 'files' | 'ens'>(isSingle ? 'skill' : 'files');
  const skillMd = findSkillMd(tree);

  const tabs = isSingle
    ? [
        { key: 'skill' as const, label: 'SKILL' },
        { key: 'files' as const, label: 'Files' },
        { key: 'ens' as const, label: 'ENS records' },
      ]
    : [
        { key: 'files' as const, label: 'Files' },
        { key: 'ens' as const, label: 'ENS records' },
      ];

  return (
    <div
      className="rounded-[12px] overflow-hidden"
      style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}
    >
      {/* Tabs */}
      <div className="flex" style={{ borderBottom: '1px solid var(--line)', padding: '0 6px' }}>
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className="px-4 py-3.5 cursor-pointer transition-colors"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12.5px',
              color: tab === t.key ? 'var(--fg)' : 'var(--fg-3)',
              borderBottom: tab === t.key ? '2px solid var(--fg)' : '2px solid transparent',
              marginBottom: '-1px',
              background: 'transparent',
              borderTop: 'none',
              borderLeft: 'none',
              borderRight: 'none',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-5">
        {tab === 'skill' && (
          <div>
            {skillMd?.content ? (
              <pre
                className="m-0 text-[13px] overflow-auto"
                style={{
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--fg-2)',
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.7,
                  maxHeight: '480px',
                }}
              >
                {skillMd.content}
              </pre>
            ) : (
              <p style={{ color: 'var(--fg-3)', fontSize: '13.5px' }}>
                No SKILL preview available. Install to inspect locally.
              </p>
            )}
          </div>
        )}

        {tab === 'files' && (
          <div>
            {tree.length > 0 ? (
              <FileTreeView nodes={tree} />
            ) : (
              <p style={{ color: 'var(--fg-3)', fontSize: '13.5px' }}>No files found.</p>
            )}
          </div>
        )}

        {tab === 'ens' && (
          <dl
            className="grid gap-y-3 gap-x-4"
            style={{ gridTemplateColumns: '130px 1fr', fontFamily: 'var(--font-mono)' }}
          >
            {[
              { k: 'skill.cid', v: metadata.cid || '—' },
              { k: 'skill.version', v: metadata.version || '—' },
              { k: 'skill.type', v: metadata.type || '—' },
              { k: 'skill.author', v: metadata.author || '—' },
              { k: 'skill.description', v: metadata.description || '—', muted: true },
            ].map(({ k, v, muted }) => (
              <div key={k} className="contents">
                <dt className="text-[11px] uppercase tracking-wider" style={{ color: 'var(--fg-4)' }}>
                  {k}
                </dt>
                <dd className="m-0 text-[13px] break-all" style={{ color: muted ? 'var(--fg-3)' : 'var(--fg)' }}>
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
