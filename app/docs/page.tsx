'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ThemeToggle } from '../components/ThemeToggle';

interface TocItem {
  id: string;
  label: string;
  level: number;
}

const TOC: TocItem[] = [
  { id: 'getting-started', label: 'Getting Started', level: 1 },
  { id: 'install-cli', label: 'Install the CLI', level: 2 },
  { id: 'quickstart', label: 'Quick start', level: 2 },
  { id: 'configuration', label: 'Configuration', level: 2 },
  { id: 'what-is-skills', label: 'What is Skills', level: 1 },
  { id: 'skill-md', label: 'SKILL.md', level: 2 },
  { id: 'group-vs-single', label: 'Group vs Single', level: 2 },
  { id: 'how-it-works', label: 'How it works', level: 2 },
  { id: 'commands', label: 'Commands', level: 1 },
  { id: 'publish', label: 'publish', level: 2 },
  { id: 'resolve', label: 'resolve', level: 2 },
  { id: 'install', label: 'install', level: 2 },
  { id: 'uninstall', label: 'uninstall', level: 2 },
  { id: 'explore', label: 'explore', level: 2 },
  { id: 'list', label: 'list', level: 2 },
  { id: 'whoami', label: 'whoami', level: 2 },
  { id: 'init', label: 'init', level: 2 },
  { id: 'architecture', label: 'System Architecture', level: 1 },
  { id: 'the-flow', label: 'The flow', level: 2 },
  { id: 'tech-stack', label: 'Tech stack', level: 2 },
  { id: 'recording', label: 'Install Recording', level: 2 },
  { id: 'authentication', label: 'Authentication', level: 2 },
  { id: 'error-handling', label: 'Error handling', level: 2 },
];

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0] || '');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const handle = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      }
    };
    // Observe each heading
    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el) continue;
      const obs = new IntersectionObserver(handle, {
        rootMargin: '-15% 0px -70% 0px',
        threshold: 0,
      });
      obs.observe(el);
      observers.push(obs);
    }
    return () => {
      for (const obs of observers) obs.disconnect();
    };
  }, [ids]);

  return active;
}

function Code({ children, title }: { children: string; title?: string }) {
  return (
    <div
      className="rounded-[10px] overflow-hidden my-4"
      style={{ border: '1px solid var(--line)', background: 'var(--bg-sunken)' }}
    >
      {title && (
        <div
          className="px-4 py-2 text-[11px] font-medium"
          style={{
            fontFamily: 'var(--font-mono)',
            color: 'var(--fg-4)',
            borderBottom: '1px solid var(--line)',
            background: 'var(--bg-elev-2)',
          }}
        >
          {title}
        </div>
      )}
      <pre
        className="m-0 px-4 py-3.5 text-[12.5px] overflow-auto"
        style={{
          fontFamily: 'var(--font-mono)',
          color: 'var(--fg-2)',
          lineHeight: 1.7,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
        }}
      >
        {children}
      </pre>
    </div>
  );
}

function AnchorHeading({
  children,
  id,
  as: Tag,
  className,
  style,
}: {
  children: React.ReactNode;
  id: string;
  as: 'h2' | 'h3';
  className: string;
  style: React.CSSProperties;
}) {
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    window.history.replaceState(null, '', `#${id}`);
    navigator.clipboard.writeText(url).catch(() => {});
  };

  return (
    <Tag
      id={id}
      className={className}
      style={{ ...style, cursor: 'pointer', position: 'relative' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
    >
      <span
        style={{
          position: 'absolute',
          right: '100%',
          paddingRight: '0.35em',
          color: 'var(--fg-4)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.15s ease',
          whiteSpace: 'nowrap',
        }}
      >
        #
      </span>
      <span
        style={{
          borderBottom: hovered ? '1px solid var(--line-strong)' : '1px solid transparent',
          transition: 'border-color 0.15s ease',
        }}
      >
        {children}
      </span>
    </Tag>
  );
}

function H2({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <AnchorHeading
      id={id}
      as="h2"
      className="mt-16 mb-5 scroll-mt-28"
      style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(26px, 3vw, 36px)',
        fontWeight: 400,
        letterSpacing: '-0.02em',
        color: 'var(--fg)',
      }}
    >
      {children}
    </AnchorHeading>
  );
}

