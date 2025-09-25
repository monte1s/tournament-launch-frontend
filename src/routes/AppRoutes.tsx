import { Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from '../views/HomePage';
import { PlayPage } from '../views/PlayPage';
import { LeaderboardPage } from '../views/LeaderboardPage';
import { LoginPage } from '../views/auth/LoginPage';
import { SignupPage } from '../views/auth/SignupPage';
import { ProfilePage } from '../views/ProfilePage';
import { ProtectedRoute } from '../routes/ProtectedRoute';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/play" element={<ProtectedRoute><PlayPage /></ProtectedRoute>} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}


