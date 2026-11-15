import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail, ArrowRight, ShieldCheck, Wrench, Zap, Cpu, Lock } from 'lucide-react';
import Logo from './Logo';
import { useData } from '../../context/DataContext';

export default function Navbar({ onOpenQuoteModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const location = useLocation();
  const { categories, companyProfile } = useData();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-brand-blue py-1.5 ${
      isActive ? 'text-brand-blue font-semibold' : 'text-brand-text'
    }`;

  const categoryIcons = {
    'electrician-lab-equipment': Zap,
    'electrical-lab-equipment': Cpu,
    'fitter-workshop-equipment': Wrench,
  };

  return (
    <>
      {/* Top micro bar for corporate credentials */}
      <div className="bg-brand-navy text-slate-300 text-xs py-2 px-4 border-b border-brand-navyDark hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-blueLight" />
              <span>MSME Certified &amp; GeM Registered Supplier</span>
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">ISO 9001:2015 Compliant Laboratory Equipment</span>
          </div>
          <div className="flex items-center gap-6">
            <a href={`tel:${companyProfile?.phone || '+918707486915'}`} className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Phone className="w-3 h-3 text-brand-blueLight" />
              <span>{companyProfile?.phone || '+91-8707486915'}</span>
            </a>
            <a href={`mailto:${companyProfile?.email || 'sst3052020@gmail.com'}`} className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Mail className="w-3 h-3 text-brand-blueLight" />
              <span>{companyProfile?.email || 'sst3052020@gmail.com'}</span>
            </a>
            <span className="text-slate-600">|</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title="Admin CMS"
            >
              <Lock className="w-3 h-3 text-brand-blueLight" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-brand-border'
            : 'bg-white border-b border-brand-border/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <Logo size="md" />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>

              <NavLink to="/about" className={navLinkClass}>
                About Us
              </NavLink>

              {/* Products Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setProductsDropdownOpen(true)}
                onMouseLeave={() => setProductsDropdownOpen(false)}
              >
                <Link
                  to="/products"
                  className={`inline-flex items-center gap-1 text-sm font-medium py-1.5 transition-colors hover:text-brand-blue ${
                    location.pathname.startsWith('/products') ? 'text-brand-blue font-semibold' : 'text-brand-text'
                  }`}
                >
                  <span>Products</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${productsDropdownOpen ? 'rotate-180 text-brand-blue' : 'text-brand-muted'}`} />
                </Link>

                {/* Dropdown Menu */}
                {productsDropdownOpen && (
                  <div className="absolute top-full left-0 w-80 pt-2 z-50">
                    <div className="bg-white rounded-xl shadow-card-hover border border-brand-border p-2">
                      <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-brand-muted border-b border-brand-border/60 mb-1">
                        Equipment Categories
                      </div>
                      {categories.map((cat) => {
                        const Icon = categoryIcons[cat.slug] || Zap;
                        return (
                          <Link
                            key={cat.id}
                            to={`/products?category=${cat.slug}`}
                            className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-brand-bg transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-brand-navy group-hover:text-brand-blue transition-colors">
                                {cat.name}
                              </div>
                              <p className="text-xs text-brand-muted line-clamp-1 mt-0.5">
                                {cat.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                      <div className="pt-2 mt-1 border-t border-brand-border/60">
                        <Link
                          to="/products"
                          className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-brand-blue hover:text-brand-blueDark transition-colors"
                        >
                          <span>Explore All Products</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <NavLink to="/certifications" className={navLinkClass}>
                Certifications
              </NavLink>

              <NavLink to="/contact" className={navLinkClass}>
                Contact Us
              </NavLink>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/contact?type=quote"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-navy text-white text-sm font-medium hover:bg-brand-navyLight shadow-subtle hover:shadow-card transition-all active:scale-[0.98]"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-brand-navy hover:bg-slate-100 transition-colors focus:outline-none"
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-brand-border bg-white px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-4 duration-200">
            <div className="space-y-1">
              <NavLink
                to="/"
                className="block px-3 py-2.5 rounded-lg text-base font-medium text-brand-text hover:bg-brand-bg hover:text-brand-blue transition-colors"
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className="block px-3 py-2.5 rounded-lg text-base font-medium text-brand-text hover:bg-brand-bg hover:text-brand-blue transition-colors"
              >
                About Us
              </NavLink>
              
              <div className="py-2">
                <div className="px-3 text-xs font-semibold uppercase tracking-wider text-brand-muted mb-1">
                  Product Categories
                </div>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/products?category=${cat.slug}`}
                    className="block px-3 py-2 rounded-lg text-sm text-brand-text hover:bg-brand-bg hover:text-brand-blue pl-6 transition-colors"
                  >
                    • {cat.name}
                  </Link>
                ))}
                <Link
                  to="/products"
                  className="block px-3 py-2 text-sm font-medium text-brand-blue pl-6 hover:underline"
                >
                  View All Products &rarr;
                </Link>
              </div>

              <NavLink
                to="/certifications"
                className="block px-3 py-2.5 rounded-lg text-base font-medium text-brand-text hover:bg-brand-bg hover:text-brand-blue transition-colors"
              >
                Certifications
              </NavLink>
              <NavLink
                to="/contact"
                className="block px-3 py-2.5 rounded-lg text-base font-medium text-brand-text hover:bg-brand-bg hover:text-brand-blue transition-colors"
              >
                Contact Us
              </NavLink>
            </div>

            <div className="mt-5 pt-5 border-t border-brand-border space-y-3">
              <Link
                to="/contact?type=quote"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-brand-navy text-white text-base font-medium hover:bg-brand-navyLight shadow-subtle transition-all"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="text-center pt-2">
                <span className="text-xs text-brand-muted">
                  Support: {companyProfile?.phone || '+91-8707486915'}
                </span>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
