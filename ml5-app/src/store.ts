import { create } from 'zustand';

export type Game = {
  gameId: number;
  patch: string;
  placement: number;
  notes?: string;
  unitIds: number[];
  traits?: Record<string, number>;
};

type GamesState = {
  games: Game[];
  updateGames: (games: Game[]) => void;
};

export const useGamesStore = create<GamesState>((set) => ({
  games: [],
  updateGames: (games) => set({ games }),
}));