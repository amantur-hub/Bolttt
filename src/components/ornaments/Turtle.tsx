import type { OrnamentProps } from './types';

// Turtle: filled diamond shell with four diamond legs and a diamond head.
export default function Turtle({ size = 24, className, color }: OrnamentProps) {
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
      {/* legs */}
      <path d="M20 30 L30 40 L20 50 L10 40 Z" fill="currentColor" />
      <path d="M80 30 L90 40 L80 50 L70 40 Z" fill="currentColor" />
      <path d="M20 62 L30 72 L20 82 L10 72 Z" fill="currentColor" />
      <path d="M80 62 L90 72 L80 82 L70 72 Z" fill="currentColor" />
      {/* head */}
      <path d="M50 4 L60 16 L50 28 L40 16 Z" fill="currentColor" />
      {/* shell */}
      <path d="M50 24 L78 56 L50 88 L22 56 Z" fill="currentColor" />
      {/* shell pattern cutout */}
      <path d="M50 40 L62 56 L50 72 L38 56 Z" fill="var(--cream, #FFF8E7)" opacity={0.9} />
      <path d="M50 50 L55 56 L50 62 L45 56 Z" fill="currentColor" />
    </svg>
  );
}
