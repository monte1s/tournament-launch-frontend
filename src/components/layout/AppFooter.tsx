import { Box, Container, Link, Typography } from '@mui/material';

export function AppFooter() {
  return (
    <Box component="footer" sx={{ borderTop: '1px solid rgba(255,255,255,0.08)', mt: 6, py: 3, backgroundColor: 'rgba(0,0,0,0.2)' }}>
      <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          © {new Date().getFullYear()} Arcane Arena
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Link href="#" underline="hover" color="inherit" variant="body2">About</Link>
          <Link href="#" underline="hover" color="inherit" variant="body2">Rules</Link>
          <Link href="#" underline="hover" color="inherit" variant="body2">Support</Link>
        </Box>
      </Container>
    </Box>
  );
}


