const PALETTES = [
  ['#8ba57d', '#6b8f5e'],
  ['#5298ff', '#8b5cf6'],
  ['#22d3a4', '#3b82f6'],
  ['#f59e0b', '#ef4444'],
  ['#a78bfa', '#ec4899'],
  ['#10b981', '#06b6d4'],
  ['#f472b6', '#8b5cf6'],
  ['#fb923c', '#dc2626'],
  ['#60a5fa', '#a78bfa'],
];

export function pal(name: string): [string, string] {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return PALETTES[h % PALETTES.length] as [string, string];
}

interface EnsAvatarProps {
  name: string;
  size?: number;
}

export function EnsAvatar({ name, size = 22 }: EnsAvatarProps) {
  const [c1, c2] = pal(name);
  return (
    <span
      className="rounded-full shrink-0 inline-block"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${c1}, ${c2})`,
      }}
    />
  );
}
