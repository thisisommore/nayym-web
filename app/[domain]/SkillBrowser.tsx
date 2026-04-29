'use client';

import { useState } from 'react';
import type { TreeNode } from '../lib/ipfs';

function FileIcon({ type }: { type: 'file' | 'directory' }) {
  if (type === 'directory') {
    return (
      <svg className="w-4 h-4 shrink-0" style={{ color: '#8ba57d' }} fill="currentColor" viewBox="0 0 20 20">
        <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4 shrink-0" style={{ color: 'var(--fg-4)' }} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
    </svg>
  );
}

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      className={`w-3 h-3 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`}
      style={{ color: 'var(--fg-4)' }}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
    </svg>
  );
}

function TreeItem({
  node,
  depth,
  selectedPath,
  onSelect,
  expandedPaths,
  onToggle,
}: {
  node: TreeNode;
  depth: number;
  selectedPath: string | null;
  onSelect: (node: TreeNode) => void;
  expandedPaths: Set<string>;
  onToggle: (path: string) => void;
}) {
  const isExpanded = expandedPaths.has(node.path);
  const isSelected = selectedPath === node.path;

  return (
    <div>
      <button
        onClick={() => {
          if (node.type === 'directory') {
            onToggle(node.path);
          } else {
            onSelect(node);
          }
        }}
        className="flex items-center gap-1.5 w-full text-left rounded text-[13px] cursor-pointer transition-colors"
        style={{
          padding: '5px 8px',
          paddingLeft: `${depth * 12 + 8}px`,
          background: isSelected ? 'var(--bg-elev-2)' : 'transparent',
          color: isSelected ? 'var(--fg)' : 'var(--fg-2)',
        }}
        onMouseEnter={(e) => {
          if (!isSelected) (e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-elev)';
        }}
        onMouseLeave={(e) => {
          if (!isSelected) (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
        }}
      >
        {node.type === 'directory' && (
          <span onClick={(e) => { e.stopPropagation(); onToggle(node.path); }}>
            <Chevron expanded={isExpanded} />
          </span>
        )}
        {node.type === 'file' && <span className="w-3" />}
        <FileIcon type={node.type} />
        <span className="truncate">{node.name}</span>
        {node.type === 'file' && node.size !== undefined && (
          <span className="text-[10px] ml-auto shrink-0" style={{ color: 'var(--fg-4)', fontFamily: 'var(--font-mono)' }}>
            {formatBytes(node.size)}
          </span>
        )}
      </button>
      {node.type === 'directory' && isExpanded && (
        <div>
          {node.children.map((child) => (
            <TreeItem
              key={child.path}
              node={child}
              depth={depth + 1}
              selectedPath={selectedPath}
              onSelect={onSelect}
              expandedPaths={expandedPaths}
              onToggle={onToggle}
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
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  };

  const handleSelect = (node: TreeNode) => {
    setSelectedPath(node.path);
    setSelectedNode(node);
  };

  return (
    <div className="flex gap-4" style={{ height: 'calc(100vh - 200px)' }}>
      <div
        className="w-72 shrink-0 rounded-lg overflow-auto"
        style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}
      >
        <div className="px-3 py-2.5 sticky top-0 z-10" style={{ borderBottom: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
          <span className="caps">Files</span>
        </div>
        <div className="p-1.5">
          {tree.map((node) => (
            <TreeItem
              key={node.path}
              node={node}
              depth={0}
              selectedPath={selectedPath}
              onSelect={handleSelect}
              expandedPaths={expandedPaths}
              onToggle={togglePath}
            />
          ))}
        </div>
      </div>
      <div
        className="flex-1 rounded-lg overflow-auto"
        style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}
      >
        {selectedNode?.type === 'file' ? (
          <div className="h-full flex flex-col">
            <div
              className="px-4 py-3 flex items-center justify-between sticky top-0 z-10"
              style={{ borderBottom: '1px solid var(--line)', background: 'var(--bg-elev)' }}
            >
              <span className="text-[13px] font-medium truncate" style={{ color: 'var(--fg)' }}>
                {selectedNode.path}
              </span>
              {selectedNode.size !== undefined && (
                <span className="text-[10px] shrink-0" style={{ color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}>
                  {formatBytes(selectedNode.size)}
                </span>
              )}
            </div>
            <pre
              className="flex-1 p-4 text-[12px] overflow-auto"
              style={{
                fontFamily: 'var(--font-mono)',
                color: 'var(--fg-2)',
                whiteSpace: 'pre-wrap',
                lineHeight: 1.6,
              }}
            >
              {selectedNode.content}
            </pre>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center" style={{ color: 'var(--fg-4)' }}>
            <div className="text-center">
              <svg className="w-10 h-10 mx-auto mb-3 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
              </svg>
              <p className="text-[13px]">Select a file to view its contents</p>
              <p className="text-[10px] mt-1" style={{ color: 'var(--fg-4)', fontFamily: 'var(--font-mono)' }}>
                {cid}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
