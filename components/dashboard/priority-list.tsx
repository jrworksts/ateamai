"use client";

import { ArrowRight, Clock3 } from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";

export function PriorityList() {
  const { tasks } = useAppState();
  const priorities = tasks.filter((task) => !task.completed).slice(0, 4);

  return (
    <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-panel">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-white/45">This week</p>
          <h3 className="mt-2 font-display text-2xl text-white">Priority stack</h3>
        </div>
        <Clock3 className="h-5 w-5 text-ember" />
      </div>
      <div className="mt-6 space-y-4">
        {priorities.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/10 px-4 py-4"
          >
            <div>
              <p className="font-medium text-white">{task.title}</p>
              <p className="mt-1 text-sm text-white/55">{task.description}</p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.16em] text-white/55">
              {task.priority}
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
