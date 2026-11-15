import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { useData } from '../../context/DataContext';
import LightboxModal from '../certifications/LightboxModal';
import CertificateFolderCard from '../certifications/CertificateFolderCard';

export default function CertificationsPreview() {
  const { certifications } = useData();
  const [selectedCert, setSelectedCert] = useState(null);

  // Filter published certs
  const published = certifications.filter(c => c.is_published !== false);

  return (
    <section className="py-12 sm:py-20 bg-brand-bg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-accent mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Institutional Credentials</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-text tracking-tight">
              Certifications &amp; Accreditations
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-muted max-w-xl">
              Backed by verified government registrations, quality systems certification, and official GeM seller compliance.
            </p>
          </div>

          <Link
            to="/certifications"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl skeuo-btn-light text-sm font-semibold active:scale-[0.98] self-start md:self-auto"
          >
            <span>View All Certifications</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {published.slice(0, 3).map((cert) => (
            <CertificateFolderCard
              key={cert.id}
              certificate={cert}
              onQuickPreview={(c) => setSelectedCert(c)}
            />
          ))}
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
