import { useMemo } from 'react';
import { Box, Button, Grid, Paper, Typography } from '@mui/material';
import SportsMmaIcon from '@mui/icons-material/SportsMma';
import { useTournamentStore } from '../store/useTournamentStore';

export function PlayPage() {
  const { state, duelOnce, lastMatch } = useTournamentStore(s => ({ state: s.state, duelOnce: s.duelOnce, lastMatch: s.lastMatch }));
  const players = useMemo(() => Object.values(state.players), [state.players]);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={7}>
        <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="h6">Arena</Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>Summon two random champions into a duel. A victor emerges, ELO shifts, and the saga continues.</Typography>
          <Button variant="contained" color="primary" onClick={duelOnce} startIcon={<SportsMmaIcon />} sx={{ alignSelf: 'flex-start' }}>Duel!</Button>
          {lastMatch && (
            <Paper sx={{ p: 2, mt: 1, borderColor: 'secondary.main' }} variant="outlined">
              <Typography variant="subtitle2">Last Duel</Typography>
              <Typography variant="body2">
                {state.players[lastMatch.playerA].username} vs {state.players[lastMatch.playerB].username} — Winner: <Box component="span" color="secondary.main" fontWeight={700}>{state.players[lastMatch.winnerId!].username}</Box>
              </Typography>
            </Paper>
          )}
        </Paper>
      </Grid>
      <Grid item xs={12} md={5}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Roster</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {players.map(p => (
              <Box key={p.id} sx={{ display: 'flex', justifyContent: 'space-between', p: 1.5, borderRadius: 1, backgroundColor: 'background.paper', border: '1px solid rgba(255,255,255,0.06)' }}>
                <Typography fontWeight={700}>{p.username}</Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>ELO {p.elo} • {p.wins}W-{p.losses}L</Typography>
              </Box>
            ))}
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
}


