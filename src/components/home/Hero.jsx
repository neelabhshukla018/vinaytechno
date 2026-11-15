import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, Award, Zap, Factory } from 'lucide-react';
import TextBlurFade from '../ui/TextBlurFade';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-brand-border pt-8 pb-16 lg:pt-16 lg:pb-24">
      {/* Background subtle technical grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-60 pointer-events-none" />

      {/* Soft gradient blur */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Editorial Headline & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Pill Tag */}


            {/* Main Headline with Aceternity UI Blur Fade In Text Animation */}
            <TextBlurFade
              as="h1"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-navy leading-[1.12]"
              segments={[
                { text: "Precision Engineering.", className: "text-brand-navy" },
                { text: "Quality Equipment.", className: "text-brand-blue", wrapperClassName: "block sm:inline" },
                { text: "Trusted Solutions.", className: "text-slate-800" },
              ]}
              delay={0.15}
              staggerDelay={0.08}
              duration={0.45}
            />

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-brand-muted font-normal leading-relaxed max-w-2xl">
              Delivering dependable electrical laboratory equipment, electrician training systems and engineering workshop solutions tailored for technical institutions, ITIs, and industrial research facilities across India.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl skeuo-btn-navy text-base font-semibold active:scale-[0.98]"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to="/contact?type=quote"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl skeuo-btn-light text-base font-semibold active:scale-[0.98]"
              >
                <span>Contact Us</span>
              </Link>
            </div>

            {/* Micro Highlights with subtle embossed well styling */}
            <div className="pt-6 border-t border-brand-border/80 grid grid-cols-3 gap-3 sm:gap-4">
              <div className="p-3 rounded-xl bg-brand-bg/50 border border-brand-border/60 skeuo-badge">
                <div className="text-2xl font-extrabold text-brand-navy font-heading">100%</div>
                <div className="text-xs text-brand-muted mt-0.5">DGT / NCVT Aligned</div>
              </div>
              <div className="p-3 rounded-xl bg-brand-bg/50 border border-brand-border/60 skeuo-badge">
                <div className="text-2xl font-extrabold text-brand-blue font-heading">GeM</div>
                <div className="text-xs text-brand-muted mt-0.5">Verified Seller</div>
              </div>
              <div className="p-3 rounded-xl bg-brand-bg/50 border border-brand-border/60 skeuo-badge">
                <div className="text-2xl font-extrabold text-brand-navy font-heading">ISO</div>
                <div className="text-xs text-brand-muted mt-0.5">9001:2015 Quality</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Industrial Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            {/* Main Image Frame with tactile physical border */}
            <div className="relative rounded-2xl overflow-hidden shadow-skeuo-card-hover border border-brand-border bg-slate-900 group">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80"
                alt="Precision Industrial Electrical Equipment Lab"
                className="w-full h-[420px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-[0.95]"
                loading="eager"
              />

              {/* Overlay Badge */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-panel shadow-lg border border-white/60">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-navy text-white flex items-center justify-center flex-shrink-0 skeuo-icon-well shadow-subtle">
                      <Factory className="w-5 h-5 text-brand-blueLight" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-brand-navy">Industrial Grade Quality</h4>
                      <p className="text-xs text-brand-muted">Calibrated testing &amp; vocational trainers</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-brand-blue flex items-center gap-0.5">
                    Certified <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative engineering accent corner */}
            <div className="absolute -top-3 -right-3 w-20 h-20 border-t-2 border-r-2 border-brand-blue rounded-tr-xl pointer-events-none" />
            <div className="absolute -bottom-3 -left-3 w-20 h-20 border-b-2 border-l-2 border-brand-navy rounded-bl-xl pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}