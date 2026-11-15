import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Zap, Eye } from 'lucide-react';
import { DEFAULT_PRODUCT_IMAGE, handleImageError } from '../../lib/imageFallbacks';

export default function ProductCard({ product, onEnquire }) {
  if (!product) return null;

  return (
    <div className="bg-white rounded-2xl border border-brand-border overflow-hidden skeuo-card-interactive flex flex-col group">

      {/* Product Image Frame with soft physical well */}
      <div className="relative h-48 sm:h-56 lg:h-60 bg-slate-100 overflow-hidden shadow-[inset_0_2px_4px_rgba(41,39,37,0.06)] border-b border-brand-border/60">
        <img
          src={product.main_image || DEFAULT_PRODUCT_IMAGE}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
        />

        {/* Category Pill with embossed styling */}
        <div className="absolute top-3 left-3">
          <span className="inline-block px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-brand-text text-[11px] font-bold skeuo-badge">
            {product.category_name || product.category?.name || "Equipment"}
          </span>
        </div>

        {product.is_featured && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-accent text-white text-[11px] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_1px_3px_rgba(185,104,64,0.35)]">
              <Zap className="w-3 h-3 fill-white" />
              Featured
            </span>
          </div>
        )}

        {/* Quick View overlay link */}
        <Link
          to={`/products/${product.slug}`}
          className="absolute inset-0 bg-[#292725]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-medium text-xs"
          aria-label={`View ${product.name}`}
        >
          <span className="skeuo-btn-accent text-white px-3.5 py-2 rounded-xl flex items-center gap-1.5">
            <Eye className="w-4 h-4" /> View Details
          </span>
        </Link>
      </div>

      {/* Product Content */}
      <div className="p-4 sm:p-5 lg:p-6 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
        <div>
          {product.subcategory && (
            <span className="text-[11px] sm:text-xs font-semibold text-brand-accent uppercase tracking-wider block mb-1">
              {product.subcategory}
            </span>
          )}
          <h3 className="text-base sm:text-lg font-bold text-brand-text group-hover:text-brand-accent transition-colors line-clamp-2 leading-snug">
            <Link to={`/products/${product.slug}`}>
              {product.name}
            </Link>
          </h3>
          <p className="text-xs sm:text-sm text-brand-muted mt-1.5 sm:mt-2 line-clamp-2 leading-relaxed">
            {product.short_description || product.description}
          </p>
        </div>

        {/* Tactile Action Buttons */}
        <div className="pt-3 sm:pt-4 border-t border-brand-border/70 flex items-center gap-2 sm:gap-2.5">
          <Link
            to={`/products/${product.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl skeuo-btn-light text-xs font-semibold active:scale-[0.98]"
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
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl skeuo-btn-accent text-xs font-semibold active:scale-[0.98]"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Enquire</span>
          </button>
        </div>
      </div>

    </div>
  );
}
