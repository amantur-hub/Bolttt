import type { OrnamentProps } from './types';

// 48x48 corner overlay: bold filled koshkar muyuz quarter, for card corners.
export default function CornerOrnament({ size = 48, className, color }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      className={className}
      style={{ color: color ?? 'var(--red, #C8102E)', display: 'block' }}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4 H44 M4 4 V44" />
        <path d="M4 4 C20 4 28 12 28 28" />
        <path d="M4 4 C4 20 12 28 28 28" />
      </g>
      <path d="M14 30 L20 36 L14 42 L8 36 Z" fill="currentColor" />
      <path d="M30 14 L36 20 L30 26 L24 20 Z" fill="currentColor" />
    </svg>
  );
}
