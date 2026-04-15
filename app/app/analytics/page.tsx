"use client";

import { BarChart3, Flame, Gem, Radar, TrendingUp, Wallet } from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { PageShell } from "@/components/ui/page-shell";
import { ProgressBar } from "@/components/ui/progress-bar";

export default function AnalyticsPage() {
  const { roadmap, tasks } = useAppState();
  const completed = tasks.filter((task) => task.completed).length;
  const creationConsistency = Math.min(100, 48 + completed * 7);
  const releaseCompletion = Math.min(100, 22 + completed * 10);
  const brandingMilestones = Math.min(100, 35 + completed * 8);
  const audienceMilestones = Math.min(100, 28 + completed * 6);
  const monetizationReadiness = Math.min(100, roadmap.commercializationScore + completed * 3);
  const momentum = Math.min(100, completed * 12 + 18);

  const metrics = [
    { label: "Roadmap completion", value: Math.round(roadmap.phases.reduce((sum, phase) => sum + phase.progress, 0) / roadmap.phases.length), icon: Radar },
    { label: "Creation consistency", value: creationConsistency, icon: TrendingUp },
    { label: "Releases completed", value: releaseCompletion, icon: Gem },
    { label: "Brand milestones", value: brandingMilestones, icon: BarChart3 },
    { label: "Audience growth milestones", value: audienceMilestones, icon: Flame },
    { label: "Monetization readiness", value: monetizationReadiness, icon: Wallet },
  ];

  return (
    <PageShell>
      <section className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.24em] text-ember">Progress analytics</p>
        <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">Signals that show your creative career is becoming more sustainable</h1>
        <p className="mt-4 text-base leading-7 text-white/65">
          These metrics are driven by task completion and roadmap progress so the dashboard stays connected to real action.
        </p>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div key={metric.label} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-panel">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-ember">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-white/45">
                  Live
                </div>
              </div>
              <p className="mt-5 text-sm text-white/55">{metric.label}</p>
              <p className="mt-2 font-display text-4xl text-white">{metric.value}%</p>
              <div className="mt-5">
                <ProgressBar value={metric.value} />
              </div>
            </div>
          );
        })}
      </section>

      <section className="mt-8 rounded-[32px] border border-white/10 bg-gradient-to-r from-ember/10 via-white/5 to-teal/10 p-6">
        <p className="text-sm uppercase tracking-[0.24em] text-white/45">Momentum indicator</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-display text-5xl text-white">{momentum}%</p>
            <p className="mt-3 text-sm leading-6 text-white/65">
              Your streak and execution rate suggest the system is starting to compound.
            </p>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-black/10 p-5">
            <ProgressBar value={momentum} accent="from-teal to-gold" />
            <div className="mt-5 grid gap-3 sm:grid-cols-3 text-sm text-white/65">
              <div className="rounded-2xl bg-white/5 p-4">Production vs commercialization balance is healthy.</div>
              <div className="rounded-2xl bg-white/5 p-4">One release milestone is close to complete.</div>
              <div className="rounded-2xl bg-white/5 p-4">Audience growth is ready for a stronger CTA loop.</div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
