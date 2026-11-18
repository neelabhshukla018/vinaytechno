import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  Lock, 
  Mail, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  Server, 
  Layers,
  Database
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { isSupabaseConfigured, isSecretKey } from '../../lib/supabase';
import Logo from '../../components/common/Logo';
import { toast } from 'sonner';

export default function AdminLoginPage() {
  const { signIn, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // If already logged in, redirect to dashboard or intended route
  useEffect(() => {
    if (user) {
      const target = location.state?.from?.pathname || '/admin/dashboard';
      navigate(target, { replace: true });
    }
  }, [user, navigate, location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanEmail = (email || '').trim();
    const cleanPassword = (password || '').trim();

    if (!cleanEmail || !cleanPassword) {
      setErrorMsg('Please enter both your admin email and password.');
      return;
    }

    try {
      setLoading(true);
      await signIn(cleanEmail, cleanPassword);
      toast.success('Signed in successfully! Welcome to Admin CMS.');
      const target = location.state?.from?.pathname || '/admin/dashboard';
      navigate(target, { replace: true });
    } catch (err) {
      console.error('Sign-in error:', err);
      const msg = err.message || 'Invalid login credentials. Please verify your email and password.';
      setErrorMsg(msg);
      toast.error('Authentication failed: ' + msg);
    } finally {
      setLoading(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen min-h-[100dvh] bg-brand-bg flex flex-col justify-between relative selection:bg-brand-accent/20 overflow-x-hidden">
      {/* Background subtle technical pattern */}
      <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />

      {/* Ambient background soft glow effects */}
      <div className="absolute -top-32 -right-32 w-72 sm:w-96 h-72 sm:h-96 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-72 sm:w-96 h-72 sm:h-96 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Navigation Bar */}
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-2 relative z-20 flex items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-3 py-2 sm:px-3.5 sm:py-2 rounded-xl text-xs font-semibold text-brand-text skeuo-btn-light active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-brand-accent/30"
          title="Return to SS Technology Public Website"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-brand-accent flex-shrink-0" />
          <span className="hidden xs:inline">Back to Public Website</span>
          <span className="xs:hidden">Live Site</span>
        </Link>

        {/* Live System Operational Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-brand-border/80 text-[11px] text-brand-muted skeuo-badge shadow-xs">
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-semibold text-brand-text whitespace-nowrap">System Active</span>
          <span className="text-slate-300 hidden sm:inline">•</span>
          <span className="hidden sm:inline font-mono text-[10px] text-brand-muted">TLS 1.3</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-sm sm:max-w-md lg:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 my-auto py-6 sm:py-10 relative z-10 flex flex-col justify-center">
        
        {/* Responsive Dual-Pane Card (1-column on mobile/tablet, 2-column on desktop) */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-brand-border skeuo-card overflow-hidden shadow-card lg:grid lg:grid-cols-12">
          
          {/* Left Column: Enterprise Context & Security Badge (Integrated on desktop, compact on mobile) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#FDFBF7] via-white to-[#F5ECE6]/40 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-brand-border/80 flex flex-col justify-between relative">
            
            {/* Subtle background tech grid in the brand column */}
            <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              {/* Logo Presentation */}
              <div className="flex justify-center lg:justify-start">
                <Logo size="md" className="sm:hidden" />
                <Logo size="lg" className="hidden sm:inline-flex" />
              </div>

              {/* Headings */}
              <div className="text-center lg:text-left space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F5ECE6] text-brand-accent border border-[#B96840]/20 text-[10px] font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3 h-3 text-brand-accent flex-shrink-0" />
                  <span>Central Operations Console</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-brand-text font-heading tracking-tight">
                  Admin Content Management
                </h1>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  Authorized personnel only. Direct database session for managing lab equipment, compliance records, and customer quotations.
                </p>
              </div>

              {/* Desktop-only Key Pillars / Capabilities */}
              <div className="hidden lg:flex flex-col space-y-3 pt-2">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-brand-border/70 skeuo-badge">
                  <div className="w-7 h-7 rounded-lg bg-[#F5ECE6] text-brand-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Database className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-brand-text">Row-Level Security (RLS)</h4>
                    <p className="text-[11px] text-brand-muted leading-tight mt-0.5">
                      Encrypted Supabase PostgreSQL session with role verification.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-brand-border/70 skeuo-badge">
                  <div className="w-7 h-7 rounded-lg bg-[#F5ECE6] text-brand-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Layers className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-brand-text">Real-Time Catalogue Control</h4>
                    <p className="text-[11px] text-brand-muted leading-tight mt-0.5">
                      Publish products, update categories, and sync brochures in seconds.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-brand-border/70 skeuo-badge">
                  <div className="w-7 h-7 rounded-lg bg-[#F5ECE6] text-brand-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-brand-text">ISO &amp; NABL Compliance Vault</h4>
                    <p className="text-[11px] text-brand-muted leading-tight mt-0.5">
                      Secure management for calibration and institutional credentials.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom session indicator (Desktop) */}
            <div className="hidden lg:flex items-center justify-between pt-6 border-t border-brand-border/70 text-[11px] text-brand-muted relative z-10">
              <span className="flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-brand-accent" />
                <span>Encrypted Channel</span>
              </span>
              <span className="font-mono text-[10px] text-brand-text bg-white px-2 py-0.5 rounded border border-brand-border">
                256-BIT AES
              </span>
            </div>
          </div>

          {/* Right Column: Tactile Sign-in Form */}
          <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-center">
            
            <div className="mb-6 space-y-1">
              <h2 className="text-lg sm:text-xl font-extrabold text-brand-text font-heading">
                Sign In to Admin CMS
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted">
                Enter your administrative email and password to access the portal.
              </p>
            </div>

            {/* Critical Configuration Warning: Secret Key in Browser */}
            {isSecretKey && (
              <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-300 text-rose-900 text-xs space-y-2 skeuo-badge overflow-hidden max-w-full">
                <div className="flex items-center gap-2 font-bold text-rose-800">
                  <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                  <span>Replace Secret Key with Public Anon Key</span>
                </div>
                <p className="leading-relaxed break-words">
                  You have added a secret service-role key (<code className="font-mono bg-rose-100 px-1 py-0.5 rounded text-rose-900 break-all">sb_secret_...</code>). Supabase strictly blocks secret keys in browsers to safeguard database access.
                </p>
                <div className="pt-1">
                  <p className="font-bold text-rose-950">How to fix in 30 seconds:</p>
                  <ol className="list-decimal list-inside space-y-1 mt-1 text-[11px] text-rose-800">
                    <li className="break-words">
                      Open <a href="https://supabase.com/dashboard/project/aqqcvwemegpvdrnahwgs/settings/api" target="_blank" rel="noopener noreferrer" className="underline font-bold text-rose-950 break-all">Supabase Settings &rarr; API</a>
                    </li>
                    <li className="break-words">
                      Under <strong>Project API keys</strong>, copy the key labeled <strong>anon public</strong> (starts with <code className="font-mono break-all">eyJ...</code> or <code className="font-mono break-all">sbp_...</code>)
                    </li>
                    <li className="break-words">
                      Paste it into <code className="font-mono bg-rose-100 px-1 py-0.5 rounded break-all">.env</code> as <code className="font-mono break-all">VITE_SUPABASE_ANON_KEY</code>
                    </li>
                  </ol>
                </div>
              </div>
            )}

            {/* Warning: Supabase Credentials Unconfigured */}
            {!isSupabaseConfigured && !isSecretKey && (
              <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-2 skeuo-badge overflow-hidden max-w-full">
                <div className="flex items-center gap-2 font-bold text-amber-800">
                  <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>Supabase Credentials Required</span>
                </div>
                <p className="leading-relaxed break-words">
                  To enable live Supabase authentication, configure <code className="font-mono bg-amber-100 px-1 py-0.5 rounded break-all">VITE_SUPABASE_URL</code> and <code className="font-mono bg-amber-100 px-1 py-0.5 rounded break-all">VITE_SUPABASE_ANON_KEY</code> in your <code className="font-mono">.env</code> file.
                </p>
              </div>
            )}

            {/* Real-time Error Notification */}
            {errorMsg && (
              <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5 skeuo-badge overflow-hidden break-words">
                <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                <span className="font-semibold leading-relaxed">{errorMsg}</span>
              </div>
            )}

            {/* Sign In Form */}
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              
              {/* Admin Email Input */}
              <div>
                <label 
                  htmlFor="admin-email" 
                  className="block text-xs font-semibold text-brand-text mb-1.5"
                >
                  Admin Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-brand-neutral absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="username email"
                    required
                    placeholder="admin@sstechlab.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    className="w-full pl-10 pr-4 py-3 sm:py-2.5 text-base sm:text-sm rounded-xl skeuo-input min-h-[46px] sm:min-h-[42px] touch-manipulation text-brand-text placeholder:text-brand-neutral/70 focus:outline-none"
                  />
                </div>
              </div>

              {/* Admin Password Input */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label 
                    htmlFor="admin-password" 
                    className="block text-xs font-semibold text-brand-text"
                  >
                    Password
                  </label>
                  <span className="text-[11px] text-brand-muted">
                    Session Protected
                  </span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-brand-neutral absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    className="w-full pl-10 pr-12 py-3 sm:py-2.5 text-base sm:text-sm rounded-xl skeuo-input min-h-[46px] sm:min-h-[42px] touch-manipulation text-brand-text placeholder:text-brand-neutral/70 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-lg text-brand-neutral hover:text-brand-text active:scale-95 transition-all touch-manipulation focus:outline-none focus:ring-2 focus:ring-brand-accent/20 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[48px] sm:min-h-[44px] inline-flex items-center justify-center gap-2 py-3 sm:py-2.5 px-5 rounded-xl skeuo-btn-accent text-white text-sm sm:text-base font-semibold disabled:opacity-70 active:scale-[0.98] transition-all touch-manipulation shadow-skeuo-btn-orange cursor-pointer"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Verifying credentials...</span>
                  </div>
                ) : (
                  <>
                    <span>Sign In to Admin CMS</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Security & Role Policy Notice (Mobile & Tablet) */}
            <div className="mt-6 pt-5 border-t border-brand-border/70 space-y-2 text-xs text-brand-muted">
              <div className="flex items-center gap-2 text-brand-text font-semibold text-xs">
                <ShieldCheck className="w-4 h-4 text-brand-accent flex-shrink-0" />
                <span>Role-Based Access Control</span>
              </div>
              <p className="leading-relaxed text-[11px] text-brand-muted break-words">
                Access is restricted to authorized accounts registered in your Supabase Auth project. Admin privileges are verified via the <code className="font-mono text-brand-text bg-brand-bgSecondary px-1 py-0.5 rounded">profiles</code> table.
              </p>
            </div>

          </div>

        </div>

      </main>

      {/* Responsive Bottom Footer */}
      <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 relative z-20 text-center text-xs text-brand-muted flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-center sm:text-left">
          <p className="text-[11px] sm:text-xs">
            &copy; {currentYear} <strong className="text-brand-text">SS Technology</strong>. Precision Testing &amp; Industrial Systems.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-[11px]">
          <Link
            to="/contact?type=support"
            className="text-brand-muted hover:text-brand-accent transition-colors font-medium hover:underline"
          >
            Technical Support
          </Link>
          <span className="text-brand-border">•</span>
          <span className="text-brand-neutral font-medium">
            Authorized Personnel Only
          </span>
        </div>
      </footer>
    </div>
  );
}
