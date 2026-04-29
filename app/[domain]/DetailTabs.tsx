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

function FileTreeView({
  nodes,
  depth = 0,
  selectedPath,
  onSelect,
  expanded,
  onToggle,
}: {
  nodes: TreeNode[];
  depth?: number;
  selectedPath: string | null;
  onSelect: (node: TreeNode) => void;
  expanded: Set<string>;
  onToggle: (path: string) => void;
}) {
  if (!nodes || nodes.length === 0) return null;
  return (
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: 1.85 }}>
      {nodes.map((node) => {
        const isExpanded = expanded.has(node.path);
        const isSelected = selectedPath === node.path;
        return (
          <div key={node.path}>
            <div
              className="flex items-center gap-2 py-0.5 rounded-sm cursor-pointer"
              style={{
                paddingLeft: `${depth * 16}px`,
                background: isSelected && node.type === 'file' ? 'var(--bg-sunken)' : 'transparent',
              }}
              onClick={() => {
                if (node.type === 'directory') {
                  onToggle(node.path);
                } else {
                  onSelect(node);
                }
              }}
            >
              {node.type === 'directory' ? (
                <>
                  <span style={{ color: '#9bc08a', width: 14, textAlign: 'center' }}>
                    {isExpanded ? '▾' : '▸'}
                  </span>
                  <span style={{ color: 'var(--fg)', fontWeight: 500 }}>{node.name}/</span>
                </>
              ) : (
                <>
                  <span style={{ color: 'var(--fg-4)', width: 14, textAlign: 'center' }}>─</span>
                  <span style={{ color: isSelected ? 'var(--fg)' : 'var(--fg-3)' }}>{node.name}</span>
                </>
              )}
            </div>
            {node.type === 'directory' && isExpanded && (
              <FileTreeView
                nodes={node.children}
                depth={depth + 1}
                selectedPath={selectedPath}
                onSelect={onSelect}
                expanded={expanded}
                onToggle={onToggle}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function findFirstFile(nodes: TreeNode[]): TreeNode | null {
  for (const node of nodes) {
    if (node.type === 'file') return node;
    const found = findFirstFile(node.children);
    if (found) return found;
  }
  return null;
}

function getAllDirPaths(nodes: TreeNode[]): string[] {
  const paths: string[] = [];
  for (const node of nodes) {
    if (node.type === 'directory') {
      paths.push(node.path);
      paths.push(...getAllDirPaths(node.children));
    }
  }
  return paths;
}

export function DetailTabs({ tree, cid, metadata }: DetailTabsProps) {
  const isSingle = metadata.type === 'single';
  const [tab, setTab] = useState<'skill' | 'files' | 'ens'>(isSingle ? 'skill' : 'files');
  const skillMd = findSkillMd(tree);

  const [selectedFile, setSelectedFile] = useState<TreeNode | null>(findFirstFile(tree));
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(getAllDirPaths(tree)));

  const toggleDir = (path: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  };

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
              <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-0" style={{ minHeight: '300px' }}>
                {/* Tree */}
                <div
                  className="pr-3 pb-3 sm:pb-0 sm:pr-4 overflow-auto"
                  style={{ maxHeight: '480px', borderRight: '1px solid var(--line)' }}
                >
                  <FileTreeView
                    nodes={tree}
                    selectedPath={selectedFile?.path ?? null}
                    onSelect={setSelectedFile}
                    expanded={expanded}
                    onToggle={toggleDir}
                  />
                </div>
                {/* Viewer */}
                <div className="pl-0 sm:pl-4 overflow-auto" style={{ maxHeight: '480px' }}>
                  {selectedFile ? (
                    <div>
                      <div
                        className="flex items-center justify-between mb-3 pb-2"
                        style={{ borderBottom: '1px solid var(--line)' }}
                      >
                        <span
                          className="text-[12.5px] font-medium truncate"
                          style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}
                        >
                          {selectedFile.path}
                        </span>
                        {selectedFile.size !== undefined && (
                          <span className="text-[11px] shrink-0 ml-3" style={{ color: 'var(--fg-4)', fontFamily: 'var(--font-mono)' }}>
                            {selectedFile.size.toLocaleString()} bytes
                          </span>
                        )}
                      </div>
                      {selectedFile.content !== undefined ? (
                        <pre
                          className="m-0 text-[12.5px] overflow-auto"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--fg-2)',
                            whiteSpace: 'pre-wrap',
                            lineHeight: 1.7,
                            wordBreak: 'break-word',
                          }}
                        >
                          {selectedFile.content}
                        </pre>
                      ) : (
                        <p style={{ color: 'var(--fg-3)', fontSize: '13px' }}>
                          Binary file — content not available for preview.
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full" style={{ color: 'var(--fg-4)', fontSize: '13px' }}>
                      Select a file to view its contents
                    </div>
                  )}
                </div>
              </div>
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
