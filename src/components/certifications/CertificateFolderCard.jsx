import React from 'react';
import { 
  FileText, 
  ExternalLink, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Building2,
  Calendar,
  Sparkles
} from 'lucide-react';
import { formatDate } from '../../lib/utils';
import { isPdfUrl } from './LightboxModal';

// Helper to extract prominent acronym and theme for folder cover
export const getCertificateTheme = (title = '', org = '') => {
  const t = (title || '').toUpperCase();
  const o = (org || '').toUpperCase();

  if (t.includes('MSME') || o.includes('MSME')) {
    return {
      acronym: 'MSME',
      subtitle: 'Ministry of MSME • Govt. of India',
      accentColor: 'from-amber-500 to-orange-600',
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-300',
      folderBg: 'bg-gradient-to-br from-amber-50/80 via-white to-amber-50/40',
      sealColor: 'border-amber-400 text-amber-700 bg-amber-500/10',
      tag: 'MSME Verified',
    };
  }

  if (t.includes('ISO') || o.includes('ISO')) {
    return {
      acronym: 'ISO',
      subtitle: 'ISO 9001:2015 Quality System',
      accentColor: 'from-blue-600 to-indigo-700',
      badgeBg: 'bg-blue-50 text-blue-800 border-blue-300',
      folderBg: 'bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/40',
      sealColor: 'border-blue-400 text-blue-700 bg-blue-500/10',
      tag: 'ISO Accredited',
    };
  }

  if (t.includes('GST') || o.includes('GST')) {
    return {
      acronym: 'GST',
      subtitle: 'Goods & Services Tax Registration',
      accentColor: 'from-emerald-600 to-teal-700',
      badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      folderBg: 'bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/40',
      sealColor: 'border-emerald-400 text-emerald-700 bg-emerald-500/10',
      tag: 'GST Registered',
    };
  }

  if (t.includes('GREEN') || t.includes('GEM') || o.includes('GEM')) {
    return {
      acronym: 'GeM',
      subtitle: 'Government e-Marketplace Primary Seller',
      accentColor: 'from-green-600 to-emerald-800',
      badgeBg: 'bg-green-50 text-green-800 border-green-300',
      folderBg: 'bg-gradient-to-br from-green-50/80 via-white to-emerald-50/40',
      sealColor: 'border-green-400 text-green-700 bg-green-500/10',
      tag: 'GeM Registered',
    };
  }

  if (t.includes('UDYAM') || t.includes('UDYAMI')) {
    return {
      acronym: 'UDYAM',
      subtitle: 'Udyami Bharat Enterprise Certificate',
      accentColor: 'from-purple-600 to-indigo-800',
      badgeBg: 'bg-purple-50 text-purple-800 border-purple-300',
      folderBg: 'bg-gradient-to-br from-purple-50/80 via-white to-indigo-50/40',
      sealColor: 'border-purple-400 text-purple-700 bg-purple-500/10',
      tag: 'Udyam Certified',
    };
  }

  if (t.includes('EXPERIENCE') || t.includes('SPV')) {
    return {
      acronym: 'EXP',
      subtitle: 'Institutional Supply & Experience Certificate',
      accentColor: 'from-slate-700 to-slate-900',
      badgeBg: 'bg-slate-100 text-slate-800 border-slate-300',
      folderBg: 'bg-gradient-to-br from-slate-50 via-white to-slate-100/50',
      sealColor: 'border-slate-400 text-slate-700 bg-slate-500/10',
      tag: 'Experience Record',
    };
  }

  return {
    acronym: 'CERT',
    subtitle: org || 'Accredited Compliance Document',
    accentColor: 'from-brand-navy to-brand-blue',
    badgeBg: 'bg-blue-50 text-brand-blue border-brand-border',
    folderBg: 'bg-gradient-to-br from-slate-50 via-white to-blue-50/30',
    sealColor: 'border-brand-blue text-brand-blue bg-blue-500/10',
    tag: 'Official Certificate',
  };
};

