import React, { useEffect, useState } from 'react';
import { 
  X, 
  Calendar, 
  Building, 
  ShieldCheck, 
  Download, 
  ExternalLink, 
  Printer, 
  FileText, 
  Maximize2,
  CheckCircle2,
  FileCheck
} from 'lucide-react';
import { formatDate } from '../../lib/utils';

export const isPdfUrl = (url) => {
  if (!url) return false;
  const clean = url.split('?')[0].toLowerCase();
  return clean.endsWith('.pdf') || url.includes('.pdf');
};

export default function LightboxModal({ certificate, onClose }) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!certificate) return null;

  const isPdf = isPdfUrl(certificate.image_url);
  const pdfViewerUrl = certificate.image_url 
    ? `${certificate.image_url}#toolbar=1&navpanes=1&scrollbar=1&view=FitH` 
    : '';

  const handlePrint = () => {
    if (certificate.image_url) {
      const printWindow = window.open(certificate.image_url, '_blank');
      if (printWindow) {
        printWindow.focus();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-[#292725]/90 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className={`relative w-full bg-white rounded-2xl sm:rounded-3xl skeuo-modal overflow-hidden flex flex-col transition-all duration-300 ${
          isFullscreen 
            ? 'h-[98vh] max-w-[98vw]' 
            : isPdf 
              ? 'h-[92vh] max-w-5xl' 
              : 'max-h-[92vh] max-w-4xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Interactive Header */}
        <div className="flex items-center justify-between gap-2 p-3 sm:p-4 border-b border-brand-border bg-gradient-to-b from-white to-[#F8F7F4] flex-shrink-0">
          
          {/* Certificate Title & Status */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center flex-shrink-0 skeuo-icon-well ${
              isPdf ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-[#F5ECE6] text-brand-accent border border-[#D4CDC5]'
            }`}>
              {isPdf ? <FileText className="w-4 h-4 sm:w-5 sm:h-5" /> : <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <h3 className="text-xs sm:text-base font-bold text-brand-text truncate">
                  {certificate.title}
                </h3>
                {isPdf && (
                  <span className="px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wide bg-red-100 text-red-700 border border-red-200 flex-shrink-0 skeuo-badge">
                    PDF
                  </span>
                )}
              </div>
              <p className="text-[10px] sm:text-xs text-brand-muted truncate">
                {certificate.issuing_organization} • Verified Accreditation
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {/* Direct Open in New Tab */}
            <a
              href={certificate.image_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg skeuo-btn-light active:scale-[0.98]"
              title="Open full document in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5 text-brand-accent" />
              <span className="hidden sm:inline">Open in Tab</span>
            </a>

            {/* Direct Download */}
            <a
              href={certificate.image_url}
              download={`${certificate.title || 'certificate'}.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xs:inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg skeuo-btn-light active:scale-[0.98]"
              title="Download official file"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>

            {/* Print Button */}
            <button
              type="button"
              onClick={handlePrint}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg skeuo-btn-light active:scale-[0.98]"
              title="Print document"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            {/* Fullscreen Toggle for PDF */}
            {isPdf && (
              <button
                type="button"
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg skeuo-btn-light active:scale-[0.98]"
                title={isFullscreen ? 'Exit fullscreen' : 'Expand full window'}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{isFullscreen ? 'Normal' : 'Maximize'}</span>
              </button>
            )}

            {/* Prominent Always-Visible Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl text-slate-600 hover:text-brand-text skeuo-btn-light active:scale-95 ml-0.5 sm:ml-1 flex-shrink-0"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-brand-text" />
            </button>
          </div>
        </div>

        {/* Certificate Display Area */}
        <div className="flex-1 bg-slate-900/5 relative overflow-hidden flex flex-col">
          {isPdf ? (
            /* Interactive PDF Container with Complete Options */
            <div className="w-full h-full flex flex-col p-2 sm:p-3 bg-[#E9E5DE]">
              <object
                data={pdfViewerUrl}
                type="application/pdf"
                className="w-full flex-1 rounded-xl shadow-inner border border-brand-border bg-white"
              >
                {/* Fallback iframe if object tag fails */}
                <iframe
                  src={pdfViewerUrl}
                  title={certificate.title}
                  className="w-full h-full rounded-xl border-0"
                >
                  {/* Final fallback if iframe is unsupported */}
                  <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white rounded-xl">
                    <FileCheck className="w-16 h-16 text-brand-accent mb-4" />
                    <h4 className="text-base font-bold text-brand-text">
                      PDF Certificate Viewer
                    </h4>
                    <p className="text-xs text-brand-muted max-w-md mt-1 mb-6">
                      Your browser does not support inline PDF rendering. You can view or download the complete accredited PDF document directly.
                    </p>
                    <a
                      href={certificate.image_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-accent text-white text-xs font-bold hover:bg-brand-accentHover shadow transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Complete PDF in Browser</span>
                    </a>
                  </div>
                </iframe>
              </object>
            </div>
          ) : (
            /* Standard Image Preview */
            <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center min-h-[300px]">
              <img
                src={certificate.image_url || "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80"}
                alt={certificate.title}
                className="max-h-[62vh] max-w-full object-contain rounded-lg shadow-card border border-brand-border bg-white"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80";
                }}
              />
            </div>
          )}
        </div>

        {/* Certificate Metadata Footer */}
        <div className="p-3.5 sm:p-5 border-t border-brand-border bg-white grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs flex-shrink-0">
          <div>
            <span className="font-semibold text-brand-muted block uppercase tracking-wider text-[10px]">
              Issuing Organization
            </span>
            <span className="text-xs sm:text-sm font-bold text-brand-text mt-0.5 block truncate">
              {certificate.issuing_organization}
            </span>
          </div>

          <div>
            <span className="font-semibold text-brand-muted block uppercase tracking-wider text-[10px]">
              Registration / Cert No.
            </span>
            <span className="text-xs sm:text-sm font-mono font-bold text-brand-accent mt-0.5 block truncate">
              {certificate.certificate_number || 'Official Record'}
            </span>
          </div>

          <div>
            <span className="font-semibold text-brand-muted block uppercase tracking-wider text-[10px]">
              Issue Date
            </span>
            <span className="text-xs sm:text-sm font-semibold text-brand-text mt-0.5 block">
              {certificate.issue_date ? formatDate(certificate.issue_date) : 'Verified On File'}
            </span>
          </div>

          <div>
            <span className="font-semibold text-brand-muted block uppercase tracking-wider text-[10px]">
              Validity Status
            </span>
            <span className="text-xs sm:text-sm font-semibold text-[#8C4726] mt-0.5 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-accent flex-shrink-0" />
              <span className="truncate">
                {certificate.expiry_date 
                  ? `Valid till ${formatDate(certificate.expiry_date)}` 
                  : 'Permanent Registration'}
              </span>
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
