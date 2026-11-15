import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall, ShieldCheck, Mail } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function FinalCta() {
  const { companyProfile } = useData();

  return (
    <section className="relative py-14 sm:py-20 bg-[#242220] text-white overflow-hidden">
      {/* Background technical accents */}
      <div className="absolute inset-0 bg-tech-dots opacity-20 pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight font-heading">
          Looking for Reliable Laboratory and Engineering Equipment?
        </h2>

        <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
          Partner with SS Technology for custom tender quotations, NCVT-standard vocational trade setups, or specialized electrical testing rigs.
        </p>

        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto w-full">
          <Link
            to="/contact?type=quote"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-2.5 sm:py-4 rounded-xl skeuo-btn-accent text-xs sm:text-base font-semibold active:scale-[0.98] text-center"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>

          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-2.5 sm:py-4 rounded-xl bg-white/10 border border-white/20 text-white text-xs sm:text-base font-semibold hover:bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_2px_4px_rgba(0,0,0,0.2)] active:translate-y-[1px] transition-all active:scale-[0.98] text-center"
          >
            <span>Contact Us</span>
          </Link>
        </div>

        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[#383431] flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-8 text-xs text-slate-400 text-center">
          <div className="flex items-center justify-center gap-2 text-center">
            <PhoneCall className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-accent flex-shrink-0" />
            <span>Call us directly: {companyProfile?.phone || '+91-8707486915'}</span>
          </div>
          <span className="hidden sm:inline text-slate-600">•</span>
          <div className="flex items-center justify-center gap-2 text-center">
            <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-accent flex-shrink-0" />
            <span>Tender Inquiries: {companyProfile?.email || 'sst3052020@gmail.com'}</span>
          </div>
        </div>

      </div>
    </section>
  );
}
