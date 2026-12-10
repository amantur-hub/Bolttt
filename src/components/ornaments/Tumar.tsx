import type { OrnamentProps } from './types';

// Tumar — triangular amulet with nested triangles and a center dot.
export default function Tumar({ size = 24, className, color }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      className={className}
      style={color ? { color } : undefined}
      aria-hidden="true"
    >
      <path d="M40 10 L72 66 L8 66 Z" strokeWidth={5} strokeLinejoin="round" />
      <path d="M40 26 L58 58 L22 58 Z" strokeWidth={3.5} strokeLinejoin="round" />
      <circle cx={40} cy={49} r={4} fill="currentColor" stroke="none" />
    </svg>
  );
}
