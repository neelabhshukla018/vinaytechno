import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Cpu, Wrench } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { getCategoryFallbackImage, handleImageError } from '../../lib/imageFallbacks';

export default function CategoryCards() {
  const { categories } = useData();

  const categoryVisuals = {
    'electrician-lab-equipment': {
      icon: Zap,
      badge: "Vocational & Trade Labs",
      items: ["Wiring Boards", "Training Kits", "True-RMS Multimeters", "Safety Panels"]
    },
    'electrical-lab-equipment': {
      icon: Cpu,
      badge: "Heavy Machines & Testing",
      items: ["Induction Motors", "Multi-tap Transformers", "Relay Trainers", "Dynamometers"]
    },
    'fitter-workshop-equipment': {
      icon: Wrench,
      badge: "Machining & Mechanical Tools",
      items: ["Bench Vices", "Pillar Drills", "Micrometers", "Workshop Hacksaws"]
    }
  };

  return (
    <section className="py-12 sm:py-20 bg-brand-bgSecondary border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-2 block">
              Core Equipment Domains
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-text tracking-tight">
              Specialized Laboratory &amp; Workshop Categories
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-text hover:text-brand-accent transition-colors group self-start md:self-auto"
          >
            <span>View Full Product Catalogue</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3 Premium Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.slice(0, 3).map((cat) => {
            const visual = categoryVisuals[cat.slug] || {
              icon: Zap,
              badge: "Equipment Solutions",
              items: ["Industrial Grade", "Customizable Specs", "Certified Standard"]
            };
            const Icon = visual.icon;

            return (
              <div
                key={cat.id}
                className="bg-white rounded-2xl border border-brand-border overflow-hidden skeuo-card-interactive flex flex-col group"
              >
                {/* Image Container with 16:10 aspect ratio and soft well */}
                <div className="relative h-56 overflow-hidden bg-slate-900 border-b border-brand-border/60 shadow-[inset_0_2px_4px_rgba(41,39,37,0.2)]">
                  <img
                    src={cat.image_url || getCategoryFallbackImage(cat.slug)}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-[0.95]"
                    loading="lazy"
                    onError={(e) => handleImageError(e, getCategoryFallbackImage(cat.slug))}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Top Badge with embossed styling */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-brand-text text-xs font-bold skeuo-badge">
                      <Icon className="w-3.5 h-3.5 text-brand-accent" />
                      {visual.badge}
                    </span>
                  </div>

                  {/* Title on Image */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-extrabold text-white leading-snug drop-shadow-sm">
                      {cat.name}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {cat.description}
                  </p>

                  {/* Key items preview tags */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#A69B8D]">
                      Standard Inclusions
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {visual.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-md bg-brand-bg text-brand-text text-xs font-medium border border-brand-border shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_1px_1px_rgba(41,39,37,0.03)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tactile Button */}
                  <div className="pt-2 border-t border-brand-border/60">
                    <Link
                      to={`/products?category=${cat.slug}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl skeuo-btn-accent text-white text-sm font-semibold active:scale-[0.98]"
                    >
                      <span>Explore {cat.name.split(' ')[0]} Products</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
