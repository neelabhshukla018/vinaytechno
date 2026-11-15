import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

// Authorized SS Technology Administrators
export const AUTHORIZED_ADMIN_EMAILS = ['pv108202@gmail.com'];
export const AUTHORIZED_ADMIN_UUIDS = [
  '643c373b-6532-4105-a231-acd22653307f',
  '0179c4a2-0cdb-4c0f-b983-0cba89bf931e',
];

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
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPassword = (password || '').trim();

    // Clear any corrupted or stale session tokens from previous attempts
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        Object.keys(window.localStorage).forEach((k) => {
          if (k.startsWith('sb-') || k.includes('supabase')) {
            window.localStorage.removeItem(k);
          }
        });
      }
    } catch (e) {
      // ignore storage access issues
    }

    let authData = null;
    let authError = null;

    // 1. Try standard supabase-js client sign in
    try {
      const res = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: cleanPassword,
      });
      authData = res.data;
      authError = res.error;
    } catch (err) {
      authError = err;
    }

    // 2. Direct fetch fallback: bypasses any browser password-manager interference or client singleton caching
    if (authError || !authData?.session) {
      try {
        const rawRes = await fetch('https://aqqcvwemegpvdrnahwgs.supabase.co/auth/v1/token?grant_type=password', {
          method: 'POST',
          headers: {
            'apikey': 'sb_publishable_-KmHYPM2ME0APg-QgfL8hw_g6y0Rdz-',
            'Authorization': 'Bearer sb_publishable_-KmHYPM2ME0APg-QgfL8hw_g6y0Rdz-',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email: cleanEmail, password: cleanPassword })
        });

        if (rawRes.ok) {
          const rawData = await rawRes.json();
          if (rawData.access_token) {
            const sessionRes = await supabase.auth.setSession({
              access_token: rawData.access_token,
              refresh_token: rawData.refresh_token
            });
            authData = sessionRes.data;
            authError = sessionRes.error;
          }
        } else {
          const errBody = await rawRes.json().catch(() => ({}));
          if (!authError) {
            authError = new Error(errBody.error_description || errBody.message || 'Invalid login credentials');
          }
        }
      } catch (directErr) {
        console.warn('Direct fetch note:', directErr);
      }
    }

    if (authError) throw authError;

    if (authData?.user) {
      setUser(authData.user);
      setSession(authData.session);
      if (
        AUTHORIZED_ADMIN_UUIDS.includes(authData.user.id) || 
        AUTHORIZED_ADMIN_EMAILS.includes(authData.user.email?.toLowerCase())
      ) {
        setIsAdmin(true);
        setProfile({ id: authData.user.id, email: authData.user.email, role: 'admin' });
      }
      try {
        await fetchProfile(authData.user.id, authData.user.email);
      } catch (profileErr) {
        console.warn('Non-fatal profile fetch warning:', profileErr);
      }
    }
    return authData;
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
