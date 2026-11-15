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

  return (
    <footer className="bg-brand-navyDark text-slate-300 border-t border-slate-800">
      {/* Upper Footer: Credentials & Quick Action Ribbon */}
      <div className="border-b border-slate-800/80 bg-brand-navy/60 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-brand-blueLight flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Accredited Laboratory &amp; Workshop Equipment Supplier</p>
              <p className="text-xs text-slate-400">MSME Registered • GeM Seller • ISO 9001:2015 Compliant Quality Assurance</p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <a
              href="https://wa.me/918707486915?text=Hello%20SS%20Technology%2C%20I%20would%20like%20to%20inquire%20about%20laboratory%20equipment."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30 text-xs font-semibold transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>

            <Link
              to="/contact?type=quote"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-blue text-white text-xs font-semibold hover:bg-brand-blueDark transition-colors shadow-subtle"
            >
              <span>Request Industrial Quotation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: Brand Info & Accreditations (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Logo isDark={true} size="lg" />
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              {companyProfile?.description ||
                "Precision engineering solutions, electrical laboratory trainers, and workshop equipment built for excellence in technical institutions, polytechnics, ITIs, and industrial facilities across India."}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800/90 text-slate-300 border border-slate-700/80 font-mono text-[11px]">
                <ShieldCheck className="w-3 h-3 text-brand-blueLight" />
                GeM Verified
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800/90 text-slate-300 border border-slate-700/80 font-mono text-[11px]">
                Udyam MSME
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800/90 text-slate-300 border border-slate-700/80 font-mono text-[11px]">
                ISO 9001:2015
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800/90 text-slate-300 border border-slate-700/80 font-mono text-[11px]">
                GST Registered
              </span>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
              <Clock className="w-3.5 h-3.5 text-brand-blueLight" />
              <span>Operations Desk: Mon – Sat, 9:00 AM – 6:30 PM</span>
            </div>
          </div>

          {/* Column 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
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
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Equipment Categories
            </h4>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.slug}`}
                    className="text-slate-400 hover:text-white transition-colors line-clamp-1 flex items-center gap-1.5"
                  >
                    <span className="text-brand-blueLight">•</span>
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/products"
                  className="text-brand-blueLight hover:text-white font-semibold text-xs inline-flex items-center gap-1 transition-colors"
                >
                  <span>Explore All Products</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Corporate Office &amp; Support
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-blueLight flex-shrink-0 mt-0.5" />
                <span className="leading-snug">{addressText}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-blueLight flex-shrink-0" />
                <a href={`tel:${phoneNum}`} className="hover:text-white transition-colors font-semibold text-slate-300">
                  {phoneNum}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a 
                  href="https://wa.me/918707486915?text=Hello%20SS%20Technology%2C%20I%20would%20like%20to%20inquire%20about%20laboratory%20equipment."
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-emerald-400 hover:text-emerald-300 transition-colors font-semibold"
                >
                  WhatsApp: +91 87074 86915
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-blueLight flex-shrink-0" />
                <a href={`mailto:${emailAddr}`} className="hover:text-white transition-colors font-medium">
                  {emailAddr}
                </a>
              </div>

              <div className="pt-1">
                <a
                  href="https://maps.google.com/?q=RajaRam+Market+Payagipur+Prayagraj+Road+Sultanpur+Uttar+Pradesh+228001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-brand-blueLight hover:underline font-medium"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Pinpoint on Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Developer Credits, Support, Privacy & Admin Portal */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-5 text-xs text-slate-400">
          
          {/* Left: Copyright & Developer Credit */}
          <div className="text-center md:text-left space-y-1">
            <p>
              &copy; {currentYear} <strong className="text-slate-300">SS Technology</strong>. All rights reserved. Engineering Excellence &amp; Quality Equipment.
            </p>
            <p className="text-[11px] text-slate-400">
              Designed &amp; Developed by{' '}
              <a
                href="https://neel-xdev-ipu2.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sky-400 hover:text-sky-300 underline decoration-sky-500/40 hover:decoration-sky-300 transition-colors"
              >
                Neelabh Shukla
              </a>
            </p>
          </div>

          {/* Right: Properly Aligned Interactive Quick Badges */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 sm:gap-4">
            
            {/* Privacy & Terms Modal Trigger */}
            <button
              type="button"
              onClick={() => setIsTermsOpen(true)}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors py-1 px-2 rounded-md hover:bg-slate-800/60 focus:outline-none"
              title="View Institutional Privacy Policy and Terms of Supply"
            >
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              <span>Privacy &amp; Terms</span>
            </button>

            <span className="text-slate-700 hidden sm:inline">•</span>

            {/* Customer Support Link */}
            <Link
              to="/contact?type=support"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors py-1 px-2 rounded-md hover:bg-slate-800/60"
              title="Technical Support & Calibration Desk"
            >
              <Headphones className="w-3.5 h-3.5 text-brand-blueLight" />
              <span>Customer Support</span>
            </Link>

            <span className="text-slate-700 hidden sm:inline">•</span>

            {/* Admin Portal Button */}
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-brand-navy text-slate-300 hover:text-white border border-slate-700/80 hover:border-brand-blue/60 transition-all font-medium text-xs shadow-xs group"
              title="Authorized Personnel Admin Content Management System"
            >
              <Lock className="w-3.5 h-3.5 text-brand-blueLight group-hover:text-brand-blue transition-colors" />
              <span className="font-semibold">Admin Portal</span>
            </Link>

          </div>
        </div>
      </div>

      {/* Terms & Privacy Modal */}
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
    </footer>
  );
}
