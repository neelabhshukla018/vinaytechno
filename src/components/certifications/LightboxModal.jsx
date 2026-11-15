import React, { useEffect } from 'react';
import { X, Calendar, Building, ShieldCheck, Download } from 'lucide-react';
import { formatDate } from '../../lib/utils';

export default function LightboxModal({ certificate, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navyDark/90 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-700 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-brand-border bg-brand-bg">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-brand-navy line-clamp-1">
                {certificate.title}
              </h3>
              <p className="text-xs text-brand-muted">
                Official Compliance &amp; Accreditation Record
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:text-brand-navy hover:bg-slate-200 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Image Frame */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 bg-slate-900/5 flex items-center justify-center min-h-[300px]">
          <img
            src={certificate.image_url}
            alt={certificate.title}
            className="max-h-[60vh] max-w-full object-contain rounded-lg shadow-card border border-brand-border bg-white"
          />
        </div>

        {/* Certificate Metadata Footer */}
        <div className="p-4 sm:p-6 border-t border-brand-border bg-white grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <span className="font-semibold text-brand-muted block uppercase tracking-wider text-[10px]">
              Issuing Organization
            </span>
            <span className="text-sm font-bold text-brand-navy mt-0.5 block">
              {certificate.issuing_organization}
            </span>
          </div>

          <div>
            <span className="font-semibold text-brand-muted block uppercase tracking-wider text-[10px]">
              Certificate / Reg No.
            </span>
            <span className="text-sm font-mono font-bold text-brand-blue mt-0.5 block">
              {certificate.certificate_number || 'Official Record'}
            </span>
          </div>

          <div>
            <span className="font-semibold text-brand-muted block uppercase tracking-wider text-[10px]">
              Validity Period
            </span>
            <span className="text-sm font-semibold text-brand-navy mt-0.5 block">
              {certificate.issue_date ? formatDate(certificate.issue_date) : 'Active'} 
              {certificate.expiry_date ? ` — ${formatDate(certificate.expiry_date)}` : ' (Permanent Registration)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
