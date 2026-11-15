import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, ArrowRight, ZoomIn, FileText, FileCheck } from 'lucide-react';
import { useData } from '../../context/DataContext';
import LightboxModal, { isPdfUrl } from '../certifications/LightboxModal';

export default function CertificationsPreview() {
  const { certifications } = useData();
  const [selectedCert, setSelectedCert] = useState(null);

  // Filter published certs
  const published = certifications.filter(c => c.is_published !== false);

  return (
    <section className="py-20 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-blue mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Institutional Credentials</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
              Certifications &amp; Accreditations
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-muted max-w-xl">
              Backed by verified government registrations, quality systems certification, and official GeM seller compliance.
            </p>
          </div>

          <Link
            to="/certifications"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-bg border border-brand-border text-brand-navy text-sm font-semibold hover:border-brand-blue hover:text-brand-blue transition-all"
          >
            <span>View All Certifications</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {published.slice(0, 3).map((cert) => {
            const isPdf = isPdfUrl(cert.image_url);
            return (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className="group cursor-pointer bg-white rounded-2xl border border-brand-border overflow-hidden shadow-subtle hover:shadow-card-hover hover:border-brand-blue/40 transition-all duration-300 flex flex-col"
              >
                {/* Visual Frame */}
                <div className="relative h-60 bg-slate-50 p-4 flex items-center justify-center overflow-hidden border-b border-brand-border/60">
                  {isPdf ? (
                    <div className="w-full h-full bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between group-hover:border-red-200 transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wide bg-red-50 text-red-600 border border-red-200 flex items-center gap-1">
                          <FileText className="w-3 h-3 text-red-600" />
                          <span>PDF Document</span>
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">Verified</span>
                      </div>
                      <div className="text-center py-1">
                        <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 border border-red-100 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform">
                          <FileCheck className="w-5 h-5" />
                        </div>
                        <p className="text-xs font-bold text-brand-navy line-clamp-1 mt-1.5">
                          {cert.title}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                        <span>{cert.certificate_number || 'Govt. Record'}</span>
                        <span className="text-brand-blue font-sans font-semibold">View PDF &rarr;</span>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={cert.image_url}
                      alt={cert.title}
                      className="max-h-full max-w-full object-contain rounded shadow-sm group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  )}
                  <div className="absolute inset-0 bg-brand-navy/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-semibold backdrop-blur-[1px]">
                    <span className="bg-brand-navy/95 backdrop-blur-sm px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow border border-white/20">
                      {isPdf ? (
                        <>
                          <FileText className="w-4 h-4 text-red-400" />
                          <span>View Full PDF</span>
                        </>
                      ) : (
                        <>
                          <ZoomIn className="w-4 h-4 text-brand-blueLight" />
                          <span>Click to Enlarge</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue block mb-1">
                      {cert.issuing_organization}
                    </span>
                    <h3 className="text-base font-bold text-brand-navy group-hover:text-brand-blue transition-colors line-clamp-1">
                      {cert.title}
                    </h3>
                    {cert.certificate_number && (
                      <p className="text-xs font-mono text-slate-500 mt-1">
                        Reg: {cert.certificate_number}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t border-brand-border/60 flex items-center justify-between text-xs text-brand-muted">
                    <span>Verified Document</span>
                    <span className="text-brand-blue font-semibold group-hover:underline">View Record &rarr;</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedCert && (
        <LightboxModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  );
}
