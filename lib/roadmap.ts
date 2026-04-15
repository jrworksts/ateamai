import { CareerRoadmap, Insight, RoadmapPhase, Task, UserProfile } from "@/lib/types";
import { starterInsights } from "@/lib/mock-data";

const PHASE_BLUEPRINTS = [
  {
    id: "foundation",
    title: "Foundation",
    summary: "Clarify your creative identity, operating rhythm, and business baseline.",
    timeline: "Weeks 1-2",
    goals: ["Define brand message", "Set weekly system", "Choose core channels"],
  },
  {
    id: "creation",
    title: "Creation",
    summary: "Turn ideas into a consistent creative pipeline with real deliverables.",
    timeline: "Weeks 3-6",
    goals: ["Build output cadence", "Finish flagship work", "Create release-ready assets"],
  },
  {
    id: "brand",
    title: "Brand Building",
    summary: "Make your work legible, memorable, and easy to share.",
    timeline: "Weeks 5-8",
    goals: ["Refine visual/message system", "Create content pillars", "Improve profile presence"],
  },
  {
    id: "release",
    title: "Release Strategy",
    summary: "Release with timing, messaging, and launch structure that compounds.",
    timeline: "Weeks 7-10",
    goals: ["Build launch timeline", "Prepare content assets", "Coordinate audience touchpoints"],
  },
  {
    id: "audience",
    title: "Audience Growth",
    summary: "Turn releases into ongoing audience attention and stronger relationships.",
    timeline: "Weeks 9-12",
    goals: ["Grow visibility", "Capture audience data", "Increase interaction cadence"],
  },
  {
    id: "monetization",
    title: "Monetization",
    summary: "Design income streams that match your current audience and energy.",
    timeline: "Weeks 11-14",
    goals: ["Pick monetization lane", "Prototype an offer", "Prepare revenue messaging"],
  },
  {
    id: "scale",
    title: "Scale",
    summary: "Build systems that let your creative business grow without chaos.",
    timeline: "Weeks 15+",
    goals: ["Track performance", "Systemize launches", "Expand partnerships"],
  },
];

function clamp(num: number, min: number, max: number) {
  return Math.min(Math.max(num, min), max);
}

function phaseActions(profile: UserProfile, title: string) {
  const actionLibrary: Record<string, string[]> = {
    Foundation: [
      `Define your ${profile.creativeField.toLowerCase()} positioning statement`,
      "Choose one weekly planning ritual",
      "Audit your current platforms and remove clutter",
    ],
    Creation: [
      "Write 3 new concepts or briefs",
      "Finish 1 flagship piece or prototype",
      "Map the production milestones for your next release",
    ],
    "Brand Building": [
      "Create a one-line brand message",
      "Choose 3 audience-facing content pillars",
      "Refresh your public bio and profile visuals",
    ],
    "Release Strategy": [
      `Set a ${profile.releaseFrequency.toLowerCase()} release rhythm`,
      "Build a simple pre-launch and launch checklist",
      "Outline the audience story for your next release",
    ],
    "Audience Growth": [
      "Publish 2 process-driven content pieces",
      "Create one audience capture mechanism",
      "Test one collaboration or partnership idea",
    ],
    Monetization: [
      `Research 3 ${profile.monetizationGoals[0].toLowerCase()} models`,
      "Package one starter paid offer",
      "Tie your offer to a release or audience need",
    ],
    Scale: [
      "Review what content and releases convert best",
      "Document your repeatable launch workflow",
      "Identify one partnership or grant opportunity",
    ],
  };

  return actionLibrary[title];
}

function buildPhase(profile: UserProfile, completedBias: number, index: number): RoadmapPhase {
  const blueprint = PHASE_BLUEPRINTS[index];
  const actions = phaseActions(profile, blueprint.title);
  const progressSeed =
    blueprint.title === "Foundation"
      ? 82
      : blueprint.title === "Creation"
        ? 64
        : blueprint.title === "Brand Building"
          ? 51
          : blueprint.title === "Release Strategy"
            ? 43
            : blueprint.title === "Audience Growth"
              ? 33
              : blueprint.title === "Monetization"
                ? 24
                : 12;

  const progress = clamp(progressSeed + completedBias, 10, 96);

  return {
    id: blueprint.id,
    title: blueprint.title,
    summary: blueprint.summary,
    timeline: blueprint.timeline,
    progress,
    goals: blueprint.goals,
    actions,
    suggestions: [
      `Keep this phase aligned with your ${profile.availableHoursPerWeek}-hour weekly capacity.`,
      `Bias toward ${profile.skillLevel.toLowerCase()}-level execution: focused, repeatable, measurable.`,
    ],
    milestones: blueprint.goals.map((goal, milestoneIndex) => ({
      id: `${blueprint.id}-milestone-${milestoneIndex}`,
      title: goal,
      description: `Advance ${goal.toLowerCase()} with one concrete deliverable.`,
      dueInWeeks: index * 2 + milestoneIndex + 1,
      completed: progress > 60 && milestoneIndex === 0,
    })),
  };
}

