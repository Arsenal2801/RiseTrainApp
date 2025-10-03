import { create } from 'zustand';

interface UserState {
  exp: number;
  rank: string;
  rewards: string[];
  addExp: (amount: number) => void;
  setRank: (rank: string) => void;
  addReward: (reward: string) => void;
}

export const useUserStore = create<UserState>((set) => ({
  exp: 0,
  rank: 'E',
  rewards: [],
  addExp: (amount) => set((state) => ({ exp: state.exp + amount })),
  setRank: (rank) => set(() => ({ rank })),
  addReward: (reward) => set((state) => ({ rewards: [...state.rewards, reward] })),
}));
