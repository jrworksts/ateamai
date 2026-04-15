"use client";

import { CheckCircle2, Circle, ClockAlert, CalendarDays, Repeat2 } from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { cn } from "@/lib/utils";

const columns = [
  { key: "Daily", label: "Daily", icon: Repeat2 },
  { key: "Weekly", label: "Weekly", icon: CalendarDays },
  { key: "Overdue", label: "Overdue", icon: ClockAlert },
  { key: "Completed", label: "Completed", icon: CheckCircle2 },
] as const;

export function TaskBoard() {
  const { tasks, toggleTask } = useAppState();

  return (
    <div className="grid gap-4 xl:grid-cols-4">
      {columns.map((column) => {
        const Icon = column.icon;
        const columnTasks = tasks.filter((task) => task.timeframe === column.key);

        return (
          <section key={column.key} className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-panel">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-white">{column.label}</h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">{columnTasks.length} tasks</p>
                </div>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {columnTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="w-full rounded-2xl border border-white/10 bg-black/10 p-4 text-left transition hover:border-white/20 hover:bg-white/5"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 text-ember">
                      {task.completed ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <p className={cn("font-medium text-white", task.completed && "line-through opacity-60")}>
                          {task.title}
                        </p>
                        <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-white/45">
                          {task.priority}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-white/60">{task.description}</p>
                      <div className="mt-3 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/35">
                        <span>{task.category}</span>
                        <span>•</span>
                        <span>{task.phaseId}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
