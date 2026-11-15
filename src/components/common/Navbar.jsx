import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail, ArrowRight, ShieldCheck, Wrench, Zap, Cpu } from 'lucide-react';
import Logo from './Logo';
import { useData } from '../../context/DataContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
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
    `text-sm font-semibold transition-all duration-200 py-1.5 px-3 rounded-lg relative ${
      isActive
        ? 'text-brand-accent bg-black/[0.04] shadow-[inset_0_1px_2px_rgba(41,39,37,0.06)]'
        : 'text-brand-text hover:text-brand-accent hover:bg-black/[0.03]'
    }`;

  const categoryIcons = {
    'electrician-lab-equipment': Zap,
    'electrical-lab-equipment': Cpu,
    'fitter-workshop-equipment': Wrench,
  };

  return (
    <>
      {/* Top micro bar for corporate credentials */}
      <div className="bg-[#242220] text-[#D4CDC5] text-xs py-2 px-4 border-b border-[#383431] hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 xl:gap-6 min-w-0">
            <span className="flex items-center gap-1.5 text-[#D4CDC5] truncate">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-accent flex-shrink-0" />
              <span className="truncate">MSME Certified &amp; GeM Registered Supplier</span>
            </span>
            <span className="text-[#A69B8D] hidden xl:inline">•</span>
            <span className="text-[#D4CDC5] hidden xl:inline truncate">ISO 9001:2015 Compliant Laboratory Equipment</span>
          </div>
          <div className="flex items-center gap-4 xl:gap-6 flex-shrink-0">
            <a href={`tel:${companyProfile?.phone || '+918707486915'}`} className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Phone className="w-3 h-3 text-brand-accent" />
              <span>{companyProfile?.phone || '+91-8707486915'}</span>
            </a>
            <a href={`mailto:${companyProfile?.email || 'sst3052020@gmail.com'}`} className="hidden lg:flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Mail className="w-3 h-3 text-brand-accent" />
              <span>{companyProfile?.email || 'sst3052020@gmail.com'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar — Using #E5E5E5 with refined, softer skeuomorphic elevation */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#E5E5E5]/95 backdrop-blur-md border-b border-[#D1D1D1] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_6px_16px_-3px_rgba(41,39,37,0.10),0_2px_6px_rgba(41,39,37,0.05)]'
            : 'bg-[#E5E5E5] border-b border-[#D8D8D8] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_4px_12px_-2px_rgba(41,39,37,0.08),0_1px_3px_rgba(41,39,37,0.04)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <Logo size="md" />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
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
                  className={`inline-flex items-center gap-1 text-sm font-semibold py-1.5 px-2.5 xl:px-3 rounded-lg transition-all duration-200 hover:text-brand-accent hover:bg-black/[0.03] ${
                    location.pathname.startsWith('/products') ? 'text-brand-accent bg-black/[0.04] shadow-[inset_0_1px_2px_rgba(41,39,37,0.06)]' : 'text-brand-text'
                  }`}
                >
                  <span>Products</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${productsDropdownOpen ? 'rotate-180 text-brand-accent' : 'text-brand-muted'}`} />
                </Link>

                {/* Dropdown Menu */}
                {productsDropdownOpen && (
                  <div className="absolute top-full left-0 w-80 pt-2 z-50">
                    <div className="bg-white rounded-2xl skeuo-modal p-2.5">
                      <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-brand-muted border-b border-brand-border/60 mb-1">
                        Equipment Categories
                      </div>
                      {categories.map((cat) => {
                        const Icon = categoryIcons[cat.slug] || Zap;
                        return (
                          <Link
                            key={cat.id}
                            to={`/products?category=${cat.slug}`}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-brand-bg transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-[#F5ECE6] text-brand-accent flex items-center justify-center flex-shrink-0 group-hover:bg-brand-accent group-hover:text-white transition-colors skeuo-icon-well">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-brand-text group-hover:text-brand-accent transition-colors">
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
                          className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-brand-accent hover:text-brand-accentHover transition-colors"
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
            <div className="hidden lg:flex items-center gap-3 xl:gap-4">
              <Link
                to="/contact?type=quote"
                className="inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-xl skeuo-btn-accent text-xs xl:text-sm font-semibold active:scale-[0.98]"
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
                className="p-2.5 rounded-xl text-brand-text hover:bg-black/[0.05] transition-colors focus:outline-none skeuo-btn-light active:scale-95"
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Backdrop */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 top-[80px] z-30 bg-black/40 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="relative z-40 lg:hidden border-t border-[#D8D8D8] bg-[#E5E5E5] px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-4 duration-200 max-h-[calc(100vh-80px)] overflow-y-auto">
            <div className="space-y-1">
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-brand-text hover:bg-brand-bg hover:text-brand-accent transition-colors"
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-brand-text hover:bg-brand-bg hover:text-brand-accent transition-colors"
              >
                About Us
              </NavLink>

              {/* Responsive Products Accordion Dropdown */}
              <div className="py-1">
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-brand-text hover:bg-brand-bg hover:text-brand-accent transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span>Products</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-accent text-white">
                      {categories.length}
                    </span>
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileProductsOpen ? 'rotate-180 text-brand-accent' : 'text-brand-muted'}`} />
                </button>

                {mobileProductsOpen && (
                  <div className="mt-1 ml-2 pl-3 border-l-2 border-brand-accent/40 space-y-1 py-1 animate-in fade-in duration-150">
                    {categories.map((cat) => {
                      const Icon = categoryIcons[cat.slug] || Zap;
                      return (
                        <Link
                          key={cat.id}
                          to={`/products?category=${cat.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-brand-text hover:bg-brand-bg hover:text-brand-accent transition-colors"
                        >
                          <div className="w-6 h-6 rounded-md bg-[#F5ECE6] text-brand-accent flex items-center justify-center flex-shrink-0">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="truncate">{cat.name}</span>
                        </Link>
                      );
                    })}
                    <Link
                      to="/products"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 text-xs font-bold text-brand-accent hover:underline pt-1"
                    >
                      <span>Explore All Products</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              <NavLink
                to="/certifications"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-brand-text hover:bg-brand-bg hover:text-brand-accent transition-colors"
              >
                Certifications
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-brand-text hover:bg-brand-bg hover:text-brand-accent transition-colors"
              >
                Contact Us
              </NavLink>
            </div>

            <div className="mt-4 pt-4 border-t border-brand-border space-y-3">
              <Link
                to="/contact?type=quote"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl skeuo-btn-accent text-sm font-semibold active:scale-[0.98] transition-all"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="text-center pt-1 flex flex-col items-center gap-1 text-xs text-brand-muted">
                <a href={`tel:${companyProfile?.phone || '+918707486915'}`} className="hover:text-brand-accent font-medium">
                  Support: {companyProfile?.phone || '+91-8707486915'}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
