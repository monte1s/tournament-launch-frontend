import { useEffect } from 'react';
import { Paper, Typography } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useTournamentStore } from '../store/useTournamentStore';

const columns: GridColDef[] = [
  { field: 'rank', headerName: 'Rank', width: 80 },
  { field: 'username', headerName: 'Champion', flex: 1, minWidth: 150 },
  { field: 'elo', headerName: 'ELO', width: 120 },
  { field: 'record', headerName: 'Record', width: 140 },
];

export function LeaderboardPage() {
  const { state, ranked, reset } = useTournamentStore();

  const rows = ranked.map((p, idx) => ({ id: p.id, rank: idx + 1, username: p.username, elo: p.elo, record: `${p.wins}W-${p.losses}L` }));

  useEffect(() => {
    if (!ranked.length) {
      // initialize ranking on first load
      reset();
    }
  }, []);

  return (
    <Paper sx={{ p: 2, pb: "52px", height: 600 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Leaderboard</Typography>
      <DataGrid columns={columns} rows={rows} disableRowSelectionOnClick sx={{ border: 'none' }} />
    </Paper>
  );
}


