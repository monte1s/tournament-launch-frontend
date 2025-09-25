import { Box, Container } from '@mui/material';
import { AppHeader } from './components/layout/AppHeader';
import { AppFooter } from './components/layout/AppFooter';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(180deg, #0b0c16 0%, #181a2f 100%)', display: 'flex', flexDirection: 'column' }}>
      <AppHeader />
      <Container maxWidth="lg" sx={{ pt: 3, pb: 6, flex: 1 }}>
        <AppRoutes />
      </Container>
      <AppFooter />
    </Box>
  );
}


