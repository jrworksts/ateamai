"use client";

import { ChangeEvent } from "react";
import { useAppState } from "@/components/providers/app-state-provider";
import { PageShell } from "@/components/ui/page-shell";

export default function ProfilePage() {
  const { profile, updateProfile } = useAppState();

  const handleInput =
    (field: keyof typeof profile) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value = event.target.type === "number" ? Number(event.target.value) : event.target.value;
      updateProfile({ [field]: value } as never);
    };

  return (
    <PageShell>
      <section className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.24em] text-ember">Profile & settings</p>
        <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">Tune the strategy around your real creative life</h1>
        <p className="mt-4 text-base leading-7 text-white/65">
          Update your discipline, goals, time capacity, and preferences to reshape the roadmap.
        </p>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-panel">
          <div className="space-y-5">
            <label className="space-y-2">
              <span className="text-sm text-white/55">Name</span>
              <input
                value={profile.name}
                onChange={handleInput("name")}
                className="w-full rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white outline-none focus:border-ember/40"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm text-white/55">Creative discipline</span>
              <select
                value={profile.creativeField}
                onChange={handleInput("creativeField")}
                className="w-full rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white outline-none focus:border-ember/40"
              >
                {["Music", "Visual Art", "Content Creation", "Design", "Film", "Writing"].map((option) => (
                  <option key={option} value={option} className="bg-[#0c1628]">
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm text-white/55">Skill level</span>
              <select
                value={profile.skillLevel}
                onChange={handleInput("skillLevel")}
                className="w-full rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white outline-none focus:border-ember/40"
              >
                {["Emerging", "Intermediate", "Advanced"].map((option) => (
                  <option key={option} value={option} className="bg-[#0c1628]">
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm text-white/55">Hours per week</span>
              <input
                type="number"
                value={profile.availableHoursPerWeek}
                onChange={handleInput("availableHoursPerWeek")}
                className="w-full rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white outline-none focus:border-ember/40"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm text-white/55">Notification preference</span>
              <select
                value={profile.notificationPreference}
                onChange={handleInput("notificationPreference")}
                className="w-full rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white outline-none focus:border-ember/40"
              >
                {["Daily", "Weekly", "Milestones only"].map((option) => (
                  <option key={option} value={option} className="bg-[#0c1628]">
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-ember/15 to-gold/10 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Current goals</p>
            <p className="mt-3 text-sm leading-7 text-white/70">{profile.goals.join(", ")}</p>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Monetization preferences</p>
            <p className="mt-3 text-sm leading-7 text-white/70">{profile.monetizationGoals.join(", ")}</p>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Primary challenges</p>
            <p className="mt-3 text-sm leading-7 text-white/70">{profile.primaryChallenges.join(", ")}</p>
          </div>
          <div className="rounded-[32px] border border-emerald-300/15 bg-emerald-300/10 p-6">
            <p className="font-display text-2xl text-white">Profile changes re-shape the roadmap automatically.</p>
            <p className="mt-3 text-sm leading-7 text-emerald-50/80">
              This keeps the product ready for a future backend or LLM-driven planning engine.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
