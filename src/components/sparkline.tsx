// components/sparkline.tsx — trendlijntje zonder assen
// Gewone SVG, geen grafiekbibliotheek. Kleur volgt `currentColor`: zet een
// tekstkleur op de wrapper. Zonder `label` is hij decoratief.

import { cn } from "@/lib/utils";

const W = 100;
const H = 28;
const PAD = 2;

export function Sparkline({ values, label, className }: { values: number[]; label?: string; className?: string }) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const range = Math.max(...values) - min;
  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * W;
    const y = range === 0 ? H / 2 : H - PAD - ((v - min) / range) * (H - PAD * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className={cn("h-7 w-24", className)}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <polygon points={`0,${H} ${points.join(" ")} ${W},${H}`} fill="currentColor" opacity={0.1} />
      <polyline points={points.join(" ")} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
