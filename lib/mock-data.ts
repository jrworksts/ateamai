import { AIRecommendation, Insight, UserProfile } from "@/lib/types";

export const defaultProfile: UserProfile = {
  name: "Jordan",
  creativeField: "Music",
  skillLevel: "Intermediate",
  careerStage: "Building Momentum",
  goals: ["Release consistently", "Grow audience", "Build recurring income"],
  availableHoursPerWeek: 12,
  monthlyBudget: 300,
  primaryChallenges: ["Inconsistent release cadence", "Marketing without burning out"],
  monetizationGoals: ["Streaming / Sales", "Membership / Community", "Brand Partnerships"],
  releaseFrequency: "Monthly",
  notificationPreference: "Weekly",
  onboardingComplete: false,
};

export const starterInsights: Insight[] = [
  {
    id: "insight-1",
    title: "Your best leverage is consistency",
    description:
      "You have enough weekly hours to support one focused release rhythm if your promotion plan is templated.",
    type: "Momentum",
  },
  {
    id: "insight-2",
    title: "Brand clarity unlocks marketing ease",
    description:
      "Your audience growth will move faster once your artist message and content pillars are defined.",
    type: "Focus",
  },
  {
    id: "insight-3",
    title: "Monetization is close behind audience trust",
    description:
      "A low-lift membership offer or fan bundle is realistic once your next two releases are live.",
    type: "Opportunity",
  },
];

export const sampleAIRecommendations: AIRecommendation[] = [
  {
    id: "ai-1",
    prompt: "What should I focus on this week?",
    recommendation: "Finish one flagship creative asset and pair it with a lightweight audience touchpoint.",
    reasoning:
      "Your roadmap is strongest when one production milestone and one commercialization milestone move together.",
    actionSteps: [
      "Lock a single release target for the week",
      "Create one teaser, behind-the-scenes clip, or preview post",
      "Schedule one direct audience call-to-action",
    ],
    timeline: "Execute over the next 5 days",
  },
  {
    id: "ai-2",
    prompt: "How do I grow my audience?",
    recommendation: "Build repeatable content around your creative process, not just finished work.",
    reasoning:
      "Process content is easier to produce consistently and gives new followers a reason to stay connected between releases.",
    actionSteps: [
      "Choose 3 repeatable content formats",
      "Post twice this week tied to your current project",
      "End each post with a simple audience prompt",
    ],
    timeline: "Test for the next 2 weeks",
  },
  {
    id: "ai-3",
    prompt: "What monetization path fits me best?",
    recommendation: "Start with a layered income model: primary releases, audience capture, then community or service offers.",
    reasoning:
      "That path fits your current stage because it grows revenue without requiring a fully scaled audience yet.",
    actionSteps: [
      "Add one lead capture mechanism",
      "Package one small paid offer",
      "Tie the offer to your next release cycle",
    ],
    timeline: "Plan this month, launch next cycle",
  },
];
