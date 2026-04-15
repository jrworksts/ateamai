export type CreativeField =
  | "Music"
  | "Visual Art"
  | "Content Creation"
  | "Design"
  | "Film"
  | "Writing";

export type SkillLevel = "Emerging" | "Intermediate" | "Advanced";
export type CareerStage = "Starting Out" | "Building Momentum" | "Growing Audience" | "Scaling Business";
export type MonetizationGoal =
  | "Commissions"
  | "Streaming / Sales"
  | "Brand Partnerships"
  | "Freelance Services"
  | "Membership / Community"
  | "Courses / Education";

export interface UserProfile {
  name: string;
  creativeField: CreativeField;
  skillLevel: SkillLevel;
  careerStage: CareerStage;
  goals: string[];
  availableHoursPerWeek: number;
  monthlyBudget: number;
  primaryChallenges: string[];
  monetizationGoals: MonetizationGoal[];
  releaseFrequency: string;
  notificationPreference: "Daily" | "Weekly" | "Milestones only";
  onboardingComplete: boolean;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  dueInWeeks: number;
  completed: boolean;
}

export interface Insight {
  id: string;
  title: string;
  description: string;
  type: "Momentum" | "Focus" | "Risk" | "Opportunity";
}

export interface Task {
  id: string;
  title: string;
  description: string;
  phaseId: string;
  category: "Production" | "Commercialization";
  timeframe: "Daily" | "Weekly" | "Overdue" | "Completed";
  priority: "High" | "Medium" | "Low";
  completed: boolean;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  summary: string;
  timeline: string;
  progress: number;
  goals: string[];
  actions: string[];
  suggestions: string[];
  milestones: Milestone[];
}

export interface CareerRoadmap {
  userSummary: string;
  productionScore: number;
  commercializationScore: number;
  phases: RoadmapPhase[];
}

export interface AIRecommendation {
  id: string;
  prompt: string;
  recommendation: string;
  reasoning: string;
  actionSteps: string[];
  timeline: string;
}
