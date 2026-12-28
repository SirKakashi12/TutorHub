import { createContext, useContext, type ReactNode } from 'react';

// Placeholder shape. Stage 4 replaces it with the Session type from Supabase.
export type AuthSession = { user: { id: string; email?: string } };

type AuthContextValue = { session: AuthSession | null; loading: boolean };

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// No real authentication yet: nobody is signed in and there is nothing to load.
const signedOut: AuthContextValue = { session: null, loading: false };

export function AuthProvider({ children }: { children: ReactNode }) {
  return <AuthContext.Provider value={signedOut}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}