export default function CertificateFolderCard({ certificate, onQuickPreview }) {
  const theme = getCertificateTheme(certificate.title, certificate.issuing_organization);
  const isPdf = isPdfUrl(certificate.image_url);

  return (
    <div className="group relative bg-white rounded-3xl border border-brand-border shadow-subtle hover:shadow-card-hover hover:border-brand-blue/50 transition-all duration-300 flex flex-col overflow-hidden">
      
      {/* Clickable Header / Folder Visual linking directly to new tab */}
      <a
        href={certificate.image_url}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative h-64 p-5 overflow-hidden border-b border-brand-border/80 cursor-pointer focus:outline-none"
        title={`Open ${certificate.title} in new tab`}
      >
        {/* Certificate Folder Cover Art */}
        <div className={`w-full h-full rounded-2xl border-2 border-slate-200/90 shadow-xs p-4 flex flex-col justify-between relative overflow-hidden transition-all duration-500 group-hover:scale-[1.02] group-hover:border-brand-blue/40 ${theme.folderBg}`}>
          
          {/* Top Folder Tab & Badges */}
          <div className="flex items-center justify-between relative z-10">
            <span className={`px-2.5 py-1 rounded-lg text-[11px] font-black tracking-wider uppercase border shadow-2xs flex items-center gap-1.5 ${theme.badgeBg}`}>
              <FileText className="w-3.5 h-3.5 text-current flex-shrink-0" />
              <span>{theme.tag}</span>
            </span>

            <span className="text-[10px] font-mono text-slate-500 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-full border border-slate-200 flex items-center gap-1">
              <ExternalLink className="w-2.5 h-2.5 text-brand-blue" />
              <span>PDF Doc</span>
            </span>
          </div>

          {/* Centerpiece: Prominent Bold Lettering (MSME, ISO, GST, etc.) */}
          <div className="text-center relative z-10 py-1 my-auto">
            {/* Giant Acronym stamped on folder */}
            <h2 className={`text-4xl sm:text-5xl font-black tracking-tighter bg-gradient-to-r ${theme.accentColor} bg-clip-text text-transparent drop-shadow-xs font-heading`}>
              {theme.acronym}
            </h2>
            <p className="text-[11px] font-bold text-brand-navy tracking-tight mt-1 line-clamp-1">
              {certificate.title}
            </p>
            <p className="text-[10px] text-brand-muted truncate max-w-[220px] mx-auto mt-0.5 font-medium">
              {theme.subtitle}
            </p>
          </div>

          {/* Folder Seal & Stamped Registration Footer */}
          <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-[10px] font-mono relative z-10 text-slate-600">
            <span className="truncate max-w-[150px]">
              {certificate.certificate_number ? `No: ${certificate.certificate_number}` : 'Accredited Record'}
            </span>
            <span className="text-brand-blue font-sans font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              <span>Open Tab</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </div>

          {/* Subtle Institutional Watermark Seal in background */}
          <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full border-4 border-dashed border-slate-200/60 pointer-events-none flex items-center justify-center opacity-40">
            <Award className="w-16 h-16 text-slate-300" />
          </div>
        </div>

        {/* Hover Highlight Banner */}
        <div className="absolute inset-0 bg-brand-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 backdrop-blur-[2px]">
          <span className="px-5 py-2.5 rounded-2xl bg-white text-brand-navy text-xs font-extrabold shadow-xl flex items-center gap-2 border border-brand-blue/30 group-hover:scale-105 transition-transform">
            <ExternalLink className="w-4 h-4 text-brand-blue" />
            <span>Open {theme.acronym} PDF in New Tab</span>
          </span>
        </div>
      </a>

      {/* Card Body Details */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
              {certificate.issuing_organization}
            </span>
            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Verified</span>
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-brand-navy group-hover:text-brand-blue transition-colors line-clamp-2">
            {certificate.title}
          </h3>
        </div>

        {/* Metadata Details */}
        <div className="pt-3 border-t border-brand-border/60 space-y-2 text-xs text-slate-600">
          {certificate.certificate_number && (
            <div className="flex items-center justify-between">
              <span className="text-brand-muted">Registration No:</span>
              <span className="font-mono font-bold text-brand-navy">{certificate.certificate_number}</span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="text-brand-muted">Issue Date:</span>
            <span className="font-medium text-brand-navy">
              {certificate.issue_date ? formatDate(certificate.issue_date) : 'Verified On File'}
            </span>
          </div>
          {certificate.expiry_date && (
            <div className="flex items-center justify-between">
              <span className="text-brand-muted">Validity:</span>
              <span className="font-medium text-brand-navy">Till {formatDate(certificate.expiry_date)}</span>
            </div>
          )}
        </div>

        {/* Direct Action Buttons */}
        <div className="pt-3 border-t border-brand-border/60 flex items-center justify-between gap-2">
          {/* Main Direct Open in New Tab Link */}
          <a
            href={certificate.image_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-brand-navy text-white text-xs font-bold hover:bg-brand-blue shadow-subtle transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open in New Tab</span>
          </a>

          {/* Optional Inline Preview Button */}
          {onQuickPreview && (
            <button
              type="button"
              onClick={() => onQuickPreview(certificate)}
              className="px-3 py-2 rounded-xl border border-brand-border text-slate-700 hover:text-brand-blue hover:bg-slate-50 text-xs font-semibold transition-colors"
              title="Quick inspect container"
            >
              Preview
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