function H3({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <AnchorHeading
      id={id || ''}
      as="h3"
      className="mt-10 mb-3 scroll-mt-28"
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '14px',
        fontWeight: 600,
        letterSpacing: '-0.01em',
        color: 'var(--fg)',
      }}
    >
      {children}
    </AnchorHeading>
  );
}

function Param({ name, desc, required }: { name: string; desc: string; required?: boolean }) {
  return (
    <div className="flex gap-3 px-4 py-2.5" style={{ borderBottom: '1px solid var(--line-2)' }}>
      <code
        className="shrink-0 text-[12.5px]"
        style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)', minWidth: '160px' }}
      >
        {name}
        {required && <span style={{ color: '#9bc08a' }}>*</span>}
      </code>
      <span className="text-[13px]" style={{ color: 'var(--fg-3)', lineHeight: 1.55 }}>
        {desc}
      </span>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-[11px]"
      style={{
        fontFamily: 'var(--font-mono)',
        background: 'var(--bg-elev-2)',
        color: 'var(--fg-3)',
        border: '1px solid var(--line)',
      }}
    >
      {children}
    </span>
  );
}

export default function DocsPage() {
  const active = useActiveSection(TOC.map((t) => t.id));

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      <div className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 flex gap-10" style={{ paddingBottom: '100px' }}>
        {/* Sidebar */}
        <aside className="hidden lg:block w-[220px] shrink-0">
          <div className="sticky top-10 flex flex-col" style={{ height: 'calc(100vh - 80px)' }}>
            <Link
              href="/"
              className="inline-flex items-center no-underline transition-colors mb-8"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg-3)' }}
            >
              nayym
            </Link>
            <nav className="flex flex-col gap-0.5 flex-1 overflow-auto">
              {TOC.map((item) => {
                const isActive = active === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="rounded-md text-[12.5px] no-underline transition-colors"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      color: isActive ? 'var(--fg)' : 'var(--fg-3)',
                      background: isActive ? 'var(--bg-elev-2)' : 'transparent',
                      padding: '5px 10px',
                      paddingLeft: item.level === 2 ? '22px' : '10px',
                      fontWeight: isActive ? 500 : 400,
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = 'var(--fg)';
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = 'var(--fg-3)';
                    }}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <div className="flex justify-center pt-4 pb-2">
              <ThemeToggle />
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          {/* Header */}
          <div className="mb-10 pb-8" style={{ borderBottom: '1px solid var(--line)' }}>
            <div
              className="mb-4 flex items-center gap-2"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg-4)', letterSpacing: '0.04em' }}
            >
              <Link href="/" className="no-underline transition-colors hover:text-[var(--fg)]" style={{ color: 'var(--fg-4)' }}>
                nayym
              </Link>
              <span>/</span>
              <span>docs</span>
            </div>
            <h1
              className="m-0 mb-3"
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 400,
                fontSize: 'clamp(32px, 4vw, 48px)',
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                color: 'var(--fg)',
              }}
            >
              Documentation
            </h1>
            <p className="m-0" style={{ color: 'var(--fg-3)', fontSize: '15px', maxWidth: '60ch', lineHeight: 1.6 }}>
              Everything you need to publish, discover, and install AI agent skills on ENS.
            </p>
          </div>

          {/* ==================== GETTING STARTED ==================== */}
          <H2 id="getting-started">Getting Started</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '15px', lineHeight: 1.65, maxWidth: '68ch' }}>
            nayym is a command-line tool that lets you publish AI agent skills to an ENS domain, discover skills others have published, and install them locally. Skills are stored on IPFS and indexed through ENS text records.
          </p>

          <H3 id="install-cli">Install the CLI</H3>
          <Code title="bash">{`npm install -g nayym`}</Code>

          <H3 id="quickstart">Quick start - 4 commands</H3>
          <div className="flex flex-col gap-0">
            {[
              { cmd: 'nayym init', desc: 'Set up authentication. WalletConnect (recommended) or private key for testing.' },
              { cmd: 'nayym publish --ver 1.0.0', desc: 'Publish your skills to an ENS domain (interactive domain selection)' },
              { cmd: 'nayym i alice.eth -y', desc: 'Install skills from any ENS domain' },
              { cmd: 'nayym rm alice.eth', desc: 'Uninstall skills from a domain' },
              { cmd: 'nayym explore', desc: 'Browse all published skills' },
            ].map((s, i, arr) => (
              <div key={i} className="flex gap-4 py-4" style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--line-2)' : 'none' }}>
                <span
                  className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-medium"
                  style={{ fontFamily: 'var(--font-mono)', background: 'var(--bg-elev-2)', color: 'var(--fg-3)', border: '1px solid var(--line)' }}
                >
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <Code>{s.cmd}</Code>
                  <p className="m-0 mt-1" style={{ fontSize: '13.5px', color: 'var(--fg-3)', lineHeight: 1.55 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <H3 id="configuration">Configuration</H3>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            nayym stores authentication config in <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>~/.nayym/config.json</code> with 600 permissions. RPC, IPFS upload, and WalletConnect are all bundled - no extra setup needed.
          </p>

          {/* ==================== WHAT IS SKILLS ==================== */}
          <H2 id="what-is-skills">What is Skills</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '15px', lineHeight: 1.65, maxWidth: '68ch' }}>
            A <strong style={{ color: 'var(--fg)' }}>skill</strong> is a reusable capability for an AI agent - a self-contained directory with instructions, context, and logic that tells the agent how to perform a specific task. Skills are packaged, versioned, and distributed through ENS domains.
          </p>

          <H3 id="skill-md">SKILL.md - the contract</H3>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Every skill has a <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>SKILL.md</code> at its root. This file is both human-readable documentation and machine-readable metadata.
          </p>
          <Code title="SKILL.md">{`---
name: git-helper
description: Explain git commands, suggest workflows, debug merge conflicts.
---

# Git Helper

## Commit messages
Suggest concise, conventional commit messages based on the diff.

## Merge conflicts
Explain what each hunk is doing and recommend a resolution.`}</Code>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div className="p-4 rounded-[10px]" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
              <span className="text-[12px] font-semibold uppercase recording-wider" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-4)' }}>Frontmatter</span>
              <p className="m-0 mt-2" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.55 }}>
                <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg)' }}>name</code> - identifier used by the system<br />
                <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg)' }}>description</code> - trigger text for when to load the skill
              </p>
            </div>
            <div className="p-4 rounded-[10px]" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
              <span className="text-[12px] font-semibold uppercase recording-wider" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-4)' }}>Body</span>
              <p className="m-0 mt-2" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.55 }}>
                Standard markdown. Sections, code blocks, lists, examples - whatever the agent needs to do its job.
              </p>
            </div>
          </div>

          <H3 id="group-vs-single">Group vs Single</H3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-[12px]" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full" style={{ background: '#9bc08a' }} />
                <span className="text-[13px] font-medium" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}>group</span>
              </div>
              <p className="m-0" style={{ fontSize: '13.5px', color: 'var(--fg-3)', lineHeight: 1.6 }}>
                Publish your entire <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg)' }}>~/.agents/skills/</code> directory. Multiple skills under one ENS domain. Best for a personal or team skill library.
              </p>
              <Code title="What gets published">{`my-skills/
├── git-helper/
│   └── SKILL.md
├── docker-helper/
│   └── SKILL.md
└── shell-explainer/
    └── SKILL.md`}</Code>
            </div>
            <div className="p-5 rounded-[12px]" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full" style={{ background: '#5298ff' }} />
                <span className="text-[13px] font-medium" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}>single</span>
              </div>
              <p className="m-0" style={{ fontSize: '13.5px', color: 'var(--fg-3)', lineHeight: 1.6 }}>
                Publish one skill folder. One ENS domain, one skill. Best for focused, shareable tools with their own identity and versioning.
              </p>
              <Code title="What gets published">{`git-helper/
└── SKILL.md`}</Code>
              <p className="m-0 mt-3" style={{ fontSize: '12.5px', color: 'var(--fg-3)', lineHeight: 1.55 }}>
                The <code style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--fg)' }}>--name</code> flag controls the parent folder name. Defaults to the skill folder name.
              </p>
            </div>
          </div>

          <H3 id="how-it-works">How it works</H3>
          <div className="flex flex-col gap-0">
            {[
              { title: 'Write', desc: 'Create a skill folder with SKILL.md and any supporting files.' },
              { title: 'Publish', desc: 'nayym packages it as a tar archive, uploads to IPFS, and writes the CID to your ENS domain as a text record.' },
              { title: 'Index', desc: 'The Graph indexes all ENS domains with skill.cid text records. The web UI queries this index.' },
              { title: 'Install', desc: 'Anyone can resolve your ENS domain, download the archive from IPFS, and extract it to their local skills directory.' },
            ].map((s, i, arr) => (
              <div key={i} className="flex gap-4 py-4" style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--line-2)' : 'none' }}>
                <span
                  className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-medium"
                  style={{ fontFamily: 'var(--font-mono)', background: 'var(--bg-elev-2)', color: 'var(--fg-3)', border: '1px solid var(--line)' }}
                >
                  {i + 1}
                </span>
                <div>
                  <span className="text-[14px] font-medium" style={{ color: 'var(--fg)' }}>{s.title}</span>
                  <p className="m-0 mt-0.5" style={{ fontSize: '13.5px', color: 'var(--fg-3)', lineHeight: 1.55 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ==================== COMMANDS ==================== */}
          <H2 id="commands">Commands</H2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { cmd: 'publish', desc: 'Publish skills to an ENS domain', color: '#9bc08a' },
              { cmd: 'resolve', desc: 'Show skill metadata for a domain', color: '#f59e0b' },
              { cmd: 'install', desc: 'Install skills from an ENS domain', color: '#5298ff' },
              { cmd: 'uninstall', desc: 'Remove installed skills', color: '#ef4444' },
              { cmd: 'explore', desc: 'List all published skills', color: '#a78bfa' },
              { cmd: 'list', desc: 'List installed skills', color: '#22d3ee' },
              { cmd: 'whoami', desc: 'Show auth and ENS domains', color: '#fbbf24' },
              { cmd: 'init', desc: 'Configure authentication', color: '#f472b6' },
            ].map((c) => (
              <a
                key={c.cmd}
                href={`#${c.cmd}`}
                className="block p-4 rounded-[10px] no-underline transition-colors"
                style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'var(--bg-elev-2)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'var(--bg-elev)';
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                  <code style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--fg)', fontWeight: 500 }}>
                    nayym {c.cmd}
                  </code>
                </div>
                <p className="m-0" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.5 }}>
                  {c.desc}
                </p>
              </a>
            ))}
          </div>

          {/* Publish */}
          <H2 id="publish">publish</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Publish skills to an ENS domain. Uploads a tar archive to IPFS via Lighthouse and writes the CID to ENS text records. Requires authentication.
          </p>
          <Code title="Usage">nayym publish [domain] [options]</Code>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="domain" desc="ENS domain (e.g. neko.eth). Optional - omit to pick interactively from your domains." />
            <Param name="--ver &lt;version&gt;" desc="Required. Semver version." required />
            <Param name="--type &lt;type&gt;" desc="group or single. Default: group." />
            <Param name="--path &lt;path&gt;" desc="Path to a single skill folder. Only for --type=single." />
            <Param name="--name &lt;name&gt;" desc="Parent folder name in the archive for single-type. Defaults to skill folder name." />
            <Param name="--description &lt;text&gt;" desc="Skill description." />
            <Param name="--author &lt;name&gt;" desc="Skill author." />
            <Param name="--rpc &lt;url&gt;" desc="Ethereum RPC URL." />
          </div>
          <H3>Example - group</H3>
          <Code title="bash">{`$ nayym publish --ver 1.0.0 --type group
▓ Fetching your ENS domains...
⚠ Some names shown as [hash].eth because the ENS subgraph
  could not decode the label. This is a subgraph limitation.
✓ 2 domains found
✔ Select a domain to publish to › neko.eth
▓ Uploading to Lighthouse (group)...
✓ Archive uploaded
✓ CID: bafybeiczxrrbqah5qbxlqo52bc5yroq5wgwrbszbkggty56av3df7ws2ma

▓ Setting ENS text records...
✓ skill.cid         → bafybeiczxrr...df7ws2ma
✓ skill.version     → 1.0.0
✓ skill.type        → group

✨ Published to neko.eth`}</Code>
          <H3>Example - single</H3>
          <Code title="bash">{`$ nayym publish smartagent.eth --ver 2.0.0 --type single \\
    --path ~/.agents/skills/git-helper --name git-helper \\
    --description "Git workflow helper"`}</Code>
          <p style={{ color: 'var(--fg-3)', fontSize: '13.5px', lineHeight: 1.6 }}>
            The <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>--name</code> flag controls the parent folder name in the archive. When omitted, you are prompted with the skill folder name as the default. This is the folder name that appears when someone installs the skill.
          </p>

          {/* Resolve */}
          <H2 id="resolve">resolve</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Read skill metadata from an ENS domain. Dry run - no files downloaded.
          </p>
          <Code title="Usage">nayym resolve &lt;domain&gt; [options]</Code>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="--rpc &lt;url&gt;" desc="Ethereum RPC URL." />
          </div>
          <Code title="bash">{`$ nayym resolve neko.eth
▓ Resolving ENS records...
✓ Records resolved

Domain      neko.eth
Type        group
Version     1.0.0
Author      neko
Description Test skill publish
CID         bafybeiczxrr...df7ws2ma

Web         https://nayym.xyz/neko`}</Code>

          {/* Install */}
          <H2 id="install">install</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Install skills from an ENS domain to <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>~/.agents/skills/</code>. Alias: <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>nayym i</code>. Archives are validated before extraction - every skill folder must contain a <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>SKILL.md</code>.
          </p>
          <Code title="Usage">{`nayym install <domain> [options]
nayym i <domain> [options]`}</Code>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="-y, --yes" desc="Auto-confirm without prompts. Conflicts still prompt." />
            <Param name="--rpc &lt;url&gt;" desc="Ethereum RPC URL." />
          </div>
          <H3>Example - clean install</H3>
          <Code title="bash">{`$ nayym i neko.eth -y
▓ Resolving ENS records...
✓ Records resolved

Domain      neko.eth
Type        group
Version     1.0.0
CID         bafybeiczxrr...df7ws2ma

▓ Downloading from IPFS...
✓ Archive downloaded

✓ 24 files extracted
✓ Skill installed to ~/.agents/skills/`}</Code>
          <H3>Example - with conflicts</H3>
          <Code title="bash">{`$ nayym i neko.eth
...
⚠ Conflicts detected:
  git-helper  (exists)

Override all (a), Pick individually (p), or Abort (n)? p

  1. git-helper

Enter numbers to override (comma-separated), or "all": 1

✓ 24 files extracted
✓ Skill installed to ~/.agents/skills/`}</Code>

          {/* Uninstall */}
          <H2 id="uninstall">uninstall</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Remove skills that were installed from an ENS domain. Aliases: <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>nayym remove</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>nayym rm</code>.
            Records installs in <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>~/.agents/naym.json</code> so it knows exactly which folders to remove.
          </p>
          <Code title="Usage">{`nayym uninstall <domain> [options]
nayym rm <domain> [options]`}</Code>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="-y, --yes" desc="Auto-confirm without prompts." />
          </div>
          <H3>Example</H3>
          <Code title="bash">{`$ nayym rm neko.eth
  Skills to remove:
    git-helper
    docker-helper

  Remove 2 skill folders from neko.eth … no

  Aborted.`}</Code>
          <Code title="bash">{`$ nayym rm neko.eth -y
  Skills to remove:
    git-helper
    docker-helper

  ✓ Removed 2 skill folders
  ✓ Uninstalled neko.eth`}</Code>

          {/* Explore */}
          <H2 id="explore">explore</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            List all published skills indexed by The Graph.
          </p>
          <Code title="Usage">nayym explore [options]</Code>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="--rpc &lt;url&gt;" desc="Ethereum RPC URL." />
          </div>
          <Code title="bash">{`$ nayym explore
▓ Fetching from The Graph...
✓ Skills indexed

Published skills
──────────────────────────────────
neko.eth       1.0.0    Test skill publish
smartagent.eth 1.0.0    -

2 skills indexed on Sepolia`}</Code>

          {/* List */}
          <H2 id="list">list</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Show all installed skills grouped by the ENS domain they came from. Also shows unrecorded skills - folders in <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>~/.agents/skills/</code> that were not installed through nayym.
          </p>
          <Code title="Usage">nayym list</Code>
          <Code title="bash">{`$ nayym list
  Installed skills
  ├── neko.eth (3 skills, v1.0.0)
  │   ├── git-helper
  │   ├── docker-helper
  │   └── shell-explainer
  ├── smartagent.eth (1 skill, v1.0.0)
  │   └── git-helper
  └── unrecorded (1 skill)
      └── my-custom-skill

  2 domains · 5 total skills · 1 unrecorded`}</Code>

          {/* Whoami */}
          <H2 id="whoami">whoami</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Show current authentication method, wallet address, and owned ENS domains. Alias: <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>nayym me</code>.
          </p>
          <Code title="Usage">nayym whoami</Code>
          <Code title="bash">{`$ nayym me
  Authentication
  Method      Private key
  Address     0x0bd...1b8

  ▓ Fetching ENS domains...
  12 domains found

  • neko.eth
  • smartagent.eth
  • prod-code.eth
  • dev-helper.eth
  • ai-tools.eth
  • code-bot.eth
  • docker-guru.eth
  • git-wiz.eth
  • shell-pro.eth
  • test-domain.eth
    … and 2 more`}</Code>

          {/* Init */}
          <H2 id="init">init</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Configure authentication for publishing. WalletConnect is recommended for production. Private key is only for testing - use a burner wallet.
          </p>
          <Code title="Usage">nayym init</Code>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div className="p-4 rounded-[10px]" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
              <span className="text-[12px] font-semibold uppercase recording-wider" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-4)' }}>WalletConnect</span>
              <p className="m-0 mt-2" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.55 }}>
                Terminal QR code. Scan with MetaMask, Rainbow, etc. 2-minute timeout. Recommended for production.
              </p>
            </div>
            <div className="p-4 rounded-[10px]" style={{ border: '1px solid #d4a03a', background: 'rgba(212,160,58,0.06)' }}>
              <div className="flex items-center gap-2 mb-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4a03a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                </svg>
                <span className="text-[12px] font-semibold uppercase recording-wider" style={{ fontFamily: 'var(--font-mono)', color: '#d4a03a' }}>Private Key</span>
              </div>
              <p className="m-0" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.55 }}>
                Only for testing. Use a burner wallet - key is stored in <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg)' }}>~/.nayym/config.json</code> with 600 permissions.
              </p>
            </div>
          </div>
          <Code title="bash">{`$ nayym init

nayym authentication setup
─────────────────────────

Choose how you want to sign transactions:
 ❯ WalletConnect (recommended)
   Private key

  Scan this QR code with your wallet app:

  ▄▄▄▄▄▄▄  ▄▄▄▄▄  ▄▄   ▄ ...

  ⚠ Make sure Sepolia is enabled in your wallet and selected when connecting.
  Waiting for connection...

✓ WalletConnect configured
  Connected account: 0x0bd...1b8`}</Code>

          {/* ==================== SYSTEM ARCHITECTURE ==================== */}
          <H2 id="architecture">System Architecture</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '15px', lineHeight: 1.65, maxWidth: '68ch' }}>
            nayym connects four systems: ENS for naming and ownership, IPFS for content storage, The Graph for indexing, and the CLI for user interaction.
          </p>

          <H3 id="the-flow">The flow</H3>
          <div className="flex flex-col gap-0">
            {[
              { title: 'ENS Registry', desc: 'Own a .eth domain on Sepolia. The ENS resolver stores text records: skill.cid, skill.version, skill.type, skill.description, skill.author.' },
              { title: 'IPFS via Lighthouse', desc: 'Skills are tar archives uploaded to IPFS through Lighthouse Web3. The returned CID goes into the ENS text record.' },
              { title: 'The Graph Indexer', desc: 'Indexes all ENS resolvers with texts containing "skill.cid". The explore command and web UI query this subgraph.' },
              { title: 'IPFS Gateways', desc: 'Install fetches tar archives through multiple gateways: lighthouseweb3.xyz, ipfs.io, dweb.link, w3s.link. 120s timeout per gateway.' },
              { title: 'Local Extraction', desc: 'Tar archives are extracted to ~/.agents/skills/. The root CID directory is stripped. Conflicts are detected and resolved interactively. Installs are recorded in ~/.agents/naym.json for clean uninstalls.' },
            ].map((s, i, arr) => (
              <div key={i} className="flex gap-4 py-4" style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--line-2)' : 'none' }}>
                <span
                  className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-medium"
                  style={{ fontFamily: 'var(--font-mono)', background: 'var(--bg-elev-2)', color: 'var(--fg-3)', border: '1px solid var(--line)' }}
                >
                  {i + 1}
                </span>
                <div>
                  <span className="text-[14px] font-medium" style={{ color: 'var(--fg)' }}>{s.title}</span>
                  <p className="m-0 mt-0.5" style={{ fontSize: '13.5px', color: 'var(--fg-3)', lineHeight: 1.55 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <H3 id="tech-stack">Tech stack</H3>
          <div className="flex flex-wrap gap-2">
            {['Node.js 20+', 'TypeScript 5.x', 'Commander.js', 'viem 2.x', 'WalletConnect', 'Lighthouse Web3', 'The Graph', 'esbuild'].map((t) => (
              <Pill key={t}>{t}</Pill>
            ))}
          </div>

          <H3 id="recording">Install Recording</H3>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Every install is recorded in <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>~/.agents/naym.json</code>. This file maps ENS domains to the skill folders they installed, enabling clean uninstalls and the <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>nayym list</code> command.
          </p>
          <Code title="naym.json">{`{
  "version": 1,
  "installs": {
    "neko.eth": {
      "skills": ["git-helper", "docker-helper"],
      "version": "1.0.0",
      "cid": "bafybeiczxrr...df7ws2ma",
      "installedAt": "2026-05-02T10:00:00.000Z"
    }
  }
}`}</Code>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div className="p-4 rounded-[10px]" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
              <span className="text-[12px] font-semibold uppercase recording-wider" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-4)' }}>Override Behavior</span>
              <p className="m-0 mt-2" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.55 }}>
                When you override-install a skill from a new domain, it is removed from the old domain's entry. If the old domain ends up with 0 skills, it is removed and a message is shown.
              </p>
            </div>
            <div className="p-4 rounded-[10px]" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
              <span className="text-[12px] font-semibold uppercase recording-wider" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-4)' }}>Unrecorded Skills</span>
              <p className="m-0 mt-2" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.55 }}>
                Folders in <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg)' }}>~/.agents/skills/</code> that are not in <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg)' }}>naym.json</code> appear as "unrecorded" in <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg)' }}>nayym list</code>. These were not installed through nayym.
              </p>
            </div>
          </div>

          <H3 id="authentication">Authentication</H3>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Publishing requires a wallet that owns the ENS domain. Two paths:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-[10px]" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
              <span className="text-[12px] font-semibold uppercase recording-wider" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-4)' }}>WalletConnect</span>
              <ol className="m-0 mt-2 pl-4 flex flex-col gap-1" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.6 }}>
                <li>CLI generates terminal QR code</li>
                <li>User scans with mobile wallet</li>
                <li>Wallet approves connection</li>
                <li>Session persists across runs - no re-scan needed</li>
                <li>viem batches all text records into one multicall tx</li>
              </ol>
            </div>
            <div className="p-4 rounded-[10px]" style={{ border: '1px solid #d4a03a', background: 'rgba(212,160,58,0.06)' }}>
              <div className="flex items-center gap-2 mb-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4a03a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                </svg>
                <span className="text-[12px] font-semibold uppercase recording-wider" style={{ fontFamily: 'var(--font-mono)', color: '#d4a03a' }}>Private Key</span>
              </div>
              <p className="m-0 mb-2" style={{ fontSize: '12.5px', color: '#d4a03a', lineHeight: 1.55 }}>
                Only for testing. Use a burner wallet.
              </p>
              <ol className="m-0 pl-4 flex flex-col gap-1" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.6 }}>
                <li>Key stored in ~/.nayym/config.json</li>
                <li>viem privateKeyToAccount derives account</li>
                <li>createWalletClient signs locally</li>
                <li>All text records batched into one multicall tx</li>
              </ol>
            </div>
          </div>

          <H3 id="error-handling">Error handling</H3>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="No auth" desc="Run nayym init to set up WalletConnect (recommended) or private key for testing only." />
            <Param name="No resolver" desc="The ENS domain has no resolver set." />
            <Param name="No skill.cid" desc="The domain has no skill.cid text record." />
            <Param name="Invalid semver" desc="Expected format: major.minor.patch" />
            <Param name="Insufficient funds" desc="Wallet needs Sepolia ETH for gas." />
            <Param name="Invalid Id" desc="WalletConnect stale session. Automatically retried with a fresh connection." />
            <Param name="Invalid skill archive" desc="Missing SKILL.md in one or more skill folders." />
            <Param name="Download failed" desc="Could not download CID from any IPFS gateway." />
          </div>

          <div className="mt-16 pt-8 text-center" style={{ borderTop: '1px solid var(--line)' }}>
            <p style={{ fontSize: '12.5px', color: 'var(--fg-4)', fontFamily: 'var(--font-mono)' }}>
              nayym CLI · Sepolia testnet · ENS Skill Store
            </p>
          </div>
        </main>
      </div>

    </div>
  );
}
