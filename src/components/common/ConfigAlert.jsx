import React, { useState } from 'react';
import { AlertCircle, X, ExternalLink, Key } from 'lucide-react';
import { isSupabaseConfigured } from '../../lib/supabase';

export default function ConfigAlert() {
  const [dismissed, setDismissed] = useState(false);

  if (isSupabaseConfigured || dismissed) {
    return null;
  }

  return (
    <div className="bg-amber-500/10 border-b border-amber-500/30 text-amber-900 px-4 py-2.5 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Key className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <p>
            <span className="font-semibold text-amber-800">Supabase Setup:</span> Running in preview mode. To connect your live Supabase database, set <code className="bg-amber-100 px-1.5 py-0.5 rounded text-amber-900 font-mono text-xs">VITE_SUPABASE_URL</code> and <code className="bg-amber-100 px-1.5 py-0.5 rounded text-amber-900 font-mono text-xs">VITE_SUPABASE_ANON_KEY</code> in your <code className="font-mono">.env</code> file.
          </p>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-amber-700 hover:text-amber-950 p-1 rounded-md transition-colors"
          title="Dismiss banner"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
