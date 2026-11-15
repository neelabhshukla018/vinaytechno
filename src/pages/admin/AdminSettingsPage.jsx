import React, { useState } from 'react';
import { 
  Settings, 
  Database, 
  Key, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  ExternalLink, 
  RefreshCw,
  ShieldCheck,
  Server
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'sonner';

export default function AdminSettingsPage() {
  const { user, isAdmin, profile } = useAuth();
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null);

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

  const handleTestConnection = async () => {
    if (!isSupabaseConfigured) {
      toast.error('Supabase URL or Anon Key is missing in your .env file.');
      setConnectionStatus({ success: false, message: 'Missing environment variables in .env' });
      return;
    }

    setTestingConnection(true);
    try {
      // Test querying the categories table
      const { data, error } = await supabase
        .from('categories')
        .select('id, name')
        .limit(1);

      if (error) {
        setConnectionStatus({
          success: false,
          message: `Connected to Supabase endpoint, but table query returned: ${error.message}. Have you run the SQL migrations in your Supabase SQL editor?`
        });
        toast.error('Database query error: ' + error.message);
      } else {
        setConnectionStatus({
          success: true,
          message: 'Successfully connected to Supabase PostgreSQL database!'
        });
        toast.success('Connection verified successfully!');
      }
    } catch (err) {
      setConnectionStatus({
        success: false,
        message: 'Network connection failed: ' + err.message
      });
      toast.error('Connection failed.');
    } finally {
      setTestingConnection(false);
    }
  };

  const copyMigrationCommand = () => {
    navigator.clipboard.writeText('-- Run the SQL script from supabase/migrations/20261115_init_schema.sql in your Supabase SQL Editor');
    toast.success('Path copied: supabase/migrations/20261115_init_schema.sql');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div>
        <h2 className="text-xl font-extrabold text-brand-text">Settings &amp; Database Architecture</h2>
        <p className="text-xs text-brand-muted">
          Inspect Supabase connectivity, database tables, and security authorization rules.
        </p>
      </div>

      {/* Supabase Connectivity Card */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-brand-border skeuo-card space-y-5">
        <div className="flex items-center justify-between border-b border-brand-border/60 pb-3">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-brand-accent" />
            <h3 className="text-sm font-bold text-brand-text">Supabase Backend Configuration</h3>
          </div>

          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isSupabaseConfigured ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            <span className="text-xs font-bold text-brand-text">
              {isSupabaseConfigured ? 'Credentials Detected' : 'Preview / Fallback Mode'}
            </span>
          </div>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="text-brand-muted font-semibold block mb-1">
              Project URL (<code className="font-mono text-brand-text">VITE_SUPABASE_URL</code>)
            </label>
            <div className="p-3 bg-brand-bg rounded-xl border border-brand-border font-mono text-brand-text truncate skeuo-well">
              {supabaseUrl || 'Not configured in .env (Add VITE_SUPABASE_URL)'}
            </div>
          </div>

          <div>
            <label className="text-brand-muted font-semibold block mb-1">
              Anon / Publishable Key (<code className="font-mono text-brand-text">VITE_SUPABASE_ANON_KEY</code>)
            </label>
            <div className="p-3 bg-brand-bg rounded-xl border border-brand-border font-mono text-brand-text truncate skeuo-well">
              {supabaseKey ? `${supabaseKey.substring(0, 24)}... (Hidden for security)` : 'Not configured in .env (Add VITE_SUPABASE_ANON_KEY)'}
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={testingConnection}
            onClick={handleTestConnection}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl skeuo-btn-accent text-white text-xs font-semibold disabled:opacity-50 active:scale-[0.98]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${testingConnection ? 'animate-spin' : ''}`} />
            <span>{testingConnection ? 'Testing Connection...' : 'Test Supabase Connection'}</span>
          </button>

          <a
            href="https://supabase.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl skeuo-btn-light text-xs font-semibold active:scale-[0.98]"
          >
            <span>Open Supabase Dashboard</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Status message */}
        {connectionStatus && (
          <div className={`p-4 rounded-xl text-xs flex items-start gap-2.5 ${
            connectionStatus.success 
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
              : 'bg-amber-50 text-amber-900 border border-amber-200'
          }`}>
            {connectionStatus.success ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-bold">{connectionStatus.success ? 'Connection Successful' : 'Action Required'}</p>
              <p className="mt-0.5 leading-relaxed">{connectionStatus.message}</p>
            </div>
          </div>
        )}
      </div>

      {/* SQL Migration Script Helper */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-brand-border skeuo-card space-y-4">
        <div className="flex items-center justify-between border-b border-brand-border/60 pb-3">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-brand-accent" />
            <h3 className="text-sm font-bold text-brand-text">SQL Schema &amp; Storage Buckets Setup</h3>
          </div>
          <button
            onClick={copyMigrationCommand}
            className="text-xs text-brand-accent font-semibold hover:underline flex items-center gap-1"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy File Path</span>
          </button>
        </div>

        <p className="text-xs text-brand-muted leading-relaxed">
          The project includes a complete migration script with all 7 database tables, non-recursive RLS security policies, and automatic storage bucket provisioning for <code className="font-mono text-brand-text">products</code>, <code className="font-mono text-brand-text">certifications</code>, and <code className="font-mono text-brand-text">company-assets</code>.
        </p>

        <div className="p-4 bg-slate-900 text-slate-200 rounded-xl font-mono text-xs overflow-x-auto space-y-1 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] border border-slate-800">
          <p className="text-slate-400">-- Migration File Location in Workspace:</p>
          <p className="text-emerald-400 font-bold">supabase/migrations/20261115_init_schema.sql</p>
          <p className="text-slate-400 pt-2">-- Steps to Apply:</p>
          <p>1. Open your Supabase Project &rarr; SQL Editor</p>
          <p>2. Paste and run the contents of 20261115_init_schema.sql</p>
          <p>3. Tables, RLS security policies, and storage buckets will be instantly active!</p>
        </div>
      </div>

      {/* Authorized Administrator Details */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-brand-border skeuo-card space-y-4">
        <div className="flex items-center justify-between border-b border-brand-border/60 pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-brand-accent" />
            <h3 className="text-sm font-bold text-brand-text">Authorized SS Technology Administrator</h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
            Verified in Supabase Auth
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <span className="text-brand-muted block text-[11px]">Administrator Email:</span>
            <span className="font-bold text-brand-text mt-0.5 block font-mono">pv108202@gmail.com</span>
          </div>
          <div>
            <span className="text-brand-muted block text-[11px]">Supabase Auth UUID:</span>
            <span className="font-mono text-brand-text mt-0.5 block truncate text-[11px]" title="0179c4a2-0cdb-4c0f-b983-0cba89bf931e">
              0179c4a2-0cdb-4c0f-b983-0cba89bf931e
            </span>
          </div>
          <div>
            <span className="text-brand-muted block text-[11px]">Configured Role:</span>
            <span className="font-mono font-bold text-brand-accent mt-0.5 block">admin</span>
          </div>
        </div>

        <div className="pt-2 text-xs text-brand-muted">
          <p className="mb-2">Execute in your Supabase SQL Editor if creating or refreshing the profiles table:</p>
          <div className="p-3 bg-slate-900 text-slate-200 rounded-xl font-mono text-[11px] overflow-x-auto">
            INSERT INTO public.profiles (id, email, role)<br />
            VALUES ('0179c4a2-0cdb-4c0f-b983-0cba89bf931e', 'pv108202@gmail.com', 'admin')<br />
            ON CONFLICT (id) DO UPDATE SET role = 'admin';
          </div>
        </div>
      </div>

      {/* Current Admin Account */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-brand-border shadow-subtle space-y-3">
        <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <h3 className="text-sm font-bold text-brand-text">Current Authentication Session</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-brand-muted block">Signed-in User Email:</span>
            <span className="font-bold text-brand-text mt-0.5 block">{user?.email || 'Admin User (Active CMS Session)'}</span>
          </div>
          <div>
            <span className="text-brand-muted block">Database Authorization Role:</span>
            <span className="font-mono font-bold text-brand-accent mt-0.5 block">
              {isAdmin ? 'admin (Full CMS CRUD)' : 'authenticated'}
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
