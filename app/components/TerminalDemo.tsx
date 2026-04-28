'use client';

import { useEffect, useRef, useState } from 'react';

interface Line {
  type: 'prompt' | 'output' | 'cmd';
  text: string;
}

const SCENES: Line[][] = [
  [
    { type: 'prompt', text: '$ ' },
    { type: 'cmd', text: 'naym publish neko.eth --ver 1.0.0 --description "AI coding assistant"' },
    { type: 'output', text: '' },
    { type: 'output', text: '  ▓ Uploading to Lighthouse...' },
    { type: 'output', text: '  ✓ Archive uploaded' },
    { type: 'output', text: '  ✓ CID: bafybeieuqn62eodxhova3gucfhuzckxl4q65jmtr5g3qw7xegivktpvuhm' },
    { type: 'output', text: '' },
    { type: 'output', text: '  ▓ Setting ENS text records...' },
    { type: 'output', text: '  ✓ skill.cid         → bafybeie...vktpvuhm' },
    { type: 'output', text: '  ✓ skill.description → AI coding assistant' },
    { type: 'output', text: '  ✓ skill.version     → 1.0.0' },
    { type: 'output', text: '  ✓ skill.author      → neko' },
    { type: 'output', text: '' },
    { type: 'output', text: '  ✨ Published to neko.eth' },
  ],
  [
    { type: 'prompt', text: '$ ' },
    { type: 'cmd', text: 'naym resolve neko.eth' },
    { type: 'output', text: '' },
    { type: 'output', text: '  Domain      neko.eth' },
    { type: 'output', text: '  Version     1.0.0' },
    { type: 'output', text: '  Author      neko' },
    { type: 'output', text: '  Description AI coding assistant' },
    { type: 'output', text: '  CID         bafybeieuqn62eodxhova3gucfhuzckxl4q65jmtr5g3qw7xegivktpvuhm' },
    { type: 'output', text: '' },
    { type: 'output', text: '  ▓ Downloading from IPFS...' },
    { type: 'output', text: '  ✓ 12 files extracted' },
    { type: 'output', text: '' },
    { type: 'output', text: '  ✓ Skill installed to ~/.agents/skills/neko.eth' },
  ],
  [
    { type: 'prompt', text: '$ ' },
    { type: 'cmd', text: 'naym explore' },
    { type: 'output', text: '' },
    { type: 'output', text: '  Published skills' },
    { type: 'output', text: '  ──────────────────────────────────' },
    { type: 'output', text: '  neko.eth     v1.0.0   AI coding assistant' },
    { type: 'output', text: '  dev1.eth     v0.2.1   Solidity linter' },
    { type: 'output', text: '  alice.eth    v2.0.0   Web3 data parser' },
    { type: 'output', text: '  bob.eth      v0.9.0   React component gen' },
    { type: 'output', text: '' },
    { type: 'output', text: '  4 skills indexed on Sepolia' },
  ],
];

const TYPING_SPEED = 35;
const OUTPUT_DELAY = 60;
const SCENE_PAUSE = 2500;

export function TerminalDemo() {
  const [lines, setLines] = useState<Line[]>([]);
  const [cursorOn, setCursorOn] = useState(true);
  const [currentCmd, setCurrentCmd] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneIndex = useRef(0);
  const lineIndex = useRef(0);
  const charIndex = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const cursorInterval = setInterval(() => setCursorOn((v) => !v), 530);
    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      while (!cancelled) {
        const scene = SCENES[sceneIndex.current];
        lineIndex.current = 0;
        setLines([]);
        setCurrentCmd('');

        while (lineIndex.current < scene.length && !cancelled) {
          const line = scene[lineIndex.current];

          if (line.type === 'cmd') {
            setIsTyping(true);
            charIndex.current = 0;
            while (charIndex.current < line.text.length && !cancelled) {
              setCurrentCmd(line.text.slice(0, charIndex.current + 1));
              charIndex.current++;
              await new Promise((r) => {
                timeoutRef.current = setTimeout(r, TYPING_SPEED + Math.random() * 20);
              });
            }
            setIsTyping(false);
            setLines((prev) => [...prev, { type: 'prompt', text: '$ ' }, { type: 'cmd', text: line.text }]);
            setCurrentCmd('');
            await new Promise((r) => {
              timeoutRef.current = setTimeout(r, 300);
            });
          } else if (line.type === 'output') {
            await new Promise((r) => {
              timeoutRef.current = setTimeout(r, line.text === '' ? 120 : OUTPUT_DELAY);
            });
            setLines((prev) => [...prev, line]);
          } else if (line.type === 'prompt') {
            // prompt is handled together with cmd
          }

          lineIndex.current++;
        }

        if (cancelled) break;

        await new Promise((r) => {
          timeoutRef.current = setTimeout(r, SCENE_PAUSE);
        });

        sceneIndex.current = (sceneIndex.current + 1) % SCENES.length;
      }
    };

    run();

    return () => {
      cancelled = true;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines, currentCmd]);

  const renderLine = (line: Line, i: number) => {
    if (line.type === 'prompt') {
      return (
        <span key={i} style={{ color: '#9bc08a' }}>
          {line.text}
        </span>
      );
    }
    if (line.type === 'cmd') {
      return (
        <span key={i} style={{ color: 'var(--fg)' }}>
          {line.text}
        </span>
      );
    }
    return (
      <span key={i} style={{ color: 'var(--fg-2)' }}>
        {line.text}
      </span>
    );
  };

  return (
    <div
      className="rounded-[10px] overflow-hidden"
      style={{
        border: '1px solid var(--line)',
        background: 'var(--bg-sunken)',
        fontFamily: 'var(--font-mono)',
        fontSize: '12px',
        lineHeight: 1.6,
      }}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-1.5 px-3 py-2"
        style={{ borderBottom: '1px solid var(--line)', background: 'var(--bg-elev)' }}
      >
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ef5350' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ffca28' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#66bb6a' }} />
        <span className="ml-2 text-[10px]" style={{ color: 'var(--fg-3)' }}>
          naym — zsh
        </span>
      </div>

      {/* Terminal body */}
      <div
        ref={containerRef}
        className="px-3 py-3 overflow-y-auto"
        style={{ height: '220px' }}
      >
        {lines.map((line, i) => (
          <div key={i} className="whitespace-pre">
            {renderLine(line, i)}
          </div>
        ))}

        {/* Active typing line */}
        {(isTyping || currentCmd) && (
          <div className="whitespace-pre">
            <span style={{ color: '#9bc08a' }}>$ </span>
            <span style={{ color: 'var(--fg)' }}>{currentCmd}</span>
            <span
              className="inline-block w-[7px] h-[15px] ml-[1px] align-text-bottom"
              style={{
                background: cursorOn ? 'var(--fg-3)' : 'transparent',
                transition: 'background 0.1s',
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
