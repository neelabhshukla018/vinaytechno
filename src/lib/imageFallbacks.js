// Centralized high-resolution industrial laboratory fallbacks
export const DEFAULT_PRODUCT_IMAGE = 
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80";

export const DEFAULT_CATEGORY_IMAGES = {
  "electrician-lab-equipment": 
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
  "electrical-lab-equipment": 
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
  "fitter-workshop-equipment": 
    "https://images.unsplash.com/photo-1581092446327-9b52bd1570c2?auto=format&fit=crop&w=1200&q=80"
};

export const DEFAULT_OWNER_IMAGE = 
  "https://aqqcvwemegpvdrnahwgs.supabase.co/storage/v1/object/public/company-assets/company/owner-1794717254284.jpeg";

export const FALLBACK_EXECUTIVE_IMAGE = 
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80";

export function getCategoryFallbackImage(slug) {
  if (!slug) return DEFAULT_PRODUCT_IMAGE;
  return DEFAULT_CATEGORY_IMAGES[slug] || DEFAULT_PRODUCT_IMAGE;
}

export function handleImageError(e, fallback = DEFAULT_PRODUCT_IMAGE) {
  if (e?.currentTarget && e.currentTarget.src !== fallback) {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallback;
  }
}
