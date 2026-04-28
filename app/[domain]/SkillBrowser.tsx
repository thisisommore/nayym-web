'use client';

import { useState } from 'react';
import type { TreeNode } from '../lib/ipfs';

function FileIcon({ type }: { type: 'file' | 'directory' }) {
  if (type === 'directory') {
    return (
      <svg className="w-4 h-4 text-yellow-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4 text-zinc-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
    </svg>
  );
}

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      className={`w-3 h-3 text-zinc-400 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`}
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
        className={`flex items-center gap-1.5 w-full text-left px-2 py-1 rounded text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
          isSelected ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100' : 'text-zinc-700 dark:text-zinc-300'
        }`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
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
          <span className="text-xs text-zinc-400 ml-auto shrink-0">{formatBytes(node.size)}</span>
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
    // Expand all directories by default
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
    <div className="flex gap-6 h-[calc(100vh-140px)]">
      <div className="w-80 shrink-0 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-auto">
        <div className="p-3 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Files</h2>
        </div>
        <div className="p-2">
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
      <div className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-auto">
        {selectedNode?.type === 'file' ? (
          <div className="h-full flex flex-col">
            <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{selectedNode.path}</span>
              {selectedNode.size !== undefined && (
                <span className="text-xs text-zinc-500">{formatBytes(selectedNode.size)}</span>
              )}
            </div>
            <pre className="flex-1 p-4 text-sm font-mono text-zinc-700 dark:text-zinc-300 overflow-auto whitespace-pre-wrap">
              {selectedNode.content}
            </pre>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-zinc-400 dark:text-zinc-600">
            <div className="text-center">
              <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
              </svg>
              <p className="text-sm">Select a file to view its contents</p>
              <p className="text-xs mt-1 text-zinc-400">Root CID: {cid}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
