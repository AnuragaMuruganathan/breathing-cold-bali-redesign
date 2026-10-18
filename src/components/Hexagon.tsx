/** The nested-hexagon line motif from the BreathingCold logo. */
export default function Hexagon({ className, rings = 5 }: { className?: string; rings?: number }) {
  return (
    <svg viewBox="0 0 100 115" fill="none" aria-hidden className={className}>
      {Array.from({ length: rings }, (_, i) => {
        const s = 1 - i * (0.62 / rings);
        const w = 50 * s, h = 57.5 * s;
        return (
          <path
            key={i}
            d={`M50 ${57.5 - h} L${50 + w} ${57.5 - h / 2} L${50 + w} ${57.5 + h / 2} L50 ${57.5 + h} L${50 - w} ${57.5 + h / 2} L${50 - w} ${57.5 - h / 2} Z`}
            stroke="currentColor"
            strokeWidth="0.6"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}
