import { Box } from '@mui/material';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.svg';

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <Box component={Link} to="/" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, textDecoration: 'none' }}>
      <Box component="img" src={logo} alt="Arcane Arena" sx={{ width: size, height: size }} />
    </Box>
  );
}


