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
      accentColor: 'from-[#B96840] to-[#8C4726]',
      badgeBg: 'bg-[#F5ECE6] text-[#8C4726] border-[#D4CDC5]',
      folderBg: 'bg-gradient-to-br from-[#F8F7F4] via-white to-[#E9E5DE]',
      sealColor: 'border-[#B96840] text-[#B96840] bg-[#B96840]/10',
      tag: 'MSME Verified',
    };
  }

  if (t.includes('ISO') || o.includes('ISO')) {
    return {
      acronym: 'ISO',
      subtitle: 'ISO 9001:2015 Quality System',
      accentColor: 'from-[#292725] to-[#B96840]',
      badgeBg: 'bg-[#F5ECE6] text-[#B96840] border-[#D4CDC5]',
      folderBg: 'bg-gradient-to-br from-[#F8F7F4] via-white to-[#E9E5DE]',
      sealColor: 'border-[#292725] text-[#292725] bg-[#292725]/10',
      tag: 'ISO Accredited',
    };
  }

  if (t.includes('GST') || o.includes('GST')) {
    return {
      acronym: 'GST',
      subtitle: 'Goods & Services Tax Registration',
      accentColor: 'from-[#3D3935] to-[#292725]',
      badgeBg: 'bg-[#E9E5DE] text-[#292725] border-[#A69B8D]',
      folderBg: 'bg-gradient-to-br from-[#F8F7F4] via-white to-[#E9E5DE]',
      sealColor: 'border-[#A69B8D] text-[#292725] bg-[#A69B8D]/10',
      tag: 'GST Registered',
    };
  }

  if (t.includes('GREEN') || t.includes('GEM') || o.includes('GEM')) {
    return {
      acronym: 'GeM',
      subtitle: 'Government e-Marketplace Primary Seller',
      accentColor: 'from-[#B96840] to-[#292725]',
      badgeBg: 'bg-[#F5ECE6] text-[#B96840] border-[#D4CDC5]',
      folderBg: 'bg-gradient-to-br from-[#F8F7F4] via-white to-[#E9E5DE]',
      sealColor: 'border-[#B96840] text-[#B96840] bg-[#B96840]/10',
      tag: 'GeM Registered',
    };
  }

  if (t.includes('UDYAM') || t.includes('UDYAMI')) {
    return {
      acronym: 'UDYAM',
      subtitle: 'Udyami Bharat Enterprise Certificate',
      accentColor: 'from-[#8C4726] to-[#B96840]',
      badgeBg: 'bg-[#F5ECE6] text-[#8C4726] border-[#D4CDC5]',
      folderBg: 'bg-gradient-to-br from-[#F8F7F4] via-white to-[#E9E5DE]',
      sealColor: 'border-[#B96840] text-[#8C4726] bg-[#B96840]/10',
      tag: 'Udyam Certified',
    };
  }

  if (t.includes('EXPERIENCE') || t.includes('SPV')) {
    return {
      acronym: 'EXP',
      subtitle: 'Institutional Supply & Experience Certificate',
      accentColor: 'from-[#3D3935] to-[#292725]',
      badgeBg: 'bg-[#E9E5DE] text-[#292725] border-[#A69B8D]',
      folderBg: 'bg-gradient-to-br from-[#F8F7F4] via-white to-[#E9E5DE]',
      sealColor: 'border-[#A69B8D] text-[#292725] bg-[#A69B8D]/10',
      tag: 'Experience Record',
    };
  }

  return {
    acronym: 'CERT',
    subtitle: org || 'Accredited Compliance Document',
    accentColor: 'from-[#292725] to-[#B96840]',
    badgeBg: 'bg-[#F5ECE6] text-[#B96840] border-[#D4CDC5]',
    folderBg: 'bg-gradient-to-br from-[#F8F7F4] via-white to-[#E9E5DE]',
    sealColor: 'border-[#B96840] text-[#B96840] bg-[#B96840]/10',
    tag: 'Official Certificate',
  };
};

