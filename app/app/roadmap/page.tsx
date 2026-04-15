"use client";

import { Lightbulb, TimerReset } from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { PageShell } from "@/components/ui/page-shell";
import { ProgressBar } from "@/components/ui/progress-bar";

export default function RoadmapPage() {
  const { roadmap } = useAppState();

  return (
    <PageShell>
      <section className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.24em] text-ember">Career roadmap</p>
        <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">A strategic path from creative output to sustainable income</h1>
        <p className="mt-4 text-base leading-7 text-white/65">{roadmap.userSummary}</p>
      </section>

      <section className="mt-10 space-y-5">
        {roadmap.phases.map((phase, index) => (
          <div key={phase.id} className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-panel">
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-white/45">
                  Phase {index + 1}
                </div>
                <h2 className="mt-4 font-display text-3xl text-white">{phase.title}</h2>
                <p className="mt-2 text-sm text-white/50">{phase.timeline}</p>
                <p className="mt-4 text-sm leading-7 text-white/65">{phase.summary}</p>
                <div className="mt-6">
                  <ProgressBar value={phase.progress} />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-black/10 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">Goals</p>
                  <div className="mt-3 space-y-2 text-sm text-white/70">
                    {phase.goals.map((goal) => (
                      <div key={goal}>{goal}</div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-black/10 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">Recommended actions</p>
                  <div className="mt-3 space-y-2 text-sm text-white/70">
                    {phase.actions.map((action) => (
                      <div key={action}>{action}</div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-black/10 p-5">
                  <div className="flex items-center gap-2 text-white">
                    <TimerReset className="h-4 w-4 text-gold" />
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">Milestones</p>
                  </div>
                  <div className="mt-3 space-y-3">
                    {phase.milestones.map((milestone) => (
                      <div key={milestone.id} className="rounded-2xl bg-white/5 p-3">
                        <p className="text-sm text-white">{milestone.title}</p>
                        <p className="mt-1 text-xs text-white/50">Due in {milestone.dueInWeeks} weeks</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-black/10 p-5">
                  <div className="flex items-center gap-2 text-white">
                    <Lightbulb className="h-4 w-4 text-ember" />
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">AI suggestions</p>
                  </div>
                  <div className="mt-3 space-y-3 text-sm leading-6 text-white/70">
                    {phase.suggestions.map((suggestion) => (
                      <div key={suggestion}>{suggestion}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
