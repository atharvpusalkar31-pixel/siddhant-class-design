import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { supabase } from './supabase';
import type { Profile } from './supabase';

type AuthState = {
  profile: Profile | null;
  loading: boolean;
  signInWithLoginId: (loginId: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadCurrent() {
      const { data: { session } } = await supabase.auth.getSession();
      if (cancelled) return;
      if (session?.user) {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .maybeSingle();
        if (!cancelled) setProfile((data as Profile) ?? null);
      } else {
        setProfile(null);
      }
      if (!cancelled) setLoading(false);
    }

    loadCurrent();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      (async () => {
        if (session?.user) {
          const { data } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .maybeSingle();
          if (!cancelled) setProfile((data as Profile) ?? null);
        } else {
          if (!cancelled) setProfile(null);
        }
        if (!cancelled) setLoading(false);
      })();
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);

  async function signInWithLoginId(loginId: string, password: string) {
    const cleaned = loginId.trim().toUpperCase();
    const { data: prof, error: profError } = await supabase
      .from('profiles')
      .select('id')
      .eq('login_id', cleaned)
      .maybeSingle();

    if (profError) return { error: 'Sign-in failed. Please try again.' };
    if (!prof) return { error: 'Invalid login ID or password.' };

    // Email-style credential derived from the login ID; the real account
    // lives in Supabase auth, keyed by this deterministic email.
    const email = `${cleaned.toLowerCase()}@siddhantclasses.app`;
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) return { error: 'Invalid login ID or password.' };
    return { error: null };
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  return (
    <AuthContext.Provider value={{ profile, loading, signInWithLoginId, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
