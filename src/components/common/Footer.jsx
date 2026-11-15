import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Phone, MapPin, ExternalLink, ArrowRight, Lock } from 'lucide-react';
import Logo from './Logo';
import { useData } from '../../context/DataContext';

export default function Footer() {
  const { companyProfile, categories } = useData();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navyDark text-slate-300 border-t border-slate-800">
      {/* Upper Footer: Credentials Ribbon */}
      <div className="border-b border-slate-800/80 bg-brand-navy/60 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-brand-blueLight">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Accredited Laboratory Supplier</p>
              <p className="text-xs text-slate-400">MSME Registered • GeM Seller • ISO 9001:2015 Compliant</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/contact?type=quote"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-blue text-white text-xs font-semibold hover:bg-brand-blueDark transition-colors"
            >
              <span>Request Industrial Quotation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Logo isDark={true} size="lg" />
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              {companyProfile?.description ||
                "Precision engineering solutions, electrical laboratory trainers, and workshop equipment built for excellence in technical institutions and industrial facilities across India."}
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <span className="inline-block px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700 font-mono">
                GeM Verified
              </span>
              <span className="inline-block px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700 font-mono">
                Udyam MSME
              </span>
              <span className="inline-block px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700 font-mono">
                GST Compliant
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">All Products</Link>
              </li>
              <li>
                <Link to="/certifications" className="hover:text-white transition-colors">Certifications</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Equipment Categories */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Categories
            </h4>
            <ul className="space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.slug}`}
                    className="hover:text-white transition-colors line-clamp-1"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products"
                  className="text-brand-blueLight hover:underline font-medium text-xs inline-flex items-center gap-1 pt-1"
                >
                  <span>Browse Catalogue</span>
                  <span>&rarr;</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Get in Touch
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-blueLight flex-shrink-0 mt-0.5" />
                <span>{companyProfile?.address || 'RajaRam Market Shop No -02 Basement PrayagRaj Road Payagipur Sultanpur - 228001, India'}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-blueLight flex-shrink-0" />
                <a href={`tel:${companyProfile?.phone || '+918707486915'}`} className="hover:text-white transition-colors">
                  {companyProfile?.phone || '+91-8707486915'}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-blueLight flex-shrink-0" />
                <a href={`mailto:${companyProfile?.email || 'sst3052020@gmail.com'}`} className="hover:text-white transition-colors">
                  {companyProfile?.email || 'sst3052020@gmail.com'}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">

          <div>
            &copy; {currentYear} SS Technology. All rights reserved.{" "}
            Designed & Developed by{" "}
            <a
              href="https://neel-xdev-ipu2.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 transition-colors"
            >
              Neelabh Shukla
            </a>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-slate-400 transition-colors">Privacy &amp; Terms</Link>
            <span className="text-slate-700">•</span>
            <Link to="/contact" className="hover:text-slate-400 transition-colors">Support</Link>
            <span className="text-slate-700">•</span>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-300 transition-colors"
              title="Company Admin CMS"
            >
              <Lock className="w-3 h-3" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
