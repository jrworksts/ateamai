"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  AIRecommendation,
  CareerRoadmap,
  Insight,
  Task,
  UserProfile,
} from "@/lib/types";
import { defaultProfile, sampleAIRecommendations } from "@/lib/mock-data";
import { deriveInsights, generateRoadmap, generateTasks } from "@/lib/roadmap";

interface AppStateContextValue {
  profile: UserProfile;
  roadmap: CareerRoadmap;
  tasks: Task[];
  insights: Insight[];
  aiRecommendations: AIRecommendation[];
  activePrompt: string;
  completeOnboarding: (profile: UserProfile) => void;
  toggleTask: (taskId: string) => void;
  setActivePrompt: (prompt: string) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

const STORAGE_KEY = "ateam-ai-state";

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

function buildInitialState(profile: UserProfile) {
  const roadmap = generateRoadmap(profile);
  const tasks = generateTasks(roadmap);
  const insights = deriveInsights(profile, roadmap, tasks);

  return {
    profile,
    roadmap,
    tasks,
    insights,
    aiRecommendations: sampleAIRecommendations,
    activePrompt: sampleAIRecommendations[0].prompt,
  };
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(() => buildInitialState(defaultProfile));

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as typeof state;
      setState(parsed);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      ...state,
      completeOnboarding: (profile) => {
        const nextProfile = { ...profile, onboardingComplete: true };
        const roadmap = generateRoadmap(nextProfile);
        const tasks = generateTasks(roadmap);
        const insights = deriveInsights(nextProfile, roadmap, tasks);

        setState({
          profile: nextProfile,
          roadmap,
          tasks,
          insights,
          aiRecommendations: sampleAIRecommendations,
          activePrompt: sampleAIRecommendations[0].prompt,
        });
      },
      toggleTask: (taskId) => {
        setState((current) => {
          const tasks = current.tasks.map((task) =>
            task.id === taskId
                ? {
                    ...task,
                    completed: !task.completed,
                    timeframe: (!task.completed
                      ? "Completed"
                      : task.priority === "High"
                        ? "Weekly"
                        : "Daily") as Task["timeframe"],
                  }
              : task,
          );

          const completedCount = tasks.filter((task) => task.completed).length;
          const roadmap = {
            ...current.roadmap,
            phases: current.roadmap.phases.map((phase, index) => ({
              ...phase,
              progress: Math.min(100, phase.progress + (index <= completedCount ? 2 : 0)),
            })),
          };

          return {
            ...current,
            tasks,
            roadmap,
            insights: deriveInsights(current.profile, roadmap, tasks),
          };
        });
      },
      setActivePrompt: (prompt) => {
        setState((current) => ({ ...current, activePrompt: prompt }));
      },
      updateProfile: (updates) => {
        setState((current) => {
          const profile = { ...current.profile, ...updates };
          const roadmap = generateRoadmap(profile);
          const tasks = current.tasks.map((task, index) => ({
            ...task,
            phaseId: roadmap.phases[index % roadmap.phases.length].id,
          }));

          return {
            ...current,
            profile,
            roadmap,
            insights: deriveInsights(profile, roadmap, tasks),
          };
        });
      },
    }),
    [state],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAppState must be used inside AppStateProvider");
  }

  return context;
}
