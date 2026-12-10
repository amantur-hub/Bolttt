import Tunduk from './Tunduk';

interface OrnamentDividerProps {
  className?: string;
  color?: string;
}

// Thin section divider: line — small diamond with a tunduk in the center — line.
export default function OrnamentDivider({ className, color }: OrnamentDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className ?? ''}`}
      style={{ color: color ?? 'var(--red, #C8102E)' }}
      aria-hidden="true"
    >
      <span className="h-px flex-1" style={{ background: 'currentColor', opacity: 0.35 }} />
      <span className="relative flex h-7 w-7 shrink-0 items-center justify-center">
        <svg viewBox="0 0 28 28" width={28} height={28} fill="none" stroke="currentColor" strokeWidth={2} preserveAspectRatio="xMidYMid meet">
          <path d="M14 2 L26 14 L14 26 L2 14 Z" />
        </svg>
        <Tunduk size={16} className="absolute" />
      </span>
      <span className="h-px flex-1" style={{ background: 'currentColor', opacity: 0.35 }} />
    </div>
  );
}