export default function CertificateFolderCard({ certificate, onQuickPreview }) {
  const theme = getCertificateTheme(certificate.title, certificate.issuing_organization);
  const isPdf = isPdfUrl(certificate.image_url);

  return (
    <div className="group relative bg-white rounded-3xl border border-brand-border skeuo-card-interactive flex flex-col overflow-hidden">
      
      {/* Clickable Header / Folder Visual linking directly to new tab */}
      <a
        href={certificate.image_url}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative h-56 sm:h-64 p-3.5 sm:p-5 overflow-hidden border-b border-brand-border/80 cursor-pointer focus:outline-none"
        title={`Open ${certificate.title} in new tab`}
      >
        {/* Certificate Folder Cover Art with physical folder depth */}
        <div className={`w-full h-full rounded-2xl border border-brand-border shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_6px_rgba(41,39,37,0.06)] p-3 sm:p-4 flex flex-col justify-between relative overflow-hidden transition-all duration-500 group-hover:scale-[1.02] group-hover:border-brand-accent/40 ${theme.folderBg}`}>
          
          {/* Top Folder Tab & Badges */}
          <div className="flex items-center justify-between relative z-10">
            <span className={`px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-black tracking-wider uppercase border skeuo-badge flex items-center gap-1.5 ${theme.badgeBg}`}>
              <FileText className="w-3.5 h-3.5 text-current flex-shrink-0" />
              <span>{theme.tag}</span>
            </span>

            <span className="text-[10px] font-mono text-slate-500 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-brand-border skeuo-badge flex items-center gap-1">
              <ExternalLink className="w-2.5 h-2.5 text-brand-accent" />
              <span>PDF Doc</span>
            </span>
          </div>

          {/* Centerpiece: Prominent Bold Lettering (MSME, ISO, GST, etc.) */}
          <div className="text-center relative z-10 py-1 my-auto">
            {/* Giant Acronym stamped on folder */}
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter bg-gradient-to-r ${theme.accentColor} bg-clip-text text-transparent drop-shadow-xs font-heading`}>
              {theme.acronym}
            </h2>
            <p className="text-[11px] font-bold text-brand-text tracking-tight mt-1 line-clamp-1">
              {certificate.title}
            </p>
            <p className="text-[10px] text-brand-muted truncate max-w-[220px] mx-auto mt-0.5 font-medium">
              {theme.subtitle}
            </p>
          </div>

          {/* Folder Seal & Stamped Registration Footer */}
          <div className="pt-2 border-t border-brand-border/70 flex items-center justify-between text-[10px] font-mono relative z-10 text-slate-600">
            <span className="truncate max-w-[150px]">
              {certificate.certificate_number ? `No: ${certificate.certificate_number}` : 'Accredited Record'}
            </span>
            <span className="text-brand-accent font-sans font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              <span>Open Tab</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </div>

          {/* Subtle Institutional Watermark Seal in background */}
          <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full border-4 border-dashed border-[#A69B8D]/30 pointer-events-none flex items-center justify-center opacity-40">
            <Award className="w-16 h-16 text-[#A69B8D]" />
          </div>
        </div>

        {/* Hover Highlight Banner */}
        <div className="absolute inset-0 bg-[#292725]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 backdrop-blur-[2px]">
          <span className="px-5 py-2.5 rounded-2xl bg-white text-brand-text text-xs font-extrabold shadow-xl flex items-center gap-2 border border-brand-accent/30 group-hover:scale-105 transition-transform">
            <ExternalLink className="w-4 h-4 text-brand-accent" />
            <span>Open {theme.acronym} PDF in New Tab</span>
          </span>
        </div>
      </a>

      {/* Card Body Details */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-accent">
              {certificate.issuing_organization}
            </span>
            <span className="text-[10px] font-semibold text-[#8C4726] bg-[#F5ECE6] border border-[#D4CDC5] px-2 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#B96840]" />
              <span>Verified</span>
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-brand-text group-hover:text-brand-accent transition-colors line-clamp-2">
            {certificate.title}
          </h3>
        </div>

        {/* Metadata Details */}
        <div className="pt-3 border-t border-brand-border/60 space-y-2 text-xs text-slate-600">
          {certificate.certificate_number && (
            <div className="flex items-center justify-between">
              <span className="text-brand-muted">Registration No:</span>
              <span className="font-mono font-bold text-brand-text">{certificate.certificate_number}</span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="text-brand-muted">Issue Date:</span>
            <span className="font-medium text-brand-text">
              {certificate.issue_date ? formatDate(certificate.issue_date) : 'Verified On File'}
            </span>
          </div>
          {certificate.expiry_date && (
            <div className="flex items-center justify-between">
              <span className="text-brand-muted">Validity:</span>
              <span className="font-medium text-brand-text">Till {formatDate(certificate.expiry_date)}</span>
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
            className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl skeuo-btn-accent text-white text-xs font-bold active:scale-[0.98]"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open in New Tab</span>
          </a>

          {/* Optional Inline Preview Button */}
          {onQuickPreview && (
            <button
              type="button"
              onClick={() => onQuickPreview(certificate)}
              className="px-3.5 py-2 rounded-xl skeuo-btn-light text-xs font-semibold active:scale-[0.98]"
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
