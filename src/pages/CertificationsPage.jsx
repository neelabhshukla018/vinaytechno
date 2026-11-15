import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Award, 
  ZoomIn, 
  Calendar, 
  Building, 
  CheckCircle2, 
  FileCheck, 
  FileText, 
  ExternalLink,
  Eye
} from 'lucide-react';
import { useData } from '../context/DataContext';
import LightboxModal from '../components/certifications/LightboxModal';
import CertificateFolderCard from '../components/certifications/CertificateFolderCard';
import { formatDate } from '../lib/utils';

export default function CertificationsPage() {
  const { certifications, loading } = useData();
  const [selectedCert, setSelectedCert] = useState(null);

  const published = certifications.filter(c => c.is_published !== false);

  return (
    <div className="bg-brand-bg min-h-screen pb-24">
      {/* Banner */}
      <section className="bg-[#242220] text-white py-12 sm:py-16 border-b border-[#383431] relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B96840]/15 border border-[#B96840]/30 text-brand-accent text-xs font-semibold mb-3 sm:mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Institutional Compliance Wall</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-white">
              Accreditations &amp; Verified Certifications
            </h1>
            <p className="mt-2.5 sm:mt-3 text-slate-300 text-xs sm:text-base leading-relaxed">
              SS Technology adheres to national manufacturing standards, quality management protocols, and official government procurement registrations.
            </p>
          </div>
        </div>
      </section>

      {/* Wall of Certifications */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        
        {/* Compliance Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="skeuo-card p-4 sm:p-6 rounded-2xl flex items-start gap-3.5 sm:gap-4">
            <div className="w-10 h-10 rounded-xl skeuo-icon-well bg-[#F5ECE6] flex items-center justify-center flex-shrink-0">
              <Award className="w-5 h-5 text-brand-accent" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-brand-text">ISO 9001:2015 Quality System</h4>
              <p className="text-xs text-brand-muted mt-0.5">Dual-stage quality verification on laboratory apparatus.</p>
            </div>
          </div>

          <div className="skeuo-card p-4 sm:p-6 rounded-2xl flex items-start gap-3.5 sm:gap-4">
            <div className="w-10 h-10 rounded-xl skeuo-icon-well bg-[#F5ECE6] flex items-center justify-center flex-shrink-0">
              <FileCheck className="w-5 h-5 text-brand-accent" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-brand-text">GeM Registered Primary Seller</h4>
              <p className="text-xs text-brand-muted mt-0.5">Government e-Marketplace verified vendor status.</p>
            </div>
          </div>

          <div className="skeuo-card p-4 sm:p-6 rounded-2xl flex items-start gap-3.5 sm:gap-4 sm:col-span-2 md:col-span-1">
            <div className="w-10 h-10 rounded-xl skeuo-icon-well bg-[#F5ECE6] flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-5 h-5 text-brand-accent" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-brand-text">MSME / Udyam Compliant</h4>
              <p className="text-xs text-brand-muted mt-0.5">Official registration with the Ministry of MSME, Govt. of India.</p>
            </div>
          </div>
        </div>

        {/* Certificates Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[1, 2, 3].map(n => (
              <div key={n} className="bg-white rounded-3xl h-96 border border-brand-border animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {published.map((cert) => (
              <CertificateFolderCard
                key={cert.id}
                certificate={cert}
                onQuickPreview={(c) => setSelectedCert(c)}
              />
            ))}
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      {selectedCert && (
        <LightboxModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </div>
  );
}
