'use client';

import { create } from 'zustand';
import { ProgressData, ReflectionData } from '@/types';

interface ProgressStore extends ProgressData {
  // Actions
  markScenarioComplete: (scenarioId: string) => void;
  saveReflection: (reflection: ReflectionData) => void;
  updateReflection: (scenarioId: string, updates: Partial<ReflectionData>) => void;
  incrementChoices: (isGood: boolean) => void;
  updateLastPlayed: () => void;
  resetProgress: () => void;
}

const initialState: ProgressData = {
  completedScenarios: [],
  reflections: [],
  lastPlayedAt: '',
  totalChoices: 0,
  goodChoices: 0,
};

// 不使用 persist，刷新后状态重置
export const useProgress = create<ProgressStore>()((set) => ({
  ...initialState,

  markScenarioComplete: (scenarioId) =>
    set((state) => ({
      completedScenarios: state.completedScenarios.includes(scenarioId)
        ? state.completedScenarios
        : [...state.completedScenarios, scenarioId],
      lastPlayedAt: new Date().toISOString(),
    })),

  saveReflection: (reflection) =>
    set((state) => ({
      reflections: [...state.reflections, reflection],
    })),

  updateReflection: (scenarioId, updates) =>
    set((state) => ({
      reflections: state.reflections.map((r) =>
        r.scenarioId === scenarioId ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r
      ),
    })),

  incrementChoices: (isGood) =>
    set((state) => ({
      totalChoices: state.totalChoices + 1,
      goodChoices: isGood ? state.goodChoices + 1 : state.goodChoices,
    })),

  updateLastPlayed: () =>
    set({
      lastPlayedAt: new Date().toISOString(),
    }),

  resetProgress: () => set(initialState),
}));

// Helper functions
export function getProgressStats(progress: ProgressData) {
  const completionRate = progress.completedScenarios.length / 5; // 5 scenarios total
  const choiceQuality = progress.totalChoices > 0 
    ? progress.goodChoices / progress.totalChoices 
    : 0;

  return {
    completionRate: Math.round(completionRate * 100),
    choiceQuality: Math.round(choiceQuality * 100),
    totalReflections: progress.reflections.length,
    completedScenarios: progress.completedScenarios.length,
  };
}
