import { formatPercent } from "@/lib/utils";

export function ProgressBar({ value, accent = "from-ember to-gold" }: { value: number; accent?: string }) {
  return (
    <div className="space-y-2">
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${accent} transition-all duration-500`}
          style={{ width: `${value}%` }}
        />
      </div>
      <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">{formatPercent(value)}</div>
    </div>
  );
}
