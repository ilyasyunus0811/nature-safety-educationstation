'use client';

import { create } from 'zustand';
import { GameState, ViewType, DaofaFeedback } from '@/types';

interface GameStateStore extends GameState {
  // Actions
  setCurrentView: (view: ViewType) => void;
  startScenario: (scenarioId: string, firstSceneId: string) => void;
  setCurrentScene: (sceneId: string) => void;
  makeChoice: (sceneId: string, choiceIndex: string) => void;
  displayFeedback: (feedback: DaofaFeedback) => void;
  hideFeedback: () => void;
  endScenario: () => void;
  resetGame: () => void;
  addToHistory: (sceneId: string) => void;
}

const initialState: GameState = {
  currentView: 'disaster',
  currentScenario: null,
  currentScene: null,
  history: [],
  choices: {},
  isPlaying: false,
  showFeedback: false,
  currentFeedback: null,
};

// 不使用 persist，刷新后状态重置
export const useGameState = create<GameStateStore>()((set) => ({
  ...initialState,

  setCurrentView: (view) => set({ currentView: view }),

  startScenario: (scenarioId, firstSceneId) =>
    set({
      currentScenario: scenarioId,
      currentScene: firstSceneId,
      history: [firstSceneId],
      choices: {},
      isPlaying: true,
      showFeedback: false,
      currentFeedback: null,
    }),

  setCurrentScene: (sceneId) =>
    set((state) => ({
      currentScene: sceneId,
      history: [...state.history, sceneId],
    })),

  makeChoice: (sceneId, choiceIndex) =>
    set((state) => ({
      choices: { ...state.choices, [sceneId]: choiceIndex },
    })),

  displayFeedback: (feedback) =>
    set({
      showFeedback: true,
      currentFeedback: feedback,
    }),

  hideFeedback: () =>
    set({
      showFeedback: false,
      currentFeedback: null,
    }),

  endScenario: () =>
    set({
      isPlaying: false,
      currentScenario: null,
      currentScene: null,
    }),

  resetGame: () => set(initialState),

  addToHistory: (sceneId) =>
    set((state) => ({
      history: [...state.history, sceneId],
    })),
}));
