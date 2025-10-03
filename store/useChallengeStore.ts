import { create } from 'zustand';

interface Challenge {
  id: string;
  type: 'fisico' | 'mental' | 'combinado';
  completed: boolean;
}

interface ChallengeState {
  challenges: Challenge[];
  completeChallenge: (id: string) => void;
  addChallenge: (challenge: Challenge) => void;
}

export const useChallengeStore = create<ChallengeState>((set) => ({
  challenges: [],
  completeChallenge: (id) => set((state) => ({
    challenges: state.challenges.map((c) => c.id === id ? { ...c, completed: true } : c)
  })),
  addChallenge: (challenge) => set((state) => ({ challenges: [...state.challenges, challenge] })),
}));
