'use client';

import { ThemeToggle } from '../components/ThemeToggle';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'commands', label: 'Commands' },
  { id: 'publish', label: 'naym publish' },
  { id: 'resolve', label: 'naym resolve' },
  { id: 'install', label: 'naym install' },
  { id: 'explore', label: 'naym explore' },
  { id: 'init', label: 'naym init' },
  { id: 'auth', label: 'Authentication' },
  { id: 'publish-flow', label: 'Publish Flow' },
  { id: 'install-flow', label: 'Install Flow' },
  { id: 'formats', label: 'File Formats' },
  { id: 'errors', label: 'Error Codes' },
  { id: 'examples', label: 'Examples' },
  { id: 'development', label: 'Development' },
];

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

function H2({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <h2
      id={id}
      className="mt-14 mb-5 scroll-mt-24"
      style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(24px, 3vw, 32px)',
        fontWeight: 400,
        letterSpacing: '-0.02em',
        color: 'var(--fg)',
      }}
    >
      {children}
    </h2>
  );
}

function H3({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h3
      id={id}
      className="mt-10 mb-3 scroll-mt-24"
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '15px',
        fontWeight: 600,
        letterSpacing: '-0.01em',
        color: 'var(--fg)',
      }}
    >
      {children}
    </h3>
  );
}