export function generateRoadmap(profile: UserProfile): CareerRoadmap {
  const productionWeight =
    profile.availableHoursPerWeek >= 10 ? 74 : profile.availableHoursPerWeek >= 6 ? 62 : 48;
  const commercializationWeight =
    profile.monthlyBudget >= 300 ? 68 : profile.monthlyBudget >= 100 ? 55 : 42;

  return {
    userSummary: `${profile.name} is a ${profile.skillLevel.toLowerCase()} ${profile.creativeField.toLowerCase()} creator in the ${profile.careerStage.toLowerCase()} stage, optimizing for ${profile.goals[0].toLowerCase()} while building toward ${profile.monetizationGoals[0].toLowerCase()}.`,
    productionScore: productionWeight,
    commercializationScore: commercializationWeight,
    phases: PHASE_BLUEPRINTS.map((_, index) => buildPhase(profile, index < 2 ? 8 : 0, index)),
  };
}

export function generateTasks(roadmap: CareerRoadmap): Task[] {
  const taskBlueprints: Array<Pick<Task, "title" | "description" | "category" | "timeframe" | "priority">> = [
    {
      title: "Write 3 concept starters",
      description: "Generate ideas tied to your next release theme.",
      category: "Production",
      timeframe: "Daily",
      priority: "High",
    },
    {
      title: "Finish 1 core asset",
      description: "Move one work-in-progress to review-ready status.",
      category: "Production",
      timeframe: "Weekly",
      priority: "High",
    },
    {
      title: "Define your brand message",
      description: "Write the one-sentence promise behind your work.",
      category: "Commercialization",
      timeframe: "Weekly",
      priority: "High",
    },
    {
      title: "Create release calendar",
      description: "Map your next launch and support content dates.",
      category: "Commercialization",
      timeframe: "Weekly",
      priority: "Medium",
    },
    {
      title: "Post 2 audience-building pieces",
      description: "Share process content designed to invite interaction.",
      category: "Commercialization",
      timeframe: "Daily",
      priority: "Medium",
    },
    {
      title: "Research 3 monetization channels",
      description: "Compare offers that fit your current stage and audience.",
      category: "Commercialization",
      timeframe: "Overdue",
      priority: "Medium",
    },
  ];

  return taskBlueprints.map((task, index) => {
    const phase = roadmap.phases[index % roadmap.phases.length];
    return {
      id: `task-${index}`,
      phaseId: phase.id,
      completed: false,
      ...task,
    };
  });
}

export function deriveInsights(profile: UserProfile, roadmap: CareerRoadmap, tasks: Task[]): Insight[] {
  const completedCount = tasks.filter((task) => task.completed).length;
  const productionTasks = tasks.filter((task) => task.category === "Production" && task.completed).length;
  const commercializationTasks = tasks.filter((task) => task.category === "Commercialization" && task.completed).length;

  return [
    ...starterInsights,
    {
      id: "dynamic-1",
      title: completedCount > 2 ? "Execution is compounding" : "Small wins will unlock traction",
      description:
        completedCount > 2
          ? `You have completed ${completedCount} strategic tasks, which is lifting the pace of your roadmap.`
          : "The fastest path forward is closing a few visible tasks so your roadmap starts producing momentum signals.",
      type: "Momentum",
    },
    {
      id: "dynamic-2",
      title: productionTasks >= commercializationTasks ? "Commercialization needs attention" : "Production engine is your edge",
      description:
        productionTasks >= commercializationTasks
          ? "Your creative output is moving. Protect that, and pair it with one audience or monetization move this week."
          : "You are building smart business structure. Keep a flagship creative milestone active so the brand has fresh fuel.",
      type: "Focus",
    },
    {
      id: "dynamic-3",
      title: `${roadmap.productionScore}/${roadmap.commercializationScore} split is healthy`,
      description: `Your current balance shows stronger ${roadmap.productionScore >= roadmap.commercializationScore ? "production" : "commercialization"} readiness, which should shape your next-best action.`,
      type: "Opportunity",
    },
  ];
}
