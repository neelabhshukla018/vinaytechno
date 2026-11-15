import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ArrowRight,
  Lock,
  Headphones,
  FileText,
  MessageSquare,
  Clock,
  Sparkles
} from 'lucide-react';
import Logo from './Logo';
import TermsModal from './TermsModal';
import { useData } from '../../context/DataContext';

export default function Footer() {
  const { companyProfile, categories } = useData();
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  const phoneNum = companyProfile?.phone || '+91-8707486915';
  const emailAddr = companyProfile?.email || 'sst3052020@gmail.com';
  const addressText = companyProfile?.address || 'RajaRam Market Shop No -02 Basement PrayagRaj Road Payagipur Sultanpur - 228001, India';
  const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(addressText)}`;

  return (
    <footer className="bg-[#1E1D1B] text-slate-300 border-t border-[#383431]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">

          {/* Column 1: Brand Info & Accreditations (4 cols) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4 flex flex-col items-center sm:items-start text-center sm:text-left">
            <Logo isDark={true} size="md" className="sm:hidden" />
            <Logo isDark={true} size="lg" className="hidden sm:inline-flex" />
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mx-auto sm:mx-0">
              {companyProfile?.description ||
                "Precision engineering solutions, electrical laboratory trainers, and workshop equipment built for excellence in technical institutions, polytechnics, ITIs, and industrial facilities across India."}
            </p>
          </div>

          {/* Column 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-center sm:text-left">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm flex flex-col items-center sm:items-start">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">About Company</Link>
              </li>
              <li>
                <Link to="/products" className="text-slate-400 hover:text-white transition-colors">Equipment Catalogue</Link>
              </li>
              <li>
                <Link to="/certifications" className="text-slate-400 hover:text-white transition-colors">Accreditations</Link>
              </li>
              <li>
                <Link to="/contact?type=quote" className="text-slate-400 hover:text-white transition-colors">Request a Quote</Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Equipment Categories (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-center sm:text-left">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Equipment Categories
            </h4>
            <ul className="space-y-2.5 text-sm flex flex-col items-center sm:items-start">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.slug}`}
                    className="text-slate-400 hover:text-white transition-colors line-clamp-1 flex items-center justify-center sm:justify-start gap-1.5"
                  >
                    <span className="text-brand-accent">•</span>
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/products"
                  className="text-brand-accent hover:text-white font-semibold text-xs inline-flex items-center gap-1 transition-colors"
                >
                  <span>Explore All Products</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-center sm:text-left">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Corporate Office &amp; Support
            </h4>
            <div className="space-y-3 text-xs text-slate-400 flex flex-col items-center sm:items-start">
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start gap-1.5 sm:gap-2.5 group max-w-xs sm:max-w-none mx-auto sm:mx-0">
                <MapPin className="w-4 h-4 text-brand-accent flex-shrink-0 sm:mt-0.5 group-hover:text-white transition-colors" />
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-snug hover:text-white hover:underline transition-colors cursor-pointer text-center sm:text-left"
                  title="Click to view location on Google Maps"
                >
                  {addressText}
                </a>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-accent flex-shrink-0" />
                <a href={`tel:${phoneNum}`} className="hover:text-white transition-colors font-semibold text-slate-300">
                  {phoneNum}
                </a>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-accent flex-shrink-0" />
                <a href={`mailto:${emailAddr}`} className="hover:text-white transition-colors font-medium">
                  {emailAddr}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Developer Credits, Support, Privacy & Admin Portal */}
        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-[#383431] flex flex-col md:flex-row items-center justify-between gap-5 text-xs text-slate-400">

          {/* Left: Copyright & Developer Credit */}
          <div className="text-center md:text-left space-y-1">
            <p className="text-xs">
              &copy; {currentYear} <strong className="text-slate-300">SS Technology</strong>. All rights reserved.
            </p>
            <p className="text-[11px] sm:text-[12px] text-slate-400">
              Designed &amp; Developed by{' '}
              <a
                href="https://neel-xdev-ipu2.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-accent hover:text-white underline decoration-[#B96840]/50 hover:decoration-white transition-colors cursor-pointer"
              >
                Neelabh Shukla
              </a>
            </p>
          </div>

          {/* Right: Interactive Quick Badges */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 sm:gap-3.5 relative z-20 md:pr-16">

            {/* Privacy & Terms Modal Trigger */}
            <button
              type="button"
              onClick={() => setIsTermsOpen(true)}
              className="cursor-pointer inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-all py-1.5 px-2.5 rounded-lg hover:bg-white/10 focus:outline-none"
              title="View Institutional Privacy Policy and Terms of Supply"
            >
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              <span>Privacy &amp; Terms</span>
            </button>

            <span className="text-slate-600 hidden sm:inline">•</span>

            {/* Customer Support Link */}
            <Link
              to="/contact?type=support"
              className="cursor-pointer inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-all py-1.5 px-2.5 rounded-lg hover:bg-white/10"
              title="Technical Support & Calibration Desk"
            >
              <Headphones className="w-3.5 h-3.5 text-brand-accent" />
              <span>Customer Support</span>
            </Link>

            <span className="text-slate-600 hidden sm:inline">•</span>

            {/* Admin Portal Button */}
            <Link
              to="/admin"
              className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#292725] hover:bg-brand-accent text-slate-200 hover:text-white border border-[#3D3935] hover:border-brand-accent shadow-sm hover:shadow-lg hover:shadow-[#B96840]/25 transition-all duration-200 hover:scale-105 active:scale-95 group font-medium text-xs select-none"
              title="Access SS Technology Admin CMS"
            >
              <Lock className="w-3.5 h-3.5 text-brand-accent group-hover:text-white transition-colors" />
              <span className="font-semibold tracking-wide">Admin Portal</span>
            </Link>

          </div>
        </div>
      </div>

      {/* Terms & Privacy Modal */}
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
    </footer>
  );
}
