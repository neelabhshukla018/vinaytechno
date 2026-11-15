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
    <div className="bg-white">
      {/* Page Header */}
      <section className="relative py-20 bg-brand-navy text-white overflow-hidden border-b border-brand-border">
        <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-blueLight mb-3 block">
              About SS Technology
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-heading">
              Engineering Excellence &amp; Trusted Laboratory Solutions
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              Equipping Indian polytechnics, industrial training institutes, engineering colleges, and research facilities with certified, heavy-duty electrical and workshop testing systems.
            </p>
          </div>
        </div>
      </section>

      {/* A. Company Overview */}
      <section className="py-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                Company Overview
              </span>
              <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight leading-tight">
                Specialized Procurement &amp; Manufacturing Partner
              </h2>
              <p className="text-brand-muted leading-relaxed text-base">
                {companyProfile?.description || 
                  "SS Technology is an established industrial equipment supplier and institutional procurement partner operating out of Sultanpur, Uttar Pradesh. Our core mission is bridging the critical gap between academic curriculum and industrial shop-floor practice by providing high-durability, calibrated training apparatus."}
              </p>
              <p className="text-brand-muted leading-relaxed text-base">
                From specialized wiring panels for ITI Electrician trades to complex AC/DC motor-generator sets and mechanical fitter tools, we supply comprehensive laboratory solutions tailored to DGT, NCVT, AICTE, and State Technical Education Directorate guidelines.
              </p>

              {/* Mission & Vision Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-5 rounded-2xl bg-brand-bg border border-brand-border">
                  <div className="flex items-center gap-2.5 text-brand-blue font-bold text-sm mb-2">
                    <Target className="w-5 h-5" />
                    <span>Our Mission</span>
                  </div>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    {companyProfile?.mission || 
                      "To empower technicians, engineers, and educational institutions with durable, calibrated, industry-grade training and testing equipment that bridges academic theory and real-world industrial practice."}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-brand-bg border border-brand-border">
                  <div className="flex items-center gap-2.5 text-brand-navy font-bold text-sm mb-2">
                    <Eye className="w-5 h-5 text-brand-blue" />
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
              <div className="rounded-2xl overflow-hidden shadow-card-hover border border-brand-border bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
                  alt="Industrial Laboratory Training Equipment"
                  className="w-full h-[440px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand-navy text-white p-5 rounded-xl shadow-lg border border-slate-700 max-w-xs hidden sm:block">
                <p className="text-xs font-semibold text-brand-blueLight uppercase tracking-wider">Quality Mandate</p>
                <p className="text-sm font-bold mt-1 text-white">Full DGT &amp; NCVT Trade Curriculum Alignment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Our Services */}
      <section className="py-20 bg-brand-bg border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-blue mb-2 block">
              Core Capabilities
            </span>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
              Comprehensive Institutional Services &amp; Solutions
            </h2>
            <p className="mt-2 text-base text-brand-muted">
              Turnkey services designed to streamline laboratory commissioning for public tenders and private institutions alike.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl border border-brand-border shadow-subtle hover:shadow-card transition-all overflow-hidden flex flex-col group">
              <div className="h-44 bg-slate-900 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80"
                  alt="Turnkey Lab Setup & Procurement"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm text-brand-blue flex items-center justify-center shadow">
                  <Building2 className="w-5 h-5" />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                    Turnkey Lab Setup &amp; Procurement
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    Complete design, Bill of Quantities (BOQ) planning, and supply of entire electrician labs, electrical machine labs, and fitter workshops from a single trusted partner.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-brand-border shadow-subtle hover:shadow-card transition-all overflow-hidden flex flex-col group">
              <div className="h-44 bg-slate-900 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80"
                  alt="GeM Tender & Institutional Supply"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm text-brand-blue flex items-center justify-center shadow">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                    GeM Tender &amp; Institutional Supply
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    Registered seller on Government e-Marketplace (GeM). We fulfill state and central technical education department procurement bids with verified compliance.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-brand-border shadow-subtle hover:shadow-card transition-all overflow-hidden flex flex-col group">
              <div className="h-44 bg-slate-900 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80"
                  alt="On-Site Commissioning & Manuals"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm text-brand-blue flex items-center justify-center shadow">
                  <Headphones className="w-5 h-5" />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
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
      <section className="py-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Quality Management */}
            <div className="p-8 sm:p-10 rounded-2xl border border-brand-border bg-brand-bg/50 space-y-5">
              <div className="w-12 h-12 rounded-xl bg-brand-navy text-white flex items-center justify-center">
                <Award className="w-6 h-6 text-brand-blueLight" />
              </div>
              <h3 className="text-2xl font-extrabold text-brand-navy tracking-tight">
                Rigorous Quality Management
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Quality is our core benchmark. Every apparatus manufactured or sourced by SS Technology is benchmarked against rigorous industrial safety codes.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                  <span>Dual insulation, earth-leakage breakers, and shrouded 4mm safety terminals.</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                  <span>Epoxy powder-coated CRCA steel enclosures preventing corrosion and workshop wear.</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                  <span>Individual bench inspection certificate supplied with every test rig.</span>
                </li>
              </ul>
            </div>

            {/* Competitive Pricing */}
            <div className="p-8 sm:p-10 rounded-2xl border border-brand-border bg-brand-bg/50 space-y-5">
              <div className="w-12 h-12 rounded-xl bg-brand-blue text-white flex items-center justify-center">
                <CircleDollarSign className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-brand-navy tracking-tight">
                Value-Driven, Competitive Pricing
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Educational institutions and training polytechnics face strict budgetary constraints. We eliminate unnecessary intermediaries to offer direct, value-engineered pricing.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                  <span>Direct manufacturer &amp; primary distributor commercial quotations.</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                  <span>Transparent itemized billing with no hidden commissioning charges.</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                  <span>Special institutional and high-volume package pricing for new campus setups.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* E. COMPANY OWNER / LEADERSHIP SECTION */}
      <section className="py-20 bg-brand-bg border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-blue mb-2 block">
              Corporate Governance
            </span>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
              Company Leadership
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Dedicated to upholding highest technical standards and customer trust.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-brand-border shadow-card overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 items-center">
              
              {/* Owner Photograph Frame */}
              <div className="md:col-span-5 h-80 md:h-full bg-slate-100 relative overflow-hidden">
                <img
                  src={companyProfile?.owner_image || DEFAULT_OWNER_IMAGE}
                  alt={companyProfile?.owner_name || "Company Owner"}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => handleImageError(e, FALLBACK_EXECUTIVE_IMAGE)}
                />
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg border border-brand-border text-[11px] font-semibold text-brand-navy">
                  Verified Leadership Record
                </div>
              </div>

              {/* Owner Details */}
              <div className="md:col-span-7 p-8 sm:p-10 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-brand-blue text-xs font-bold">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{companyProfile?.owner_designation || "Managing Director"}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
                  {companyProfile?.owner_name || "Director / Managing Head"}
                </h3>

                <p className="text-sm text-brand-muted leading-relaxed">
                  {companyProfile?.owner_bio || 
                    "With over two decades of dedicated service in engineering education infrastructure, leading procurement, custom test rig fabrication, and turnkey laboratory installations for technical institutes across India."}
                </p>

                <div className="pt-4 border-t border-brand-border space-y-2 text-xs text-brand-muted">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Building2 className="w-4 h-4 text-brand-blue" />
                    <span>Organization: {companyProfile?.company_name || "SS Technology"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-4 h-4 text-brand-blue" />
                    <span>Direct: {companyProfile?.email || "info@sstechlab.com"}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-bold text-brand-navy hover:text-brand-blue transition-colors"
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
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-5">
          <h3 className="text-2xl font-bold text-brand-navy">
            Equip Your Technical Institute With Certified Standards
          </h3>
          <p className="text-sm text-brand-muted max-w-xl mx-auto">
            Contact our engineering specialists for custom BOQs, technical clarifications, or competitive institutional tender bids.
          </p>
          <div className="pt-2">
            <Link
              to="/contact?type=quote"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-navy text-white text-sm font-semibold hover:bg-brand-blue transition-colors shadow-subtle"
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
