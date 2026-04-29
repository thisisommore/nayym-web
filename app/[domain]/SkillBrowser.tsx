'use client';

import { useState } from 'react';
import type { TreeNode } from '../lib/ipfs';
import { MarkdownRenderer } from './markdown';

/* ─── Icons ─── */

function FolderIcon({ open }: { open: boolean }) {
  return open ? (
    <svg className="w-4 h-4 shrink-0" style={{ color: '#8ba57d' }} fill="currentColor" viewBox="0 0 20 20">
      <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
    </svg>
  ) : (
    <svg className="w-4 h-4 shrink-0" style={{ color: 'var(--fg-4)' }} fill="currentColor" viewBox="0 0 20 20">
      <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
    </svg>
  );
}

function FileIcon({ name }: { name: string }) {
  const ext = name.split('.').pop()?.toLowerCase();
  const color = ext === 'md' ? '#6b8f5e' : ext === 'ts' || ext === 'tsx' || ext === 'js' || ext === 'jsx' ? '#4078f2' : ext === 'py' ? '#c18401' : ext === 'json' ? '#986801' : ext === 'yml' || ext === 'yaml' ? '#e45649' : ext === 'sh' || ext === 'bash' ? '#50a14f' : 'var(--fg-4)';
  return (
    <svg className="w-4 h-4 shrink-0" style={{ color }} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
    </svg>
  );
}

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      className={`w-3 h-3 shrink-0 transition-transform duration-150 ${expanded ? 'rotate-90' : ''}`}
      style={{ color: 'var(--fg-4)' }}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
    </svg>
  );
}

/* ─── Tree Item ─── */

