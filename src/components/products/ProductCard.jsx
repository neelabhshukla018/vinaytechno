import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Zap, Eye } from 'lucide-react';
import { DEFAULT_PRODUCT_IMAGE, handleImageError } from '../../lib/imageFallbacks';

export default function ProductCard({ product, onEnquire }) {
  if (!product) return null;

  return (
    <div className="bg-white rounded-2xl border border-brand-border overflow-hidden shadow-subtle hover:shadow-card-hover hover:border-brand-blue/30 transition-all duration-300 flex flex-col group">
      
      {/* Product Image Frame */}
      <div className="relative h-60 bg-slate-100 overflow-hidden">
        <img
          src={product.main_image || DEFAULT_PRODUCT_IMAGE}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
        />
        
        {/* Category Pill */}
        <div className="absolute top-3 left-3">
          <span className="inline-block px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-brand-navy text-[11px] font-bold shadow-sm border border-brand-border/60">
            {product.category_name || product.category?.name || "Equipment"}
          </span>
        </div>

        {product.is_featured && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-blue text-white text-[11px] font-bold shadow-sm">
              <Zap className="w-3 h-3 fill-white" />
              Featured
            </span>
          </div>
        )}

        {/* Quick View overlay link */}
        <Link
          to={`/products/${product.slug}`}
          className="absolute inset-0 bg-brand-navy/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-medium text-xs bg-opacity-40"
          aria-label={`View ${product.name}`}
        >
          <span className="bg-brand-navy px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-md">
            <Eye className="w-4 h-4" /> View Details
          </span>
        </Link>
      </div>

      {/* Product Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {product.subcategory && (
            <span className="text-xs font-semibold text-brand-blue uppercase tracking-wider block mb-1">
              {product.subcategory}
            </span>
          )}
          <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
            <Link to={`/products/${product.slug}`}>
              {product.name}
            </Link>
          </h3>
          <p className="text-xs sm:text-sm text-brand-muted mt-2 line-clamp-2 leading-relaxed">
            {product.short_description || product.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-brand-border/70 flex items-center gap-2">
          <Link
            to={`/products/${product.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-brand-bg text-brand-navy hover:bg-slate-200 text-xs font-semibold transition-colors border border-brand-border"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => {
              if (onEnquire) {
                onEnquire(product);
              } else {
                window.location.href = `/contact?product=${encodeURIComponent(product.name)}&product_id=${product.id}`;
              }
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-brand-navy text-white hover:bg-brand-blue text-xs font-semibold transition-colors shadow-subtle"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Enquire</span>
          </button>
        </div>
      </div>

    </div>
  );
}
