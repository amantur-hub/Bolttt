import type { OrnamentProps } from './types';

// Tunduk per the Kyrgyz flag: thick outer ring, inner ring, six curved
// poles in two crossing groups, 40 thick rays around.
export default function Tunduk({ size = 24, className, color }: OrnamentProps) {
  const rays = Array.from({ length: 40 }, (_, i) => (i * Math.PI) / 20);
  // 6 poles: two groups of three, crossing at an angle
  const poles = Array.from({ length: 6 }, (_, i) => {
    const angle = (i * Math.PI) / 3 + Math.PI / 6;
    return { angle, side: i % 2 === 0 ? 1 : -1 };
  });

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      className={className}
      style={color ? { color } : undefined}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <circle cx={50} cy={50} r={40} strokeWidth={6} />
      <circle cx={50} cy={50} r={30} strokeWidth={4} />
      {poles.map(({ angle, side }, i) => {
        // curved pole: starts at center, bows sideways, ends on the inner ring
        const cx = 50 + side * 18 * Math.cos(angle + Math.PI / 2);
        const cy = 50 + side * 18 * Math.sin(angle + Math.PI / 2);
        const ex = 50 + 27 * Math.cos(angle);
        const ey = 50 + 27 * Math.sin(angle);
        return (
          <path
            key={`pole-${i}`}
            d={`M50 50 Q ${cx} ${cy} ${ex} ${ey}`}
            strokeWidth={5}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={50} cy={50} r={5} fill="currentColor" stroke="none" />
      {rays.map((a, i) => (
        <line
          key={`ray-${i}`}
          x1={50 + 44 * Math.cos(a)}
          y1={50 + 44 * Math.sin(a)}
          x2={50 + 50 * Math.cos(a)}
          y2={50 + 50 * Math.sin(a)}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
