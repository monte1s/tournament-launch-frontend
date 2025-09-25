import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type User = {
  id: string;
  username: string;
  elo: number;
};

type AuthContextValue = {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  signup: (username: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem('aa:user');
    if (raw) setUser(JSON.parse(raw));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('aa:user', JSON.stringify(user));
    else localStorage.removeItem('aa:user');
  }, [user]);

  const login = async (username: string) => {
    await new Promise(r => setTimeout(r, 400));
    setUser({ id: crypto.randomUUID(), username, elo: 1000 });
  };

  const signup = async (username: string) => {
    await new Promise(r => setTimeout(r, 600));
    setUser({ id: crypto.randomUUID(), username, elo: 1000 });
  };

  const logout = () => setUser(null);

  const value = useMemo(() => ({ user, login, signup, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}


