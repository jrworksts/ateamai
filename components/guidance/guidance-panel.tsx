"use client";

import { Bot, MoveRight } from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";

export function GuidancePanel() {
  const { aiRecommendations, activePrompt, setActivePrompt } = useAppState();
  const activeRecommendation =
    aiRecommendations.find((item) => item.prompt === activePrompt) ?? aiRecommendations[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-panel">
        <p className="text-sm uppercase tracking-[0.24em] text-white/45">Prompt library</p>
        <div className="mt-5 space-y-3">
          {aiRecommendations.map((prompt) => (
            <button
              key={prompt.id}
              type="button"
              onClick={() => setActivePrompt(prompt.prompt)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                prompt.prompt === activePrompt
                  ? "border-ember/40 bg-ember/10 text-white"
                  : "border-white/10 bg-black/10 text-white/75 hover:bg-white/5"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-medium">{prompt.prompt}</span>
                <MoveRight className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#1b2840] via-[#11192a] to-[#0b1220] p-6 shadow-panel">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-ember">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-white/40">AI manager response</p>
            <h3 className="font-display text-2xl text-white">{activeRecommendation.prompt}</h3>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Recommendation</p>
            <p className="mt-3 text-lg leading-8 text-white">{activeRecommendation.recommendation}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Reasoning</p>
            <p className="mt-3 text-sm leading-7 text-white/70">{activeRecommendation.reasoning}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Action steps</p>
            <div className="mt-3 space-y-3">
              {activeRecommendation.actionSteps.map((step, index) => (
                <div key={step} className="flex gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm text-white">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-sm leading-6 text-white/75">{step}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="inline-flex rounded-full border border-emerald-300/15 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-50">
            Timeline: {activeRecommendation.timeline}
          </div>
        </div>
      </section>
    </div>
  );
}
