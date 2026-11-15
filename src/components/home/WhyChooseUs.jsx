import React from 'react';
import { ShieldCheck, CircleDollarSign, Cpu, Headphones, ThumbsUp, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function WhyChooseUs() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Quality Management",
      desc: "Every product adheres strictly to ISO 9001:2015 quality norms, undergoing dual-stage electrical and mechanical safety verification."
    },
    {
      icon: CircleDollarSign,
      title: "Competitive Pricing",
      desc: "Direct procurement and optimized manufacturing pipelines ensure transparent, budget-conscious institutional and tender pricing."
    },
    {
      icon: Cpu,
      title: "Reliable Products",
      desc: "Built with heavy-duty industrial components, powder-coated sheet metals, and gold-plated terminals engineered for rigorous student use."
    },
    {
      icon: Headphones,
      title: "Professional Support",
      desc: "Qualified electrical and mechanical engineers provide installation assistance, wiring schematics, and comprehensive lab manuals."
    },
    {
      icon: ThumbsUp,
      title: "Customer Satisfaction",
      desc: "Trusted by government polytechnics, ITIs, engineering faculties, and skill development centers with proven long-term dependability."
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      desc: "Streamlined logistics network delivering safely packed, transit-insured consignments across all states and union territories."
    }
  ];

  return (
    <section className="py-12 sm:py-20 bg-brand-bg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-2 block">
            The SS Technology Edge
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-text tracking-tight">
            Why Technical Institutions Choose SS Technology
          </h2>
          <p className="mt-3 text-sm sm:text-base lg:text-lg text-brand-muted">
            We bridge academic curricula and industrial realities through precision-crafted equipment backed by reliable engineering warranties.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-5 sm:p-7 rounded-2xl border border-brand-border bg-white shadow-skeuo-card hover:shadow-skeuo-card-hover hover:-translate-y-1 hover:border-brand-accent/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#F5ECE6] text-brand-accent flex items-center justify-center mb-5 group-hover:bg-brand-accent group-hover:text-white transition-colors duration-300 skeuo-icon-well">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-text mb-2 group-hover:text-brand-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-brand-border/60 flex items-center gap-1.5 text-xs font-semibold text-brand-text group-hover:text-brand-accent transition-colors">
                  <span>Standard Guarantee</span>
                  <span className="text-brand-accent">&bull;</span>
                  <span className="text-slate-500">Documented Specs</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