function TreeItem({
  node,
  depth,
  selectedPath,
  onSelect,
  expandedPaths,
  onToggle,
  index,
}: {
  node: TreeNode;
  depth: number;
  selectedPath: string | null;
  onSelect: (node: TreeNode) => void;
  expandedPaths: Set<string>;
  onToggle: (path: string) => void;
  index: number;
}) {
  const isExpanded = expandedPaths.has(node.path);
  const isSelected = selectedPath === node.path;

  return (
    <div className="animate-slide-in-left" style={{ animationDelay: `${index * 30}ms` }}>
      <button
        onClick={() => {
          if (node.type === 'directory') {
            onToggle(node.path);
          } else {
            onSelect(node);
          }
        }}
        className="flex items-center gap-1.5 w-full text-left rounded-md text-[13px] cursor-pointer transition-all duration-150"
        style={{
          padding: '5px 8px',
          paddingLeft: `${depth * 14 + 8}px`,
          background: isSelected ? 'var(--bg-elev-2)' : 'transparent',
          color: isSelected ? 'var(--fg)' : 'var(--fg-2)',
          borderLeft: isSelected ? '2px solid #8ba57d' : '2px solid transparent',
        }}
        onMouseEnter={(e) => {
          if (!isSelected) (e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-elev)';
        }}
        onMouseLeave={(e) => {
          if (!isSelected) (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
        }}
      >
        {node.type === 'directory' && (
          <span
            className="shrink-0 p-0.5 rounded hover:bg-[var(--bg-elev-2)] transition-colors"
            onClick={(e) => { e.stopPropagation(); onToggle(node.path); }}
          >
            <Chevron expanded={isExpanded} />
          </span>
        )}
        {node.type === 'file' && <span className="w-3 shrink-0" />}
        {node.type === 'directory' ? <FolderIcon open={isExpanded} /> : <FileIcon name={node.name} />}
        <span className="truncate">{node.name}</span>
        {node.type === 'file' && node.size !== undefined && (
          <span className="text-[10px] ml-auto shrink-0" style={{ color: 'var(--fg-4)', fontFamily: 'var(--font-mono)' }}>
            {formatBytes(node.size)}
          </span>
        )}
      </button>
      {node.type === 'directory' && isExpanded && (
        <div>
          {node.children.map((child, idx) => (
            <TreeItem
              key={child.path}
              node={child}
              depth={depth + 1}
              selectedPath={selectedPath}
              onSelect={onSelect}
              expandedPaths={expandedPaths}
              onToggle={onToggle}
              index={index + idx + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function countFiles(nodes: TreeNode[]): number {
  let count = 0;
  const walk = (n: TreeNode[]) => {
    for (const node of n) {
      if (node.type === 'file') count++;
      else walk(node.children);
    }
  };
  walk(nodes);
  return count;
}

function isMarkdownFile(name: string): boolean {
  return name.toLowerCase().endsWith('.md');
}

/* ─── Skill Browser ─── */

export function SkillBrowser({ tree, cid }: { tree: TreeNode[]; cid: string }) {
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);
  const [expandedPaths, setExpandedPaths] = useState<Set<string>>(() => {
    const set = new Set<string>();
    const expandAll = (nodes: TreeNode[]) => {
      for (const node of nodes) {
        if (node.type === 'directory') {
          set.add(node.path);
          expandAll(node.children);
        }
      }
    };
    expandAll(tree);
    return set;
  });

  const togglePath = (path: string) => {
    setExpandedPaths((prev) => {
      const next = new Set(prev);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  };

  const handleSelect = (node: TreeNode) => {
    setSelectedPath(node.path);
    setSelectedNode(node);
  };

  const fileCount = countFiles(tree);

  return (
    <div className="flex gap-0 rounded-[12px] overflow-hidden" style={{ border: '1px solid var(--line)', height: 'calc(100vh - 340px)', minHeight: '420px' }}>
      {/* File Tree */}
      <div
        className="w-64 lg:w-72 shrink-0 overflow-auto"
        style={{ background: 'var(--bg-elev)', borderRight: '1px solid var(--line)' }}
      >
        <div
          className="px-3 py-2.5 sticky top-0 z-10 flex items-center justify-between"
          style={{ borderBottom: '1px solid var(--line)', background: 'var(--bg-elev)' }}
        >
          <span className="caps">Files</span>
          <span className="text-[10px]" style={{ color: 'var(--fg-4)', fontFamily: 'var(--font-mono)' }}>
            {fileCount} file{fileCount !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="p-1.5">
          {tree.map((node, idx) => (
            <TreeItem
              key={node.path}
              node={node}
              depth={0}
              selectedPath={selectedPath}
              onSelect={handleSelect}
              expandedPaths={expandedPaths}
              onToggle={togglePath}
              index={idx}
            />
          ))}
        </div>
      </div>

      {/* File Preview */}
      <div className="flex-1 overflow-auto" style={{ background: 'var(--bg-elev)' }}>
        {selectedNode?.type === 'file' ? (
          <div className="h-full flex flex-col">
            <div
              className="px-4 py-3 flex items-center justify-between sticky top-0 z-10"
              style={{ borderBottom: '1px solid var(--line)', background: 'var(--bg-elev)' }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <FileIcon name={selectedNode.name} />
                <span className="text-[13px] font-medium truncate" style={{ color: 'var(--fg)' }}>
                  {selectedNode.path}
                </span>
              </div>
              {selectedNode.size !== undefined && (
                <span className="text-[10px] shrink-0 ml-3" style={{ color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}>
                  {formatBytes(selectedNode.size)}
                </span>
              )}
            </div>

            <div className="flex-1 overflow-auto">
              {isMarkdownFile(selectedNode.name) ? (
                <div className="px-6 py-5 max-w-[720px]">
                  <MarkdownRenderer source={selectedNode.content || ''} />
                </div>
              ) : (
                <pre
                  className="p-4 text-[12px] overflow-auto"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--fg-2)',
                    whiteSpace: 'pre',
                    lineHeight: 1.7,
                  }}
                >
                  {selectedNode.content}
                </pre>
              )}
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center" style={{ color: 'var(--fg-4)' }}>
            <div className="text-center animate-fade-in">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ background: 'var(--bg-elev-2)', border: '1px solid var(--line)' }}
              >
                <svg className="w-7 h-7 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-[14px] font-medium mb-1" style={{ color: 'var(--fg-2)' }}>Select a file to preview</p>
              <p className="text-[11px]" style={{ color: 'var(--fg-4)', fontFamily: 'var(--font-mono)' }}>
                {cid.slice(0, 16)}...{cid.slice(-8)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
