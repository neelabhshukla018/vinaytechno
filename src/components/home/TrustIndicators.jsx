import React from 'react';
import { ShieldCheck, Award, Zap, Truck, Headphones, BadgeCheck, CheckCircle } from 'lucide-react';

export default function TrustIndicators() {
  const indicators = [
    {
      icon: Award,
      title: "ISO 9001:2015 Compliant",
      subtitle: "Strict quality management protocols from design to testing."
    },
    {
      icon: ShieldCheck,
      title: "GeM Registered Seller",
      subtitle: "Verified vendor on Government e-Marketplace for tender fulfillment."
    },
    {
      icon: BadgeCheck,
      title: "MSME / Udyam Certified",
      subtitle: "Government recognized enterprise fostering indigenous manufacturing."
    },
    {
      icon: Zap,
      title: "NCVT / DGT Conformance",
      subtitle: "Laboratory equipment built exactly to standard vocational syllabus specs."
    },
    {
      icon: Headphones,
      title: "Technical Support & Training",
      subtitle: "Direct engineer guidance, product manuals, and lab setup support."
    },
    {
      icon: Truck,
      title: "Secure Pan-India Logistics",
      subtitle: "Safe, transit-insured wooden crate packaging and prompt dispatch."
    }
  ];

  return (
    <section className="py-12 sm:py-16 bg-brand-bg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h3 className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-1">
            Trust &amp; Compliance Standards
          </h3>
          <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-brand-text">
            Engineered for Precision, Audited for Compliance
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {indicators.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl border border-brand-border bg-white shadow-skeuo-card hover:shadow-skeuo-card-hover hover:-translate-y-1 hover:border-brand-accent/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F5ECE6] text-brand-accent flex items-center justify-center flex-shrink-0 group-hover:bg-brand-accent group-hover:text-white transition-colors duration-300 skeuo-icon-well">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-brand-text group-hover:text-brand-accent transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
