import { createClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
// Strip trailing /rest/v1, /rest/v1/, or slashes so both raw host and REST path work flawlessly
export const supabaseUrl = rawUrl.replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
export const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

// Supabase browser safety check: keys starting with sb_secret_ are service-role keys forbidden in browsers
export const isSecretKey = Boolean(supabaseAnonKey && supabaseAnonKey.startsWith('sb_secret_'));

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  !isSecretKey &&
  supabaseAnonKey !== 'PASTE_COPIED_PUBLISHABLE_KEY_HERE' &&
  !supabaseAnonKey.includes('placeholder') &&
  !supabaseAnonKey.includes('...') &&
  supabaseUrl !== 'https://your-project-id.supabase.co' &&
  !supabaseUrl.includes('example.com')
);

if (isSecretKey) {
  console.error(
    '❌ Supabase Error: A secret API key (sb_secret_...) was provided in VITE_SUPABASE_ANON_KEY. ' +
    'Supabase forbids service-role secret keys in browser apps for security. ' +
    'Please copy the public `anon` key from: https://supabase.com/dashboard/project/_/settings/api'
  );
} else if (!isSupabaseConfigured) {
  console.warn(
    '⚠️ Supabase credentials (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY) are missing or set to placeholder values. Please configure them in your .env file.'
  );
}

// Fallback dummy URL and anon key to prevent createClient from throwing on initialization
const validUrl = (supabaseUrl && !isSecretKey) ? supabaseUrl : 'https://placeholder.supabase.co';
const validKey = isSupabaseConfigured ? supabaseAnonKey : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.placeholder';

export const supabase = createClient(validUrl, validKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
