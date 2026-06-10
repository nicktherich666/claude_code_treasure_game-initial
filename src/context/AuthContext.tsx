import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initDb, createUser, verifyUser, saveScore as dbSaveScore, getScoreHistory as dbGetScoreHistory } from '@/lib/db';
import type { Database } from 'sql.js';

interface User {
  id: number;
  username: string;
}

export type AuthMode = 'loading' | 'unauthenticated' | 'authenticated' | 'guest';

interface AuthContextValue {
  mode: AuthMode;
  user: User | null;
  db: Database | null;
  signUp: (username: string, password: string) => Promise<void>;
  signIn: (username: string, password: string) => Promise<void>;
  signOut: () => void;
  playAsGuest: () => void;
  saveScore: (score: number) => void;
  getScoreHistory: () => Array<{ score: number; played_at: string }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const SESSION_KEY = 'treasure_session';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<AuthMode>('loading');
  const [user, setUser] = useState<User | null>(null);
  const [db, setDb] = useState<Database | null>(null);

  useEffect(() => {
    initDb()
      .then(database => {
        setDb(database);
        const session = localStorage.getItem(SESSION_KEY);
        if (session) {
          setUser(JSON.parse(session));
          setMode('authenticated');
        } else {
          setMode('unauthenticated');
        }
      })
      .catch(() => setMode('unauthenticated'));
  }, []);

  const signUp = async (username: string, password: string) => {
    if (!db) throw new Error('Database not ready');
    try {
      const newUser = await createUser(db, username, password);
      localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
      setUser(newUser);
      setMode('authenticated');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('UNIQUE')) throw new Error('Username already taken');
      throw err;
    }
  };

  const signIn = async (username: string, password: string) => {
    if (!db) throw new Error('Database not ready');
    const found = await verifyUser(db, username, password);
    if (!found) throw new Error('Invalid username or password');
    localStorage.setItem(SESSION_KEY, JSON.stringify(found));
    setUser(found);
    setMode('authenticated');
  };

  const signOut = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    setMode('unauthenticated');
  };

  const playAsGuest = () => {
    setUser(null);
    setMode('guest');
  };

  const saveScore = (score: number) => {
    if (mode !== 'authenticated' || !db || !user) return;
    dbSaveScore(db, user.id, score);
  };

  const getScoreHistory = (): Array<{ score: number; played_at: string }> => {
    if (mode !== 'authenticated' || !db || !user) return [];
    return dbGetScoreHistory(db, user.id);
  };

  return (
    <AuthContext.Provider value={{ mode, user, db, signUp, signIn, signOut, playAsGuest, saveScore, getScoreHistory }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
