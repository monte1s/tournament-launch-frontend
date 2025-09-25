import { useState } from 'react';
import { AppBar, Box, Container, IconButton, Tab, Tabs, Toolbar } from '@mui/material';
import SportsKabaddiIcon from '@mui/icons-material/SportsKabaddi';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const tabs = [
  { label: 'Home', path: '/' },
  { label: 'Play', path: '/play' },
  { label: 'Leaderboard', path: '/leaderboard' },
  { label: 'Login', path: '/login', guestOnly: true },
  { label: 'Signup', path: '/signup', guestOnly: true },
  { label: 'Profile', path: '/profile', authOnly: true }
];

export function AppHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [value, setValue] = useState(tabs.findIndex(t => t.path === location.pathname) || 0);

  const visibleTabs = tabs.filter(t => {
    if (t.authOnly && !user) return false;
    if (t.guestOnly && user) return false;
    return true;
  });

  return (
    <AppBar position="static" color="transparent" sx={{ borderBottom: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(6px)' }}>
      <Toolbar>
        <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 2, cursor: 'pointer' }} onClick={() => navigate('/')}>            
            <IconButton color="primary" size="large">
              <SportsKabaddiIcon fontSize="inherit" />
            </IconButton>
            <Box component={Link} to="/" sx={{ ml: 1, textDecoration: 'none', color: 'primary.main', fontWeight: 800, fontSize: 20 }}>
              Arcane Arena
            </Box>
          </Box>
          <Box sx={{ flexGrow: 1 }} />
          <Tabs
            value={visibleTabs.findIndex(t => t.path === location.pathname)}
            onChange={(_, newValue) => navigate(visibleTabs[newValue].path)}
            textColor="inherit"
            indicatorColor="secondary"
          >
            {visibleTabs.map(t => (
              <Tab key={t.path} label={t.label} />
            ))}
          </Tabs>
        </Container>
      </Toolbar>
    </AppBar>
  );
}


