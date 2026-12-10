interface ShyrdakTileProps {
  size?: number;
  className?: string;
  color?: string;
  opacity?: number;
}

// Shyrdak tile 120x120 — carpet-like filled diamonds (red/yellow/navy/cream)
// with a koshkar muyuz center. Standalone square tile, never stretched.
export default function ShyrdakTile({ size = 120, className, color, opacity }: ShyrdakTileProps) {
  void color;
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      style={{ opacity, display: 'block' }}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <rect width="120" height="120" fill="#1B2A41" />
      <path d="M60 6 L114 60 L60 114 L6 60 Z" fill="#C8102E" />
      <path d="M60 20 L100 60 L60 100 L20 60 Z" fill="#F9C80E" />
      <path d="M60 34 L86 60 L60 86 L34 60 Z" fill="#1B2A41" />
      <g stroke="#C8102E" strokeWidth={7} strokeLinecap="round" fill="none">
        <path d="M60 74 C68 74 79 69 79 60 C79 52 72 49 67 53 C63 56 64 62 69 62" />
        <path d="M60 74 C52 74 41 69 41 60 C41 52 48 49 53 53 C57 56 56 62 51 62" />
      </g>
      <circle cx="60" cy="74" r="5" fill="#C8102E" />
      <g stroke="#F9C80E" strokeWidth={4} strokeLinecap="round" fill="none">
        <path d="M0 0 C12 0 17 6 17 17 M0 0 C0 12 6 17 17 17" />
        <path d="M120 0 C108 0 103 6 103 17 M120 0 C120 12 114 17 103 17" />
        <path d="M0 120 C12 120 17 114 17 103 M0 120 C0 108 6 103 17 103" />
        <path d="M120 120 C108 120 103 114 103 103 M120 120 C120 108 114 103 103 103" />
      </g>
    </svg>
  );
}
