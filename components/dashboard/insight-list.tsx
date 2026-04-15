"use client";

import { AlertTriangle, Compass, Sparkles, TrendingUp } from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";

const iconMap = {
  Momentum: TrendingUp,
  Focus: Compass,
  Risk: AlertTriangle,
  Opportunity: Sparkles,
};

export function InsightList() {
  const { insights } = useAppState();

  return (
    <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#152133] to-[#0d1625] p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.24em] text-white/45">AI insights</p>
      <div className="mt-5 space-y-4">
        {insights.slice(0, 4).map((insight) => {
          const Icon = iconMap[insight.type];

          return (
            <div key={insight.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-ember">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium text-white">{insight.title}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">{insight.type}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-white/65">{insight.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
