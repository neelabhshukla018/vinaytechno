import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

// Authorized SS Technology Administrators
export const AUTHORIZED_ADMIN_EMAILS = ['pv108202@gmail.com'];
export const AUTHORIZED_ADMIN_UUIDS = ['0179c4a2-0cdb-4c0f-b983-0cba89bf931e'];

const AuthContext = createContext({
  user: null,
  session: null,
  profile: null,
  isAdmin: false,
  loading: true,
  signIn: async () => {},
  signOut: async () => {},
  refreshProfile: async () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (userId, userEmail) => {
    if (!isSupabaseConfigured || !userId) {
      setProfile(null);
      setIsAdmin(false);
      return;
    }

    const isDesignatedAdmin = 
      AUTHORIZED_ADMIN_UUIDS.includes(userId) || 
      (userEmail && AUTHORIZED_ADMIN_EMAILS.includes(userEmail.toLowerCase()));

    try {
      // 1. Query existing profile
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (data) {
        setProfile(data);
        setIsAdmin(data.role === 'admin' || isDesignatedAdmin);

        // If existing record has non-admin role but is designated admin, update to admin
        if (isDesignatedAdmin && data.role !== 'admin') {
          await supabase
            .from('profiles')
            .update({ role: 'admin' })
            .eq('id', userId);
        }
        return;
      }

      // 2. If profile record does not exist yet and user is designated administrator, create it
      if (isDesignatedAdmin) {
        const newProfile = {
          id: userId,
          email: userEmail || 'pv108202@gmail.com',
          role: 'admin',
        };

        const { data: created, error: insertError } = await supabase
          .from('profiles')
          .upsert(newProfile, { onConflict: 'id' })
          .select()
          .maybeSingle();

        if (created) {
          setProfile(created);
        } else {
          setProfile(newProfile);
        }
        setIsAdmin(true);
        return;
      }

      setProfile(null);
      setIsAdmin(false);
    } catch (err) {
      console.warn('Profile fetch note:', err.message);
      if (isDesignatedAdmin) {
        setIsAdmin(true);
        setProfile({ id: userId, email: userEmail, role: 'admin' });
      } else {
        setIsAdmin(false);
      }
    }
  };

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    // Get current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id, session.user.email).finally(() => setLoading(false));
      } else {
        setLoading(false);
      }
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          await fetchProfile(session.user.id, session.user.email);
        } else {
          setProfile(null);
          setIsAdmin(false);
        }
        setLoading(false);
      }
    );

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const signIn = async (email, password) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured. Please supply VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env file.');
    }
    const cleanEmail = (email || '').trim();
    const cleanPassword = (password || '').trim();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password: cleanPassword,
    });
    if (error) throw error;
    if (data?.user) {
      setUser(data.user);
      setSession(data.session);
      if (
        AUTHORIZED_ADMIN_UUIDS.includes(data.user.id) || 
        AUTHORIZED_ADMIN_EMAILS.includes(data.user.email?.toLowerCase())
      ) {
        setIsAdmin(true);
        setProfile({ id: data.user.id, email: data.user.email, role: 'admin' });
      }
      try {
        await fetchProfile(data.user.id, data.user.email);
      } catch (profileErr) {
        console.warn('Non-fatal profile fetch warning:', profileErr);
      }
    }
    return data;
  };

  const signOut = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setSession(null);
    setProfile(null);
    setIsAdmin(false);
  };

  const refreshProfile = async () => {
    if (user?.id) {
      await fetchProfile(user.id, user.email);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        isAdmin,
        loading,
        signIn,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