function Param({ name, desc, required }: { name: string; desc: string; required?: boolean }) {
  return (
    <div className="flex gap-3 py-2" style={{ borderBottom: '1px solid var(--line-2)' }}>
      <code
        className="shrink-0 text-[12.5px]"
        style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)', minWidth: '140px' }}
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

function Step({ num, title, desc, last }: { num: string; title: string; desc: string; last?: boolean }) {
  return (
    <div className="flex gap-4 py-4" style={{ borderBottom: last ? 'none' : '1px solid var(--line-2)' }}>
      <span
        className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-medium"
        style={{ fontFamily: 'var(--font-mono)', background: 'var(--bg-elev-2)', color: 'var(--fg-3)', border: '1px solid var(--line)' }}
      >
        {num}
      </span>
      <div>
        <span className="text-[14px] font-medium" style={{ color: 'var(--fg)' }}>{title}</span>
        <p className="m-0 mt-0.5" style={{ fontSize: '13.5px', color: 'var(--fg-3)', lineHeight: 1.55 }}>{desc}</p>
      </div>
    </div>
  );
}

export default function DocsPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      <div className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 flex gap-10" style={{ paddingBottom: '100px' }}>
        {/* Sidebar */}
        <aside className="hidden lg:block w-[220px] shrink-0">
          <div className="sticky top-10">
            <a
              href="/"
              className="inline-flex items-center gap-2 no-underline transition-colors mb-8"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg-3)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
              </svg>
              naym
            </a>
            <nav className="flex flex-col gap-0.5">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="px-2.5 py-1.5 rounded-md text-[12.5px] no-underline transition-colors"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-3)' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--fg)';
                    (e.currentTarget as HTMLAnchorElement).style.background = 'var(--bg-elev-2)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--fg-3)';
                    (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                  }}
                >
                  {s.label}
                </a>
              ))}
            </nav>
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
              <a href="/" className="no-underline transition-colors hover:text-[var(--fg)]" style={{ color: 'var(--fg-4)' }}>
                naym
              </a>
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
              CLI Documentation
            </h1>
            <p className="m-0" style={{ color: 'var(--fg-3)', fontSize: '15px', maxWidth: '60ch', lineHeight: 1.6 }}>
              Complete reference for the naym command-line tool. Publish, discover, and install AI agent skills via ENS and IPFS.
            </p>
          </div>

          {/* Overview */}
          <H2 id="overview">Overview</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65, maxWidth: '68ch' }}>
            naym is a command-line tool for publishing, discovering, and installing AI agent skills via ENS domains and IPFS. Skills are tar archives stored on IPFS, with the CID written to an ENS domain as a text record (<code style={{ color: '#9bc08a', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>skill.cid</code>). Additional metadata is stored as additional ENS text records.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <Pill>Sepolia testnet</Pill>
            <Pill>ENS Registry</Pill>
            <Pill>IPFS</Pill>
            <Pill>The Graph</Pill>
            <Pill>WalletConnect</Pill>
          </div>

          {/* Commands */}
          <H2 id="commands">Commands</H2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { cmd: 'publish', desc: 'Publish skills to an ENS domain' },
              { cmd: 'resolve', desc: 'Show skill metadata for a domain' },
              { cmd: 'install', desc: 'Install skills from an ENS domain' },
              { cmd: 'explore', desc: 'List all published skills' },
              { cmd: 'init', desc: 'Configure authentication' },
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
                <code style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--fg)', fontWeight: 500 }}>
                  naym {c.cmd}
                </code>
                <p className="m-0 mt-1" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.5 }}>
                  {c.desc}
                </p>
              </a>
            ))}
          </div>

          {/* Publish */}
          <H2 id="publish">naym publish</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Publish skills to an ENS domain. Uploads a tar archive to IPFS and writes the CID to ENS text records.
          </p>
          <H3>Usage</H3>
          <Code title="bash">naym publish [domain] [options]</Code>
          <H3>Arguments</H3>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="domain" desc="ENS domain to publish to (e.g. neko.eth). Optional — if omitted, fetches domains from The Graph and prompts interactive selection." />
          </div>
          <H3>Options</H3>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="--ver &lt;version&gt;" desc="Required. Semver version (e.g. 1.0.0)." required />
            <Param name="--type &lt;type&gt;" desc="Publish type: group or single. Default: group." />
            <Param name="--path &lt;path&gt;" desc="Path to a single skill folder. Only used when --type=single." />
            <Param name="--description &lt;text&gt;" desc="Skill description. Stored as skill.description ENS text record." />
            <Param name="--author &lt;name&gt;" desc="Skill author. Stored as skill.author ENS text record." />
            <Param name="--rpc &lt;url&gt;" desc="Ethereum RPC URL. Overrides ETH_RPC_URL env var." />
          </div>
          <H3>Behavior</H3>
          <ul className="flex flex-col gap-2 pl-0" style={{ listStyle: 'none', color: 'var(--fg-2)', fontSize: '14px', lineHeight: 1.65 }}>
            <li className="flex gap-2"><span style={{ color: 'var(--fg-4)' }}>─</span>For <strong style={{ color: 'var(--fg)' }}>group</strong> type: uploads entire <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>~/.agents/skills/</code> directory</li>
            <li className="flex gap-2"><span style={{ color: 'var(--fg-4)' }}>─</span>For <strong style={{ color: 'var(--fg)' }}>single</strong> type: uploads one skill folder. If <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>--path</code> is omitted, lists skills and prompts interactive selection.</li>
            <li className="flex gap-2"><span style={{ color: 'var(--fg-4)' }}>─</span>Uploads via Lighthouse Web3 SDK</li>
            <li className="flex gap-2"><span style={{ color: 'var(--fg-4)' }}>─</span>Sets ENS text records: <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>skill.cid</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>skill.version</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>skill.type</code>, and optional description/author</li>
            <li className="flex gap-2"><span style={{ color: 'var(--fg-4)' }}>─</span>Requires authentication via <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>naym init</code></li>
          </ul>
          <H3>Example</H3>
          <Code title="bash">{`$ naym publish neko.eth --ver 1.0.0 --type group
▓ Fetching your ENS domains...
✓ 2 domains found

Select a domain to publish to:
  1. smartagent.eth
  2. neko.eth

Enter number: 2
▓ Uploading to Lighthouse (group)...
✓ Archive uploaded
✓ CID: bafybeiczxrrbqah5qbxlqo52bc5yroq5wgwrbszbkggty56av3df7ws2ma

▓ Setting ENS text records...
✓ skill.cid     → bafybeiczxrr...df7ws2ma
✓ skill.version → 1.0.0
✓ skill.type    → group
✨ Published to neko.eth`}</Code>

          {/* Resolve */}
          <H2 id="resolve">naym resolve</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Show skill metadata for an ENS domain. A dry run — no files are downloaded.
          </p>
          <H3>Usage</H3>
          <Code title="bash">naym resolve &lt;domain&gt; [options]</Code>
          <H3>Options</H3>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="--rpc &lt;url&gt;" desc="Ethereum RPC URL" />
          </div>
          <H3>Example</H3>
          <Code title="bash">{`$ naym resolve neko.eth
▓ Resolving ENS records...
✓ Records resolved

Domain      neko.eth
Type        group
Version     1.0.0
Author      neko
Description Test skill publish
CID         bafybeiczxrr...df7ws2ma

Web         https://naymm.xyz/neko`}</Code>

          {/* Install */}
          <H2 id="install">naym install</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Install skills from an ENS domain to <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>~/.agents/skills/</code>. Alias: <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>naym i</code>.
          </p>
          <H3>Usage</H3>
          <Code title="bash">{`naym install <domain> [options]
naym i <domain> [options]`}</Code>
          <H3>Options</H3>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="-y, --yes" desc="Auto-confirm without prompts. Only skips the 'Proceed with install?' prompt. Conflicts always prompt regardless of -y." />
            <Param name="--rpc &lt;url&gt;" desc="Ethereum RPC URL" />
          </div>
          <H3>Behavior</H3>
          <ol className="flex flex-col gap-2 pl-5" style={{ color: 'var(--fg-2)', fontSize: '14px', lineHeight: 1.65 }}>
            <li>Resolves ENS records (same as resolve command)</li>
            <li>Downloads tar archive from IPFS using multiple gateways</li>
            <li>Detects conflicts: compares incoming directories against existing ones</li>
            <li>If conflicts exist, prompts for override strategy</li>
            <li>If no conflicts and -y not passed, prompts to proceed</li>
            <li>Extracts tar into <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>~/.agents/skills/</code> (strips root CID directory)</li>
          </ol>
          <H3>Example — clean install</H3>
          <Code title="bash">{`$ naym i neko.eth -y
▓ Resolving ENS records...
✓ Records resolved

Domain      neko.eth
Type        group
Version     1.0.0
Author      neko
Description Test skill publish
CID         bafybeiczxrr...df7ws2ma

▓ Downloading from IPFS...
✓ Archive downloaded

✓ 24 files extracted

✓ Skill installed to ~/.agents/skills/`}</Code>

          {/* Explore */}
          <H2 id="explore">naym explore</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            List published skills indexed by The Graph.
          </p>
          <H3>Usage</H3>
          <Code title="bash">naym explore [options]</Code>
          <H3>Options</H3>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="--rpc &lt;url&gt;" desc="Ethereum RPC URL (used for fetching per-domain metadata)" />
          </div>
          <H3>Example</H3>
          <Code title="bash">{`$ naym explore
▓ Fetching from The Graph...
✓ Skills indexed

Published skills
──────────────────────────────────
neko.eth       1.0.0    Test skill publish
smartagent.eth 1.0.0    —

2 skills indexed on Sepolia`}</Code>

          {/* Init */}
          <H2 id="init">naym init</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Configure authentication for publishing. Supports WalletConnect (recommended) or private key.
          </p>
          <H3>Usage</H3>
          <Code title="bash">naym init</Code>
          <H3>Methods</H3>
          <div className="rounded-[10px] overflow-hidden mb-4" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <div className="px-4 py-3" style={{ borderBottom: '1px solid var(--line-2)' }}>
              <span className="text-[12.5px] font-medium" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}>WalletConnect</span>
              <p className="m-0 mt-1" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.5 }}>
                Generates a terminal QR code. Scan with MetaMask, Rainbow, or any wallet app. Connection timeout: 2 minutes.
              </p>
            </div>
            <div className="px-4 py-3">
              <span className="text-[12.5px] font-medium" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}>Private Key</span>
              <p className="m-0 mt-1" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.5 }}>
                Stores key in <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg)' }}>~/.naym/config.json</code> with 600 permissions. Only recommended for burner wallets on testnet.
              </p>
            </div>
          </div>
          <H3>Example</H3>
          <Code title="bash">{`$ naym init

naym authentication setup
─────────────────────────

Choose how you want to sign transactions:
  1. WalletConnect (recommended)
  2. Private key

Enter 1 or 2: 2

⚠ WARNING
Storing private keys on disk is not recommended for production use.
Only use this option with a burner wallet for testing.

Do you understand the risks and want to continue (yes/no)? yes

Enter private key (0x...): 0xf788eb06b9655832bd557ab5eb6a941a1b87680aeb85daee3a306bf5057a0280

✓ Private key saved to ~/.naym/config.json (permissions: 600)`}</Code>

          {/* Auth */}
          <H2 id="auth">Authentication</H2>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Publishing requires a wallet that owns the ENS domain. Two methods are supported.
          </p>
          <H3>WalletConnect</H3>
          <ol className="flex flex-col gap-2 pl-5" style={{ color: 'var(--fg-2)', fontSize: '14px', lineHeight: 1.65 }}>
            <li>User runs <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>naym publish</code></li>
            <li>CLI checks config for <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>auth.method === 'walletConnect'</code></li>
            <li>Initializes WalletConnect Ethereum Provider</li>
            <li>Generates terminal QR code using the qrcode package</li>
            <li>User scans QR with mobile wallet app</li>
            <li>Wallet approves connection</li>
            <li>viem <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>createWalletClient</code> uses the provider for signing</li>
            <li>Each setText call is signed and sent via the connected wallet</li>
          </ol>
          <H3>Private Key</H3>
          <ol className="flex flex-col gap-2 pl-5" style={{ color: 'var(--fg-2)', fontSize: '14px', lineHeight: 1.65 }}>
            <li>User runs <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>naym publish</code></li>
            <li>CLI reads key from <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>~/.naym/config.json</code></li>
            <li>viem <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>privateKeyToAccount</code> derives the account</li>
            <li>viem <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>createWalletClient</code> signs locally</li>
            <li>Each setText call is signed locally and sent via RPC</li>
          </ol>
          <div className="mt-5 p-4 rounded-[10px]" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev-2)' }}>
            <p className="m-0" style={{ fontSize: '13px', color: 'var(--fg-3)', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--fg)' }}>Security note:</strong> Private keys are stored in <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--fg)' }}>~/.naym/config.json</code> with 600 permissions (owner read/write only). No encryption is applied — intentionally simple for testnet use. Only use burner wallets.
            </p>
          </div>

          {/* Publish Flow */}
          <H2 id="publish-flow">Publish Flow</H2>
          <Step num="1" title="Validate inputs" desc="Check semver validity, type is group or single, resolve source path." />
          <Step num="2" title="Upload to IPFS" desc="Call lighthouse.upload(sourcePath, LIGHTHOUSE_API_KEY). Lighthouse returns { data: { Hash: cid } }." />
          <Step num="3" title="Load auth config" desc="Read ~/.naym/config.json. If missing: error No authentication configured." />
          <Step num="4" title="Set ENS text records" desc="For each metadata field, call resolver.setText(node, key, value). Each record requires a separate transaction. Wait for receipt after each." />
          <Step num="5" title="Print results" desc="Format CID (first 12 chars + ... + last 8), print each record, show success message." last />

          {/* Install Flow */}
          <H2 id="install-flow">Install Flow</H2>
          <Step num="1" title="Resolve ENS" desc="Read skill.cid, skill.type, skill.version, skill.author, skill.description. Error if no skill.cid." />
          <Step num="2" title="Download from IPFS" desc="Try gateways in order with 120s timeout each. Download as tar buffer." />
          <Step num="3" title="Conflict detection" desc="Peek top-level directories from tar buffer. List existing directories in ~/.agents/skills/. Find intersection." />
          <Step num="4" title="Handle conflicts" desc="Group type: Override all / Pick individually / Abort. Single type: Override existing (y/n)?" />
          <Step num="5" title="Extract" desc="Extract tar into ~/.agents/skills/. Strip first path component (root CID directory). Respect skipDirs." />
          <Step num="6" title="Print results" desc="Show file count and install destination." last />

          {/* File Formats */}
          <H2 id="formats">File Formats</H2>
          <H3>Skill Archive Format</H3>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Skills are packaged as tar archives uploaded to IPFS. The tar includes a root directory (the CID hash), which is stripped during extraction.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div className="p-4 rounded-[10px]" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
              <span className="text-[12px] font-semibold uppercase tracking-wider" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-4)' }}>Group</span>
              <Code>~/.agents/skills/
  git-helper/
    SKILL.md
  docker-helper/
    SKILL.md</Code>
            </div>
            <div className="p-4 rounded-[10px]" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
              <span className="text-[12px] font-semibold uppercase tracking-wider" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-4)' }}>Single</span>
              <Code>git-helper/
  SKILL.md</Code>
            </div>
          </div>
          <H3>SKILL.md Format</H3>
          <p style={{ color: 'var(--fg-2)', fontSize: '14.5px', lineHeight: 1.65 }}>
            Every skill must have a <code style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)' }}>SKILL.md</code> file at its root.
          </p>
          <Code title="SKILL.md">{`---
name: skill-name
description: What this skill does and when to use it.
---

# Skill Name

## Section
Instructions...`}</Code>
          <div className="mt-4 rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <div className="px-4 py-2.5" style={{ borderBottom: '1px solid var(--line-2)', background: 'var(--bg-elev-2)' }}>
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-4)' }}>Frontmatter fields</span>
            </div>
            <div className="px-4 py-2" style={{ borderBottom: '1px solid var(--line-2)' }}>
              <code className="text-[12.5px]" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}>name</code>
              <span className="text-[13px] ml-2" style={{ color: 'var(--fg-3)' }}>Skill identifier (used by the system)</span>
            </div>
            <div className="px-4 py-2">
              <code className="text-[12.5px]" style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}>description</code>
              <span className="text-[13px] ml-2" style={{ color: 'var(--fg-3)' }}>Trigger description (used by the system to decide when to load the skill)</span>
            </div>
          </div>

          {/* Error Codes */}
          <H2 id="errors">Error Codes</H2>
          <H3>Authentication</H3>
          <div className="rounded-[10px] overflow-hidden mb-4" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="No auth" desc="No authentication configured. Run naym init to set up WalletConnect or a private key." />
            <Param name="No wallet" desc="No wallet configured. Run naym init to set up authentication." />
            <Param name="Invalid key" desc="Invalid private key format. Must start with 0x" />
          </div>
          <H3>Network</H3>
          <div className="rounded-[10px] overflow-hidden mb-4" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="Insufficient funds" desc="Insufficient funds to pay for gas. Make sure your wallet has enough Sepolia ETH." />
            <Param name="RPC failure" desc="Failed to connect to Ethereum node. Check your RPC URL or network connection." />
          </div>
          <H3>Domain</H3>
          <div className="rounded-[10px] overflow-hidden mb-4" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="No resolver" desc="no resolver set for {domain}" />
            <Param name="No skill.cid" desc="No skill.cid text record found for {domain}" />
          </div>
          <H3>Validation</H3>
          <div className="rounded-[10px] overflow-hidden mb-4" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="Invalid semver" desc="Invalid semver: X. Expected format: major.minor.patch" />
            <Param name="Invalid type" desc="Invalid type: X. Expected: group or single" />
            <Param name="Invalid selection" desc="Invalid selection (interactive picker)" />
          </div>
          <H3>Upload / Download</H3>
          <div className="rounded-[10px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            <Param name="No API key" desc="LIGHTHOUSE_API_KEY not set; pass --api-key or set the environment variable" />
            <Param name="Empty CID" desc="upload succeeded but CID is empty" />
            <Param name="Download failed" desc="failed to download CID {cid} from IPFS" />
          </div>

          {/* Examples */}
          <H2 id="examples">Examples</H2>
          <H3>Publish a group of skills</H3>
          <Code title="bash">naym publish neko.eth --ver 1.0.0 --type group --description "My skills" --author neko</Code>
          <H3>Publish a single skill</H3>
          <Code title="bash">naym publish smartagent.eth --ver 2.0.0 --type single --path ~/.agents/skills/git-helper</Code>
          <H3>Publish without specifying domain</H3>
          <Code title="bash">naym publish --ver 1.0.0 --type group</Code>
          <H3>Resolve a domain</H3>
          <Code title="bash">naym resolve neko.eth</Code>
          <H3>Install a skill</H3>
          <Code title="bash">naym install neko.eth</Code>
          <H3>Install with auto-confirm</H3>
          <Code title="bash">naym i neko.eth -y</Code>
          <H3>Explore all skills</H3>
          <Code title="bash">naym explore</Code>
          <H3>Configure auth</H3>
          <Code title="bash">naym init</Code>

          {/* Development */}
          <H2 id="development">Development</H2>
          <H3>Build</H3>
          <Code title="bash">{`npm run build
# Runs tsc --noEmit (type check)
# Runs esbuild (bundle to dist/naym.cjs)
# Runs chmod +x (make executable)`}</Code>
          <H3>Test</H3>
          <Code title="bash">npm test</Code>
          <H3>Install globally</H3>
          <Code title="bash">{`npm link
# or
npm install -g .`}</Code>
          <H3>Package structure</H3>
          <Code>{`src/
  index.ts              Entry point, registers all commands
  commands/
    publish.ts          Publish command
    resolve.ts          Resolve command
    install.ts          Install command
    explore.ts          Explore command
    init.ts             Init command
  lib/
    ens.ts              ENS contract interactions
    config.ts           Config file read/write
    install.ts          IPFS download and tar extraction
    lighthouse.ts       Lighthouse IPFS upload
    thegraph.ts         The Graph queries
    walletconnect.ts    WalletConnect integration
    namehash.ts         ENS namehash utilities
  types/
    tar-stream.d.ts     Type declarations`}</Code>

          <div className="mt-16 pt-8 text-center" style={{ borderTop: '1px solid var(--line)' }}>
            <p style={{ fontSize: '12.5px', color: 'var(--fg-4)', fontFamily: 'var(--font-mono)' }}>
              naym CLI · Sepolia testnet · ENS Skill Store
            </p>
          </div>
        </main>
      </div>

      {/* Bottom theme toggle */}
      <div className="flex justify-center pb-8">
        <ThemeToggle />
      </div>
    </div>
  );
}
