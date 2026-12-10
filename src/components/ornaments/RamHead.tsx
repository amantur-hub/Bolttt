import type { OrnamentProps } from './types';

// Ram head: diamond face with two horn scrolls on the sides and a small
// triangular cutout — bold filled silhouette.
export default function RamHead({ size = 24, className, color }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      className={className}
      style={color ? { color } : undefined}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {/* horns */}
      <g stroke="currentColor" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M36 44 C22 44 12 34 14 22 C16 12 26 10 30 17 C33 23 28 29 23 27" />
        <path d="M64 44 C78 44 88 34 86 22 C84 12 74 10 70 17 C67 23 72 29 77 27" />
      </g>
      {/* face */}
      <path d="M50 96 L32 72 L50 48 L68 72 Z" fill="currentColor" />
      {/* cutout */}
      <path d="M50 62 L55 72 L50 78 L45 72 Z" fill="var(--cream, #FFF8E7)" />
      {/* eyes */}
      <circle cx={42} cy={70} r={2.5} fill="var(--cream, #FFF8E7)" />
      <circle cx={58} cy={70} r={2.5} fill="var(--cream, #FFF8E7)" />
    </svg>
  );
}
