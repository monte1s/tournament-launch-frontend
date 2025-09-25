import { Box, Button, Paper, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext';

export function ProfilePage() {
  const { user, logout } = useAuth();
  if (!user) return null;
  return (
    <Paper sx={{ p: 3, maxWidth: 640, mx: 'auto' }}>
      <Typography variant="h5" gutterBottom>Profile</Typography>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h6">{user.username}</Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>ELO {user.elo}</Typography>
        </Box>
        <Button variant="outlined" color="secondary" onClick={logout}>Logout</Button>
      </Box>
    </Paper>
  );
}


