"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { PageShell } from "@/components/ui/page-shell";
import { ProgressBar } from "@/components/ui/progress-bar";
import { defaultProfile } from "@/lib/mock-data";
import { CareerStage, CreativeField, MonetizationGoal, SkillLevel, UserProfile } from "@/lib/types";

const fieldOptions: CreativeField[] = ["Music", "Visual Art", "Content Creation", "Design", "Film", "Writing"];
const skillOptions: SkillLevel[] = ["Emerging", "Intermediate", "Advanced"];
const stageOptions: CareerStage[] = ["Starting Out", "Building Momentum", "Growing Audience", "Scaling Business"];
const monetizationOptions: MonetizationGoal[] = [
  "Commissions",
  "Streaming / Sales",
  "Brand Partnerships",
  "Freelance Services",
  "Membership / Community",
  "Courses / Education",
];

const steps = ["Identity", "Capacity", "Challenges", "Monetization", "Summary"];

export default function OnboardingPage() {
  const router = useRouter();
  const { completeOnboarding } = useAppState();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<UserProfile>({ ...defaultProfile });

  const progress = ((step + 1) / steps.length) * 100;

  const toggleGoal = (value: string, field: "goals" | "primaryChallenges" | "monetizationGoals") => {
    setForm((current) => {
      const currentValues = current[field] as string[];
      const nextValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      return { ...current, [field]: nextValues };
    });
  };

  const next = () => {
    if (step === steps.length - 1) {
      completeOnboarding(form);
      router.push("/app/dashboard");
      return;
    }

    setStep((current) => current + 1);
  };

  const previous = () => setStep((current) => Math.max(0, current - 1));

  return (
    <PageShell className="max-w-5xl pt-8">
      <div className="rounded-[40px] border border-white/10 bg-white/5 p-6 shadow-panel sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-ember">Onboarding</p>
            <h1 className="mt-2 font-display text-4xl text-white">Build your creative career profile</h1>
            <p className="mt-3 max-w-2xl text-white/65">
              Tell ATeam AI how you create, what you want to build, and where revenue should come from.
            </p>
          </div>
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>

        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.24em] text-white/40">
            <span>{steps[step]}</span>
            <span>Step {step + 1} of {steps.length}</span>
          </div>
          <ProgressBar value={progress} />
        </div>

        <div className="mt-10 grid gap-6">
          {step === 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              <label className="space-y-3">
                <span className="text-sm text-white/55">Your name</span>
                <input
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="w-full rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white outline-none transition focus:border-ember/40"
                />
              </label>
              <label className="space-y-3">
                <span className="text-sm text-white/55">Creative field</span>
                <select
                  value={form.creativeField}
                  onChange={(event) => setForm({ ...form, creativeField: event.target.value as CreativeField })}
                  className="w-full rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white outline-none transition focus:border-ember/40"
                >
                  {fieldOptions.map((option) => (
                    <option key={option} value={option} className="bg-[#0c1628]">
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-3">
                <span className="text-sm text-white/55">Skill level</span>
                <select
                  value={form.skillLevel}
                  onChange={(event) => setForm({ ...form, skillLevel: event.target.value as SkillLevel })}
                  className="w-full rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white outline-none transition focus:border-ember/40"
                >
                  {skillOptions.map((option) => (
                    <option key={option} value={option} className="bg-[#0c1628]">
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-3">
                <span className="text-sm text-white/55">Career stage</span>
                <select
                  value={form.careerStage}
                  onChange={(event) => setForm({ ...form, careerStage: event.target.value as CareerStage })}
                  className="w-full rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white outline-none transition focus:border-ember/40"
                >
                  {stageOptions.map((option) => (
                    <option key={option} value={option} className="bg-[#0c1628]">
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <div className="md:col-span-2">
                <p className="mb-3 text-sm text-white/55">Goals</p>
                <div className="flex flex-wrap gap-3">
                  {["Release consistently", "Grow audience", "Earn recurring income", "Clarify brand", "Launch stronger"].map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => toggleGoal(goal, "goals")}
                      className={`rounded-full px-4 py-2 text-sm transition ${
                        form.goals.includes(goal) ? "bg-ember text-[#09111d]" : "bg-white/5 text-white/70 hover:bg-white/10"
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-6 md:grid-cols-2">
              <label className="space-y-3">
                <span className="text-sm text-white/55">Hours available per week</span>
                <input
                  type="range"
                  min={2}
                  max={40}
                  value={form.availableHoursPerWeek}
                  onChange={(event) => setForm({ ...form, availableHoursPerWeek: Number(event.target.value) })}
                  className="w-full"
                />
                <div className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white">
                  {form.availableHoursPerWeek} hours / week
                </div>
              </label>
              <label className="space-y-3">
                <span className="text-sm text-white/55">Monthly budget</span>
                <input
                  type="range"
                  min={0}
                  max={3000}
                  step={50}
                  value={form.monthlyBudget}
                  onChange={(event) => setForm({ ...form, monthlyBudget: Number(event.target.value) })}
                  className="w-full"
                />
                <div className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white">
                  ${form.monthlyBudget} / month
                </div>
              </label>
              <label className="space-y-3">
                <span className="text-sm text-white/55">Preferred release frequency</span>
                <select
                  value={form.releaseFrequency}
                  onChange={(event) => setForm({ ...form, releaseFrequency: event.target.value })}
                  className="w-full rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white outline-none transition focus:border-ember/40"
                >
                  {["Weekly", "Bi-weekly", "Monthly", "Quarterly"].map((option) => (
                    <option key={option} value={option} className="bg-[#0c1628]">
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-3">
                <span className="text-sm text-white/55">Notification preference</span>
                <select
                  value={form.notificationPreference}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      notificationPreference: event.target.value as UserProfile["notificationPreference"],
                    })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-white outline-none transition focus:border-ember/40"
                >
                  {["Daily", "Weekly", "Milestones only"].map((option) => (
                    <option key={option} value={option} className="bg-[#0c1628]">
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {step === 2 && (
            <div>
              <p className="mb-4 text-sm text-white/55">Primary challenges</p>
              <div className="flex flex-wrap gap-3">
                {[
                  "Inconsistent output",
                  "Marketing without burnout",
                  "No clear release plan",
                  "Monetization uncertainty",
                  "Brand positioning",
                  "Time management",
                ].map((challenge) => (
                  <button
                    key={challenge}
                    type="button"
                    onClick={() => toggleGoal(challenge, "primaryChallenges")}
                    className={`rounded-full px-4 py-2 text-sm transition ${
                      form.primaryChallenges.includes(challenge)
                        ? "bg-gold text-[#09111d]"
                        : "bg-white/5 text-white/70 hover:bg-white/10"
                    }`}
                  >
                    {challenge}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="mb-4 text-sm text-white/55">Preferred monetization goals</p>
              <div className="flex flex-wrap gap-3">
                {monetizationOptions.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => toggleGoal(goal, "monetizationGoals")}
                    className={`rounded-full px-4 py-2 text-sm transition ${
                      form.monetizationGoals.includes(goal)
                        ? "bg-emerald-300 text-[#09111d]"
                        : "bg-white/5 text-white/70 hover:bg-white/10"
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-ember/15 to-gold/10 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-white/50">Personalized summary</p>
                <h2 className="mt-3 font-display text-3xl text-white">{form.name}&apos;s ATeam profile</h2>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  You&apos;re a {form.skillLevel.toLowerCase()} {form.creativeField.toLowerCase()} creator in the{" "}
                  {form.careerStage.toLowerCase()} stage with {form.availableHoursPerWeek} hours a week to invest.
                </p>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  Your plan will prioritize {form.goals[0]?.toLowerCase() ?? "growth"}, a {form.releaseFrequency.toLowerCase()} release rhythm, and monetization through{" "}
                  {form.monetizationGoals.slice(0, 2).join(" and ").toLowerCase()}.
                </p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                <div className="space-y-4 text-sm text-white/70">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">Goals</p>
                    <p className="mt-2">{form.goals.join(", ")}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">Challenges</p>
                    <p className="mt-2">{form.primaryChallenges.join(", ")}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">Monetization</p>
                    <p className="mt-2">{form.monetizationGoals.join(", ")}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 flex items-center justify-between">
          <button
            type="button"
            onClick={previous}
            disabled={step === 0}
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition disabled:cursor-not-allowed disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-ember to-gold px-6 py-3 font-medium text-[#09111d]"
          >
            {step === steps.length - 1 ? "Generate my roadmap" : "Continue"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </PageShell>
  );
}
