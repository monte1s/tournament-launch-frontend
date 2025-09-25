import { create } from 'zustand';
import { TournamentState, createMockTournament, randomDuel, rankPlayers, Player, Match } from '../services/tournament';

type TournamentStore = {
  state: TournamentState;
  ranked: Player[];
  lastMatch?: Match;
  duelOnce: () => void;
  reset: () => void;
};

export const useTournamentStore = create<TournamentStore>((set, get) => ({
  state: createMockTournament(),
  ranked: [],
  lastMatch: undefined,
  duelOnce: () => {
    const { state } = get();
    const result = randomDuel(state);
    set({ state: result.state, ranked: rankPlayers(result.state), lastMatch: result.match });
  },
  reset: () => set({ state: createMockTournament(), ranked: [], lastMatch: undefined }),
}));


