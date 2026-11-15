import React, { useState } from 'react';
import { ShieldCheck, Award, ZoomIn, Calendar, Building, CheckCircle2, FileCheck } from 'lucide-react';
import { useData } from '../context/DataContext';
import LightboxModal from '../components/certifications/LightboxModal';
import { formatDate } from '../lib/utils';

export default function CertificationsPage() {
  const { certifications, loading } = useData();
  const [selectedCert, setSelectedCert] = useState(null);

  const published = certifications.filter(c => c.is_published !== false);

  return (
    <div className="bg-brand-bg min-h-screen pb-24">
      {/* Banner */}
      <section className="bg-brand-navy text-white py-16 border-b border-brand-border relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-brand-blueLight text-xs font-semibold mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Institutional Compliance Wall</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading">
              Accreditations &amp; Verified Certifications
            </h1>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              SS Technology adheres to national manufacturing standards, quality management protocols, and official government procurement registrations.
            </p>
          </div>
        </div>
      </section>

      {/* Wall of Certifications */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        
        {/* Compliance Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-subtle flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-brand-navy">ISO 9001:2015 Quality System</h4>
              <p className="text-xs text-brand-muted mt-0.5">Dual-stage quality verification on laboratory apparatus.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-subtle flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-brand-navy">GeM Registered Primary Seller</h4>
              <p className="text-xs text-brand-muted mt-0.5">Government e-Marketplace verified vendor status.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-subtle flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-brand-navy">MSME / Udyam Compliant</h4>
              <p className="text-xs text-brand-muted mt-0.5">Official registration with the Ministry of MSME, Govt. of India.</p>
            </div>
          </div>
        </div>

        {/* Certificates Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(n => (
              <div key={n} className="bg-white rounded-2xl h-80 border border-brand-border animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {published.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className="group cursor-pointer bg-white rounded-2xl border border-brand-border overflow-hidden shadow-subtle hover:shadow-card-hover hover:border-brand-blue/40 transition-all duration-300 flex flex-col"
              >
                {/* Certificate Visual Container */}
                <div className="relative h-64 bg-slate-50 p-6 flex items-center justify-center border-b border-brand-border overflow-hidden">
                  <img
                    src={cert.image_url}
                    alt={cert.title}
                    className="max-h-full max-w-full object-contain rounded shadow-sm group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-brand-navy/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                    <span className="bg-brand-navy/90 backdrop-blur-sm px-4 py-2 rounded-xl flex items-center gap-2 shadow">
                      <ZoomIn className="w-4 h-4" /> Click to Enlarge
                    </span>
                  </div>
                </div>

                {/* Metadata */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue block mb-1">
                      {cert.issuing_organization}
                    </span>
                    <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-blue transition-colors">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-brand-border/60 space-y-1.5 text-xs text-slate-600">
                    {cert.certificate_number && (
                      <div className="flex items-center justify-between">
                        <span className="text-brand-muted">Certificate No:</span>
                        <span className="font-mono font-semibold text-brand-navy">{cert.certificate_number}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-brand-muted">Issue Date:</span>
                      <span className="font-medium text-brand-navy">
                        {cert.issue_date ? formatDate(cert.issue_date) : 'Verified'}
                      </span>
                    </div>
                    {cert.expiry_date && (
                      <div className="flex items-center justify-between">
                        <span className="text-brand-muted">Valid Till:</span>
                        <span className="font-medium text-brand-navy">{formatDate(cert.expiry_date)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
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
