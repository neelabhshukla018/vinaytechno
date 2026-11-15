import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Award, Building2, Wrench, Shield, ArrowRight } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function CompanyIntro() {
  const { companyProfile } = useData();

  return (
    <section className="py-12 sm:py-20 bg-brand-bgSecondary border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left Column: Visual collage */}
          <div className="lg:col-span-5 relative mb-4 lg:mb-0">
            <div className="relative rounded-2xl overflow-hidden shadow-skeuo-card border border-brand-border bg-white p-2.5 sm:p-3">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
                alt="SS Technology Laboratory Testing"
                className="w-full h-64 xs:h-80 sm:h-96 object-cover rounded-xl shadow-[inset_0_2px_4px_rgba(41,39,37,0.15)]"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div className="absolute top-5 left-5 sm:top-7 sm:left-7 bg-white/95 backdrop-blur-sm rounded-xl py-2 px-3.5 sm:py-2.5 sm:px-4 skeuo-badge flex items-center gap-2">
                <Building2 className="w-4 h-4 text-brand-accent" />
                <span className="text-xs font-bold text-brand-text">Pan-India Supply</span>
              </div>
            </div>

            {/* Floating stats card with soft dark skeuomorphism */}
            <div className="absolute -bottom-4 right-2 sm:-bottom-6 sm:right-6 bg-[#292725] text-white p-3.5 sm:p-5 rounded-2xl border border-[#3D3935] max-w-[220px] sm:max-w-xs shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_28px_-4px_rgba(41,39,37,0.4)]">
              <div className="text-2xl sm:text-3xl font-extrabold text-brand-accent font-heading">
                100+
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 sm:mt-1 leading-snug">
                Technical Institutions, ITIs &amp; Engineering Labs Equipped
              </p>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 text-brand-accent text-xs font-bold uppercase tracking-wider">
              <span>About SS Technology</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-text tracking-tight leading-tight">
              Pioneering Dependable Technical Education &amp; Industrial Equipment
            </h2>

            <p className="text-brand-muted leading-relaxed text-base sm:text-lg">
              {companyProfile?.description ||
                "SS Technology is an established procurement and equipment manufacturing specialist based in Sultanpur, Uttar Pradesh. We design, calibrate, and distribute high-grade laboratory testing equipment, electrician training setups, and fitter workshop machinery for government departments, state skill development missions, ITIs, and engineering polytechnics."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-brand-border skeuo-card shadow-subtle hover:-translate-y-0.5 transition-transform">
                <div className="w-8 h-8 rounded-lg bg-[#F5ECE6] text-brand-accent flex items-center justify-center flex-shrink-0 mt-0.5 skeuo-icon-well">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-text">DGT / NCVT Syllabus Norms</h4>
                  <p className="text-xs text-brand-muted mt-0.5">Strict alignment with mandatory ITI trade lab standards.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-brand-border skeuo-card shadow-subtle hover:-translate-y-0.5 transition-transform">
                <div className="w-8 h-8 rounded-lg bg-[#F5ECE6] text-brand-accent flex items-center justify-center flex-shrink-0 mt-0.5 skeuo-icon-well">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-text">Precision Calibration</h4>
                  <p className="text-xs text-brand-muted mt-0.5">Every test bench and instrument is thoroughly inspected.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-brand-border skeuo-card shadow-subtle hover:-translate-y-0.5 transition-transform">
                <div className="w-8 h-8 rounded-lg bg-[#F5ECE6] text-brand-accent flex items-center justify-center flex-shrink-0 mt-0.5 skeuo-icon-well">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-text">GeM Registered Vendor</h4>
                  <p className="text-xs text-brand-muted mt-0.5">Seamless public procurement via Government e-Marketplace.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-brand-border skeuo-card shadow-subtle hover:-translate-y-0.5 transition-transform">
                <div className="w-8 h-8 rounded-lg bg-[#F5ECE6] text-brand-accent flex items-center justify-center flex-shrink-0 mt-0.5 skeuo-icon-well">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-text">Turnkey Installation &amp; Training</h4>
                  <p className="text-xs text-brand-muted mt-0.5">On-site setup, demonstration, and comprehensive manuals.</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-text hover:text-brand-accent transition-colors group"
              >
                <span>Read more about our corporate profile &amp; quality standards</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
