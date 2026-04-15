import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  detail,
  icon,
  className,
}: {
  label: string;
  value: string;
  detail: string;
  icon: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-panel backdrop-blur", className)}>
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
        {icon}
      </div>
      <p className="text-sm text-white/55">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">{value}</p>
      <p className="mt-2 text-sm text-white/65">{detail}</p>
    </div>
  );
}
