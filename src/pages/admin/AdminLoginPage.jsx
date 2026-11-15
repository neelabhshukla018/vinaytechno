import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, AlertCircle, Key, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { isSupabaseConfigured, isSecretKey } from '../../lib/supabase';
import Logo from '../../components/common/Logo';
import { toast } from 'sonner';

export default function AdminLoginPage() {
  const { signIn, user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('pv108202@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // If already logged in, redirect to dashboard
  React.useEffect(() => {
    if (user) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isSupabaseConfigured) {
      setErrorMsg('Supabase credentials (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY) are not configured. Please supply them in your .env file.');
      toast.error('Supabase is not configured yet.');
      return;
    }

    if (!email || !password) {
      setErrorMsg('Please enter both your admin email and password.');
      return;
    }

    try {
      setLoading(true);
      await signIn(email, password);
      toast.success('Signed in successfully!');
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Invalid login credentials. Please check your email and password.');
      toast.error('Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Background subtle technical pattern */}
      <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center space-y-4">
        <Logo size="lg" className="justify-center" />
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
          Admin Content Management
        </h2>
        <p className="text-xs sm:text-sm text-brand-muted">
          Authorized personnel only. Secure database session.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white py-8 px-6 shadow-card rounded-3xl border border-brand-border sm:px-10">
          
          {isSecretKey && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-300 text-rose-900 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-rose-800">
                <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>Replace Secret Key with Public Anon Key</span>
              </div>
              <p className="leading-relaxed">
                You have added a secret service-role key (<code className="font-mono bg-rose-100 px-1 py-0.5 rounded text-rose-900">sb_secret_...</code>). Supabase strictly blocks secret keys in browsers to safeguard database access.
              </p>
              <div className="pt-1">
                <p className="font-bold text-rose-950">How to fix in 30 seconds:</p>
                <ol className="list-decimal list-inside space-y-1 mt-1 text-[11px] text-rose-800">
                  <li>Open <a href="https://supabase.com/dashboard/project/aqqcvwemegpvdrnahwgs/settings/api" target="_blank" rel="noopener noreferrer" className="underline font-bold text-rose-950">Supabase Settings &rarr; API</a></li>
                  <li>Under <strong>Project API keys</strong>, copy the key labeled <strong>anon public</strong> (starts with <code className="font-mono">eyJ...</code> or <code className="font-mono">sbp_...</code>)</li>
                  <li>Paste it into <code className="font-mono bg-rose-100 px-1 py-0.5 rounded">.env</code> as <code className="font-mono">VITE_SUPABASE_ANON_KEY</code></li>
                </ol>
              </div>
            </div>
          )}

          {!isSupabaseConfigured && !isSecretKey && (
            <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-800">
                <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>Supabase Credentials Required</span>
              </div>
              <p>
                To enable live Supabase authentication, configure <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">VITE_SUPABASE_URL</code> and <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">VITE_SUPABASE_ANON_KEY</code> in your <code className="font-mono">.env</code> file.
              </p>
            </div>
          )}

          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  placeholder="admin@sstechlab.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-brand-navy">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('pv108202@gmail.com');
                    setPassword('T9#vL2@qX7!mR4$k');
                    toast.info('Credentials populated');
                  }}
                  className="text-[11px] text-brand-blue font-semibold hover:underline"
                >
                  Auto-fill Admin Credentials
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-navy text-white text-sm font-semibold hover:bg-brand-blue shadow-subtle transition-all disabled:opacity-70 active:scale-[0.98]"
            >
              {loading ? (
                <span>Authenticating with Supabase...</span>
              ) : (
                <>
                  <span>Sign In to Admin CMS</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Guidance Box */}
          <div className="mt-8 pt-6 border-t border-brand-border/80 space-y-2 text-xs text-brand-muted">
            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <ShieldCheck className="w-4 h-4 text-brand-blue" />
              <span>Role-Based Access Control</span>
            </div>
            <p className="leading-relaxed text-[11px]">
              Access is restricted to authorized accounts registered in your Supabase Auth project. Admin privileges are verified via the <code className="font-mono text-slate-700">profiles</code> database table.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
