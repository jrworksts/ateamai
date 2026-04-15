import Link from "next/link";
import { ArrowRight, Bot, BriefcaseBusiness, CalendarDays, ChartNoAxesCombined, Sparkles, Target, WandSparkles } from "lucide-react";
import { PageShell } from "@/components/ui/page-shell";
import { Logo } from "@/components/ui/logo";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  {
    title: "Guided production systems",
    copy: "Turn big creative goals into realistic weekly execution with roadmaps, milestones, and prompts.",
    icon: WandSparkles,
  },
  {
    title: "Commercialization strategy",
    copy: "Translate output into attention, demand, and revenue with launch planning and monetization guidance.",
    icon: BriefcaseBusiness,
  },
  {
    title: "AI next-best actions",
    copy: "See the next move that matters most so you always know what to create, ship, or promote next.",
    icon: Bot,
  },
];

const proofCards = [
  "Creative strategy built around your actual discipline and stage",
  "Production plus commercialization in one system",
  "Investor-ready product language with demo-realistic mock data",
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <PageShell className="pt-6">
        <header className="flex flex-col gap-6 rounded-[36px] border border-white/10 bg-white/5 px-6 py-6 shadow-panel backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <div className="flex flex-wrap gap-3">
            <Link
              href="/onboarding"
              className="rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/15"
            >
              Sign up
            </Link>
            <Link
              href="/app/dashboard"
              className="rounded-full bg-gradient-to-r from-ember to-gold px-5 py-3 text-sm font-medium text-[#09111d] transition hover:scale-[1.01]"
            >
              Get started
            </Link>
          </div>
        </header>

        <section className="relative mt-8 grid gap-8 rounded-[40px] border border-white/10 bg-gradient-to-br from-[#142035] via-[#0c1628] to-[#09111d] px-6 py-10 shadow-glow sm:px-10 sm:py-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
              <Sparkles className="h-4 w-4 text-ember" />
              AI-powered career guidance for creatives
            </div>
            <div className="space-y-5">
              <h1 className="max-w-3xl font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Your AI Manager for Building a Creative Career
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/70">
                ATeam AI helps creatives turn ideas into output, output into audience, and audience into income.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-ember to-gold px-6 py-3.5 font-medium text-[#0b1220] transition hover:translate-y-[-1px]"
              >
                Start your roadmap
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/app/dashboard"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-medium text-white transition hover:bg-white/10"
              >
                View demo dashboard
              </Link>
            </div>
            <div className="grid gap-3 pt-4 sm:grid-cols-3">
              {proofCards.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-black/10 p-4 text-sm leading-6 text-white/65">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[28px] border border-white/10 bg-white/10 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-white/40">This week</p>
                  <p className="mt-2 font-display text-2xl text-white">Release one acoustic teaser</p>
                </div>
                <div className="rounded-full bg-emerald-300/15 px-4 py-2 text-sm text-emerald-50">High impact</div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-black/15 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/35">Production</p>
                  <p className="mt-2 text-sm leading-6 text-white/70">Finish demo, capture behind-the-scenes content, queue cover art.</p>
                </div>
                <div className="rounded-2xl bg-black/15 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/35">Commercialization</p>
                  <p className="mt-2 text-sm leading-6 text-white/70">Pair teaser with pre-save CTA and one fan community touchpoint.</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                <Target className="h-5 w-5 text-ember" />
                <p className="mt-4 font-display text-xl text-white">Production + Commercialization</p>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  Build the work and the business around it in the same flow.
                </p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                <ChartNoAxesCombined className="h-5 w-5 text-gold" />
                <p className="mt-4 font-display text-xl text-white">Roadmaps that adapt</p>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  Get milestones, task sequencing, and AI recommendations shaped around your stage.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-24">
          <SectionHeading
            eyebrow="How it works"
            title="A smarter operating system for artists, creators, and creative entrepreneurs"
            description="ATeam AI acts like a career coach, project manager, and business strategist wrapped into one modern product experience."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-[32px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/[0.07]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                    <Icon className="h-5 w-5 text-ember" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">{feature.copy}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-24 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Two pillars"
            title="Production gives you output. Commercialization turns that output into momentum."
            description="The core system is built to help creatives create consistently, release strategically, grow an audience, and monetize without losing their artistic center."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6">
              <CalendarDays className="h-5 w-5 text-ember" />
              <h3 className="mt-5 font-display text-2xl text-white">Production</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-white/65">
                <li>Guided workflows and creation plans</li>
                <li>Milestone tracking and release planning</li>
                <li>Strategic prompts and task breakdowns</li>
              </ul>
            </div>
            <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6">
              <BriefcaseBusiness className="h-5 w-5 text-gold" />
              <h3 className="mt-5 font-display text-2xl text-white">Commercialization</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-white/65">
                <li>Branding, launch, and distribution guidance</li>
                <li>Audience growth strategy and marketing systems</li>
                <li>Monetization pathways and revenue timing</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-24 rounded-[40px] border border-white/10 bg-white/5 p-8 shadow-panel">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              eyebrow="Testimonials"
              title="Built to feel investor-ready today and user-ready tomorrow"
              description="Use the MVP to pitch pilots, grant partners, beta users, or internal stakeholders with a credible product story."
            />
            <div className="grid gap-4 md:grid-cols-2">
              {[
                "“It finally feels like someone is managing both my art and my business.”",
                "“The roadmap made my next three months feel actionable instead of overwhelming.”",
                "“This is the first product that understands creators need strategy and accountability.”",
                "“ATeam AI feels like an intelligent manager, not another generic productivity app.”",
              ].map((quote, index) => (
                <div key={quote} className="rounded-[28px] border border-white/10 bg-black/10 p-5">
                  <p className="text-sm leading-7 text-white/70">{quote}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.22em] text-white/35">Testimonial placeholder {index + 1}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-24 mb-8 rounded-[40px] border border-white/10 bg-gradient-to-r from-ember/20 via-coral/10 to-gold/20 px-8 py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.28em] text-white/50">Next move</p>
              <h2 className="mt-3 font-display text-4xl text-white">Turn creative passion into a structured, income-generating path.</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/onboarding"
                className="rounded-full bg-white px-6 py-3 font-medium text-[#0b1220] transition hover:scale-[1.01]"
              >
                Get started
              </Link>
              <Link
                href="/app/dashboard"
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3 font-medium text-white transition hover:bg-white/15"
              >
                Explore the app
              </Link>
            </div>
          </div>
        </section>
      </PageShell>
    </div>
  );
}
