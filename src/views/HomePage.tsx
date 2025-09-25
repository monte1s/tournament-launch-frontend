import { Avatar, Box, Button, Chip, Divider, Grid, LinearProgress, Paper, Stack, Typography } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BoltIcon from '@mui/icons-material/Bolt';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import LeaderboardIcon from '@mui/icons-material/Leaderboard';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import { useTournamentStore } from '../store/useTournamentStore';
import { Link } from 'react-router-dom';

export function HomePage() {
  const ranked = useTournamentStore(s => s.ranked);

  const top = ranked.slice(0, 5);
  const hot = ranked.slice(5, 9);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Paper sx={{ p: 4, display: 'flex', alignItems: 'center', gap: 3, justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <AutoAwesomeIcon color="secondary" fontSize="large" />
            <Box>
              <Typography variant="h4" color="primary.main" fontWeight={800}>Arcane Arena</Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>Enter the fantasy tournament. Duel champions, climb the ranks, and claim glory.</Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={2}>
            <Button component={Link} to="/play" variant="contained" startIcon={<BoltIcon />}>Start Duel</Button>
            <Button component={Link} to="/leaderboard" variant="outlined" startIcon={<LeaderboardIcon />}>See Rankings</Button>
          </Stack>
        </Paper>
      </Grid>

      <Grid item xs={12} md={8}>
        <Paper sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Typography variant="h6">Top Champions</Typography>
            <Chip icon={<MilitaryTechIcon />} label="Elite" color="secondary" variant="outlined" />
          </Stack>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2 }}>
            {top.map((p, idx) => (
              <Paper key={p.id} sx={{ p: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ bgcolor: 'primary.main' }}>{idx + 1}</Avatar>
                  <Box>
                    <Typography fontWeight={700}>{p.username}</Typography>
                    <Typography variant="body2" sx={{ opacity: 0.85 }}>ELO {p.elo} • {p.wins}W-{p.losses}L</Typography>
                  </Box>
                </Stack>
              </Paper>
            ))}
          </Box>
        </Paper>
      </Grid>

      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <WhatshotIcon color="warning" />
            <Typography variant="h6">On Fire</Typography>
          </Stack>
          {hot.map(p => (
            <Box key={p.id} sx={{ display: 'flex', justifyContent: 'space-between', p: 1.25, borderRadius: 1, backgroundColor: 'background.paper', border: '1px solid rgba(255,255,255,0.06)' }}>
              <Typography fontWeight={600}>{p.username}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>ELO {p.elo}</Typography>
            </Box>
          ))}
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Recent Matches</Typography>
          <Divider sx={{ mb: 2, opacity: 0.2 }} />
          <Stack spacing={1.5}>
            {[...Array(5)].map((_, i) => (
              <Stack key={i} direction="row" alignItems="center" spacing={2}>
                <LinearProgress variant="determinate" value={70 - i * 8} sx={{ flex: 1, height: 8, borderRadius: 5 }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>Duel #{i + 1}</Typography>
              </Stack>
            ))}
          </Stack>
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Season Stats</Typography>
          <Divider sx={{ mb: 2, opacity: 0.2 }} />
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" color="secondary.main" fontWeight={800}>{top[0]?.elo ?? 0}</Typography>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>Top ELO</Typography>
              </Paper>
            </Grid>
            <Grid item xs={6}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" color="secondary.main" fontWeight={800}>{ranked.reduce((a, b) => a + b.wins, 0)}</Typography>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>Total Wins</Typography>
              </Paper>
            </Grid>
            <Grid item xs={6}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" color="secondary.main" fontWeight={800}>{ranked.length}</Typography>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>Champions</Typography>
              </Paper>
            </Grid>
            <Grid item xs={6}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" color="secondary.main" fontWeight={800}>{Math.max(0, 1000 + (top[0]?.elo ?? 0) - 1000)}</Typography>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>ELO Delta</Typography>
              </Paper>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
    </Grid>
  );
}


