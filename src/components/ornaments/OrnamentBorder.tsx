import { tumarStripTile } from './tiles';

interface OrnamentBorderProps {
  height?: number;
  className?: string;
  color?: string;
}

// Horizontal strip: seamless geometric tumar and shyrdak motif, repeated without stretching.
export default function OrnamentBorder({ height = 32, className, color }: OrnamentBorderProps) {
  const c = color ?? 'var(--yellow, #F9C80E)';
  return (
    <div
      className={className}
      style={{
        height,
        backgroundImage: tumarStripTile(c),
        backgroundRepeat: 'repeat-x',
        backgroundSize: '96px 32px',
        backgroundPosition: 'left top',
      }}
      aria-hidden="true"
    />
  );
}
