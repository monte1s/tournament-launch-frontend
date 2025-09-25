export type Player = {
  id: string;
  username: string;
  elo: number;
  wins: number;
  losses: number;
};

export type Match = {
  id: string;
  playerA: string; // player id
  playerB: string; // player id
  winnerId?: string;
  createdAt: number;
};

export type TournamentState = {
  players: Record<string, Player>;
  matches: Match[];
};

const mockNames = [
  'Nyxblade', 'Aurelion', 'Vesper', 'Thornfang', 'Zephira', 'Kaelith', 'Mordai', 'Seraphine', 'Dravenor', 'Lyra'
];

export function createMockTournament(): TournamentState {
  const players: Record<string, Player> = {};
  for (let i = 0; i < 10; i++) {
    const id = crypto.randomUUID();
    players[id] = {
      id,
      username: mockNames[i % mockNames.length],
      elo: 1000 + Math.floor(Math.random() * 200) - 100,
      wins: 0,
      losses: 0,
    };
  }
  return { players, matches: [] };
}

export function rankPlayers(state: TournamentState): Player[] {
  return Object.values(state.players).sort((a, b) => b.elo - a.elo || b.wins - a.wins);
}

export function randomDuel(state: TournamentState): { state: TournamentState; match: Match } {
  const playerIds = Object.keys(state.players);
  if (playerIds.length < 2) throw new Error('Not enough players');
  const [aIdx, bIdx] = pickTwoDistinct(playerIds.length);
  const a = state.players[playerIds[aIdx]];
  const b = state.players[playerIds[bIdx]];
  const winner = Math.random() < 0.5 ? a : b;
  const loser = winner.id === a.id ? b : a;
  const match: Match = {
    id: crypto.randomUUID(),
    playerA: a.id,
    playerB: b.id,
    winnerId: winner.id,
    createdAt: Date.now(),
  };

  const eloChange = 25; // mock elo swing
  const updated: TournamentState = {
    players: {
      ...state.players,
      [winner.id]: { ...winner, wins: winner.wins + 1, elo: winner.elo + eloChange },
      [loser.id]: { ...loser, losses: loser.losses + 1, elo: Math.max(600, loser.elo - eloChange) },
    },
    matches: [match, ...state.matches].slice(0, 50),
  };
  return { state: updated, match };
}

function pickTwoDistinct(n: number): [number, number] {
  const a = Math.floor(Math.random() * n);
  let b = Math.floor(Math.random() * n);
  while (b === a) b = Math.floor(Math.random() * n);
  return [a, b];
}


