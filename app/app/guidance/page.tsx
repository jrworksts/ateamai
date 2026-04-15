import { GuidancePanel } from "@/components/guidance/guidance-panel";
import { PageShell } from "@/components/ui/page-shell";

export default function GuidancePage() {
  return (
    <PageShell>
      <section className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.24em] text-ember">AI guidance</p>
        <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">Ask the AI manager what to focus on, release next, or monetize.</h1>
        <p className="mt-4 text-base leading-7 text-white/65">
          Responses are structured to feel like strategy: recommendation, reasoning, action steps, and timing.
        </p>
      </section>
      <section className="mt-10">
        <GuidancePanel />
      </section>
    </PageShell>
  );
}
