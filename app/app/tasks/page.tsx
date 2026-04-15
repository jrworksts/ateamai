"use client";

import { CheckCheck, ListTodo } from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { TaskBoard } from "@/components/tasks/task-board";
import { PageShell } from "@/components/ui/page-shell";

export default function TasksPage() {
  const { tasks } = useAppState();
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <PageShell>
      <section className="flex flex-col gap-6 rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-panel lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-ember">Action center</p>
          <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">The clearest path from intention to execution</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">
            Tasks are generated from your roadmap so the work feels strategic, not random.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-black/10 p-5">
            <ListTodo className="h-5 w-5 text-ember" />
            <p className="mt-4 text-sm text-white/55">Open tasks</p>
            <p className="mt-1 font-display text-3xl text-white">{tasks.length - completedCount}</p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-black/10 p-5">
            <CheckCheck className="h-5 w-5 text-teal" />
            <p className="mt-4 text-sm text-white/55">Completed</p>
            <p className="mt-1 font-display text-3xl text-white">{completedCount}</p>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <TaskBoard />
      </section>
    </PageShell>
  );
}
