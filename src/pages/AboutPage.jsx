import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Award, 
  CircleDollarSign, 
  Cpu, 
  Headphones, 
  CheckCircle2, 
  ArrowRight, 
  Target, 
  Eye, 
  Mail, 
  Phone, 
  UserCheck, 
  Building2,
  Factory
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { DEFAULT_OWNER_IMAGE, FALLBACK_EXECUTIVE_IMAGE, handleImageError } from '../lib/imageFallbacks';

export default function AboutPage() {
  const { companyProfile } = useData();

  return (
    <div className="bg-brand-bg">
      {/* Page Header */}
      <section className="relative py-12 sm:py-20 bg-[#242220] text-white overflow-hidden border-b border-[#383431]">
        <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-semibold mb-4">
              <Building2 className="w-3.5 h-3.5" />
              <span>About SS Technology • Engineering Since 2020</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-white leading-tight">
              Engineering Excellence &amp; Trusted Laboratory Solutions
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#D4CDC5] font-normal leading-relaxed">
              Equipping Indian polytechnics, industrial training institutes, engineering colleges, and research facilities with certified, heavy-duty electrical and workshop testing systems.
            </p>
          </div>
        </div>
      </section>

      {/* A. Company Overview */}
      <section className="py-12 sm:py-20 bg-brand-bgSecondary border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                Company Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-text tracking-tight leading-tight">
                Specialized Procurement &amp; Manufacturing Partner
              </h2>
              <p className="text-brand-muted leading-relaxed text-sm sm:text-base">
                {companyProfile?.description || 
                  "SS Technology is an established industrial equipment supplier and institutional procurement partner operating out of Sultanpur, Uttar Pradesh. Our core mission is bridging the critical gap between academic curriculum and industrial shop-floor practice by providing high-durability, calibrated training apparatus."}
              </p>
              <p className="text-brand-muted leading-relaxed text-sm sm:text-base">
                From specialized wiring panels for ITI Electrician trades to complex AC/DC motor-generator sets and mechanical fitter tools, we supply comprehensive laboratory solutions tailored to DGT, NCVT, AICTE, and State Technical Education Directorate guidelines.
              </p>

              {/* Mission & Vision Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2 sm:pt-4">
                <div className="skeuo-card p-4 sm:p-5 rounded-2xl">
                  <div className="flex items-center gap-2.5 text-brand-accent font-bold text-sm mb-2">
                    <Target className="w-5 h-5" />
                    <span>Our Mission</span>
                  </div>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    {companyProfile?.mission || 
                      "To empower technicians, engineers, and educational institutions with durable, calibrated, industry-grade training and testing equipment that bridges academic theory and real-world industrial practice."}
                  </p>
                </div>

                <div className="skeuo-card p-4 sm:p-5 rounded-2xl">
                  <div className="flex items-center gap-2.5 text-brand-text font-bold text-sm mb-2">
                    <Eye className="w-5 h-5 text-brand-accent" />
                    <span>Our Vision</span>
                  </div>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    {companyProfile?.vision || 
                      "To be India's most trusted, accredited laboratory equipment and technical training solutions partner, renowned for unyielding quality, precision, and customer-first support."}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden shadow-skeuo-card-hover border border-brand-border bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
                  alt="Industrial Laboratory Training Equipment"
                  className="w-full h-64 xs:h-80 sm:h-96 lg:h-[440px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#292725] text-white p-5 rounded-xl shadow-skeuo-modal border border-[#3D3935] max-w-xs hidden sm:block">
                <p className="text-xs font-semibold text-brand-accent uppercase tracking-wider">Quality Mandate</p>
                <p className="text-sm font-bold mt-1 text-white">Full DGT &amp; NCVT Trade Curriculum Alignment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Our Services */}
      <section className="py-12 sm:py-20 bg-brand-bg border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-2 block">
              Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-text tracking-tight">
              Comprehensive Institutional Services &amp; Solutions
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-muted">
              Turnkey services designed to streamline laboratory commissioning for public tenders and private institutions alike.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="skeuo-card-interactive overflow-hidden flex flex-col group">
              <div className="h-44 bg-slate-900 overflow-hidden relative shadow-[inset_0_2px_4px_rgba(41,39,37,0.1)]">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80"
                  alt="Turnkey Lab Setup & Procurement"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl skeuo-badge text-brand-accent bg-white/95 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-brand-text mb-2 group-hover:text-brand-accent transition-colors">
                    Turnkey Lab Setup &amp; Procurement
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    Complete design, Bill of Quantities (BOQ) planning, and supply of entire electrician labs, electrical machine labs, and fitter workshops from a single trusted partner.
                  </p>
                </div>
              </div>
            </div>

            <div className="skeuo-card-interactive overflow-hidden flex flex-col group">
              <div className="h-44 bg-slate-900 overflow-hidden relative shadow-[inset_0_2px_4px_rgba(41,39,37,0.1)]">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80"
                  alt="GeM Tender & Institutional Supply"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl skeuo-badge text-brand-accent bg-white/95 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-brand-text mb-2 group-hover:text-brand-accent transition-colors">
                    GeM Tender &amp; Institutional Supply
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    Registered seller on Government e-Marketplace (GeM). We fulfill state and central technical education department procurement bids with verified compliance.
                  </p>
                </div>
              </div>
            </div>

            <div className="skeuo-card-interactive overflow-hidden flex flex-col group">
              <div className="h-44 bg-slate-900 overflow-hidden relative shadow-[inset_0_2px_4px_rgba(41,39,37,0.1)]">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80"
                  alt="On-Site Commissioning & Manuals"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl skeuo-badge text-brand-accent bg-white/95 flex items-center justify-center">
                  <Headphones className="w-5 h-5" />
                </div>
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-brand-text mb-2 group-hover:text-brand-accent transition-colors">
                    On-Site Commissioning &amp; Manuals
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    Comprehensive training manuals, wiring schematics, teacher demonstration guides, and field technician support for safe, trouble-free student experimentation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Quality Management & D. Competitive Pricing */}
      <section className="py-12 sm:py-20 bg-brand-bgSecondary border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Quality Management */}
            <div className="p-6 sm:p-8 lg:p-10 rounded-2xl skeuo-card space-y-4 sm:space-y-5">
              <div className="w-12 h-12 rounded-xl bg-[#292725] text-brand-accent flex items-center justify-center pointer-events-none skeuo-icon-well">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-brand-text tracking-tight">
                Rigorous Quality Management
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Quality is our core benchmark. Every apparatus manufactured or sourced by SS Technology is benchmarked against rigorous industrial safety codes.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                  <span>Dual insulation, earth-leakage breakers, and shrouded 4mm safety terminals.</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                  <span>Epoxy powder-coated CRCA steel enclosures preventing corrosion and workshop wear.</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                  <span>Individual bench inspection certificate supplied with every test rig.</span>
                </li>
              </ul>
            </div>

            {/* Competitive Pricing */}
            <div className="p-6 sm:p-8 lg:p-10 rounded-2xl skeuo-card space-y-4 sm:space-y-5">
              <div className="w-12 h-12 rounded-xl skeuo-btn-accent flex items-center justify-center pointer-events-none">
                <CircleDollarSign className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-brand-text tracking-tight">
                Value-Driven, Competitive Pricing
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Educational institutions and training polytechnics face strict budgetary constraints. We eliminate unnecessary intermediaries to offer direct, value-engineered pricing.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                  <span>Direct manufacturer &amp; primary distributor commercial quotations.</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                  <span>Transparent itemized billing with no hidden commissioning charges.</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                  <span>Special institutional and high-volume package pricing for new campus setups.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* E. COMPANY OWNER / LEADERSHIP SECTION */}
      <section className="py-12 sm:py-20 bg-brand-bg border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-2 block">
              Corporate Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-text tracking-tight">
              Company Leadership
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Dedicated to upholding highest technical standards and customer trust.
            </p>
          </div>

          <div className="max-w-4xl mx-auto skeuo-card overflow-hidden rounded-2xl sm:rounded-3xl">
            <div className="grid grid-cols-1 md:grid-cols-12 items-center">
              
              {/* Owner Photograph Frame */}
              <div className="md:col-span-5 h-72 sm:h-80 md:h-full bg-slate-100 relative overflow-hidden shadow-[inset_0_2px_4px_rgba(41,39,37,0.06)]">
                <img
                  src={companyProfile?.owner_image || DEFAULT_OWNER_IMAGE}
                  alt={companyProfile?.owner_name || "Company Owner"}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => handleImageError(e, FALLBACK_EXECUTIVE_IMAGE)}
                />
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg border border-brand-border text-[11px] font-semibold text-brand-text shadow-sm">
                  Verified Leadership Record
                </div>
              </div>

              {/* Owner Details */}
              <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full skeuo-badge text-brand-accent text-xs font-bold">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{companyProfile?.owner_designation || "Managing Director"}</span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-brand-text">
                  {companyProfile?.owner_name || "Director / Managing Head"}
                </h3>

                <p className="text-sm text-brand-muted leading-relaxed">
                  {companyProfile?.owner_bio || 
                    "With over two decades of dedicated service in engineering education infrastructure, leading procurement, custom test rig fabrication, and turnkey laboratory installations for technical institutes across India."}
                </p>

                <div className="pt-4 border-t border-brand-border space-y-2 text-xs text-brand-muted">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Building2 className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span className="truncate">Organization: {companyProfile?.company_name || "SS Technology"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-4 h-4 text-brand-accent flex-shrink-0" />
                    <span className="truncate">Direct: {companyProfile?.email || "info@sstechlab.com"}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-bold text-brand-text hover:text-brand-accent transition-colors"
                  >
                    <span>Connect directly with executive leadership</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-10 sm:py-14 bg-brand-bgSecondary">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-4 sm:space-y-5">
          <h3 className="text-xl sm:text-2xl font-bold text-brand-text">
            Equip Your Technical Institute With Certified Standards
          </h3>
          <p className="text-sm text-brand-muted max-w-xl mx-auto">
            Contact our engineering specialists for custom BOQs, technical clarifications, or competitive institutional tender bids.
          </p>
          <div className="pt-2">
            <Link
              to="/contact?type=quote"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl skeuo-btn-accent text-sm font-semibold active:scale-[0.98] transition-all"
            >
              <span>Request Institutional Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
