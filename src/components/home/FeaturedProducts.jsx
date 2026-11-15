import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useData } from '../../context/DataContext';
import ProductCard from '../products/ProductCard';

export default function FeaturedProducts({ onEnquire }) {
  const { products, loading } = useData();

  // Filter published & featured products (or fallback to top 6 published)
  const publishedProducts = products.filter(p => p.status === 'published' || !p.status);
  const featured = publishedProducts.filter(p => p.is_featured);
  const displayProducts = (featured.length > 0 ? featured : publishedProducts).slice(0, 6);

  return (
    <section className="py-20 bg-brand-bg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-blue mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Engineered For High Accuracy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
              Featured Laboratory Equipment
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-muted max-w-xl">
              Precision-calibrated test benches, motor trainers, and heavy workshop instruments widely deployed across national training centers.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-brand-border text-brand-navy text-sm font-semibold hover:border-brand-blue hover:text-brand-blue shadow-subtle transition-all"
          >
            <span>Browse All {publishedProducts.length} Items</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl h-96 border border-brand-border animate-pulse p-4" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEnquire={onEnquire}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
