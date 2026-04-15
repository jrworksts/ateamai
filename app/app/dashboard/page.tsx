"use client";

import { ArrowUpRight, CalendarRange, Flame, Gauge, Sparkles } from "lucide-react";
import { InsightList } from "@/components/dashboard/insight-list";
import { PriorityList } from "@/components/dashboard/priority-list";
import { useAppState } from "@/components/providers/app-state-provider";
import { PageShell } from "@/components/ui/page-shell";
import { ProgressBar } from "@/components/ui/progress-bar";
import { StatCard } from "@/components/ui/stat-card";

function DashboardContent() {
  const { profile, roadmap, tasks } = useAppState();
  const completed = tasks.filter((task) => task.completed).length;
  const milestoneCount = roadmap.phases.flatMap((phase) => phase.milestones).length;

  return (
    <PageShell>
      <section className="rounded-[36px] border border-white/10 bg-gradient-to-br from-[#16233a] via-[#10192b] to-[#0b1220] p-8 shadow-panel">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-ember">Welcome back, {profile.name}</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl text-white sm:text-5xl">
              Your AI manager is aligning creation, release strategy, and revenue readiness.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">
              Your current plan is optimized for {profile.creativeField.toLowerCase()} creators in the {profile.careerStage.toLowerCase()} stage.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <StatCard
                label="Roadmap progress"
                value={`${Math.round(roadmap.phases.reduce((sum, phase) => sum + phase.progress, 0) / roadmap.phases.length)}%`}
                detail="Across all phases"
                icon={<Gauge className="h-5 w-5 text-ember" />}
              />
              <StatCard
                label="Tasks completed"
                value={`${completed}/${tasks.length}`}
                detail="Execution momentum"
                icon={<ArrowUpRight className="h-5 w-5 text-gold" />}
              />
              <StatCard
                label="Milestones live"
                value={`${milestoneCount}`}
                detail="Goals across roadmap"
                icon={<CalendarRange className="h-5 w-5 text-teal" />}
              />
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-white/45">Current roadmap status</p>
            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm text-white/65">
                  <span>Production status</span>
                  <span>{roadmap.productionScore}%</span>
                </div>
                <ProgressBar value={roadmap.productionScore} accent="from-ember to-coral" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm text-white/65">
                  <span>Commercialization status</span>
                  <span>{roadmap.commercializationScore}%</span>
                </div>
                <ProgressBar value={roadmap.commercializationScore} accent="from-teal to-gold" />
              </div>
              <div className="rounded-2xl border border-emerald-300/15 bg-emerald-300/10 p-4">
                <div className="flex items-center gap-2 text-emerald-50">
                  <Flame className="h-4 w-4" />
                  <span className="text-sm font-medium">Momentum signal</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-emerald-50/85">
                  One more completed task will push your next milestone into a launch-ready zone.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <PriorityList />
        <InsightList />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        {roadmap.phases.slice(0, 3).map((phase) => (
          <div key={phase.id} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-panel">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-white/35">{phase.timeline}</p>
                <h3 className="mt-2 font-display text-2xl text-white">{phase.title}</h3>
              </div>
              <Sparkles className="h-5 w-5 text-ember" />
            </div>
            <p className="mt-3 text-sm leading-6 text-white/65">{phase.summary}</p>
            <div className="mt-5">
              <ProgressBar value={phase.progress} />
            </div>
            <div className="mt-5 space-y-2 text-sm text-white/65">
              {phase.actions.slice(0, 2).map((action) => (
                <div key={action} className="rounded-2xl bg-black/10 px-4 py-3">
                  {action}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </PageShell>
  );
}

export default DashboardContent;
