import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2, 
  MessageSquare, 
  ArrowLeft, 
  FileText, 
  Truck, 
  Cpu, 
  Zap, 
  Building2,
  Share2,
  Check
} from 'lucide-react';
import { useData } from '../context/DataContext';
import ProductCard from '../components/products/ProductCard';
import EnquiryModal from '../components/products/EnquiryModal';
import { toast } from 'sonner';
import { DEFAULT_PRODUCT_IMAGE, handleImageError } from '../lib/imageFallbacks';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { products, categories, loading } = useData();

  const product = products.find(p => p.slug === slug);
  const [activeImage, setActiveImage] = useState('');
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Normalize gallery images whether strings or Supabase image objects
  const rawImages = product?.images && product.images.length > 0
    ? product.images
    : (product?.main_image ? [product.main_image] : [DEFAULT_PRODUCT_IMAGE]);

  const gallery = rawImages
    .map(img => (typeof img === 'string' ? img : img?.image_url))
    .filter(Boolean);

  useEffect(() => {
    if (product) {
      const firstImg = product.main_image || gallery[0] || DEFAULT_PRODUCT_IMAGE;
      setActiveImage(typeof firstImg === 'string' ? firstImg : firstImg?.image_url || DEFAULT_PRODUCT_IMAGE);
      window.scrollTo(0, 0);
    }
  }, [product, slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-12 h-12 border-4 border-brand-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-brand-muted text-sm">Loading equipment specifications...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="text-2xl font-bold text-brand-text">Equipment Not Found</h2>
        <p className="text-brand-muted text-sm">
          The requested product may have been archived or moved.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-accent text-white text-xs font-semibold hover:bg-brand-accentHover transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Catalogue</span>
        </Link>
      </div>
    );
  }

  // Specifications array
  const specs = Array.isArray(product.specifications) ? product.specifications : [];

  // Features array
  const features = Array.isArray(product.features) ? product.features : [];

  // Related products from same category
  const relatedProducts = products
    .filter(p => p.id !== product.id && p.category_id === product.category_id && (p.status === 'published' || !p.status))
    .slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    toast.success('Product link copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-brand-bg min-h-screen pb-24">
      
      {/* Breadcrumb Bar */}
      <div className="bg-brand-bg border-b border-brand-border py-3 sm:py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 sm:gap-2 text-xs text-brand-muted overflow-x-auto whitespace-nowrap scrollbar-none py-0.5">
            <Link to="/" className="hover:text-brand-accent transition-colors flex-shrink-0">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <Link to="/products" className="hover:text-brand-accent transition-colors flex-shrink-0">Products</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <Link
              to={`/products?category=${product.category?.slug || product.category_slug || ''}`}
              className="hover:text-brand-accent transition-colors flex-shrink-0"
            >
              {product.category_name || product.category?.name || "Equipment"}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <span className="text-brand-text font-semibold truncate max-w-[140px] xs:max-w-[180px] sm:max-w-xs flex-shrink-0">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Product Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="skeuo-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left Column: Image Gallery */}
            <div className="lg:col-span-6 space-y-4">
              
              {/* Primary Active Image */}
              <div className="relative h-[260px] xs:h-[320px] sm:h-[400px] lg:h-[440px] rounded-xl sm:rounded-2xl bg-white border border-brand-border overflow-hidden flex items-center justify-center p-3 sm:p-4 shadow-[inset_0_2px_4px_rgba(41,39,37,0.06)]">
                <img
                  src={activeImage || product.main_image || DEFAULT_PRODUCT_IMAGE}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain transition-all duration-300"
                  onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                />
                
                {product.is_featured && (
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                    <span className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full skeuo-btn-accent text-[11px] sm:text-xs font-bold pointer-events-none">
                      <Zap className="w-3 h-3 fill-white" />
                      Featured Equipment
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnails Row */}
              {gallery.length > 1 && (
                <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-thin">
                  {gallery.map((imgUrl, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg sm:rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all active:scale-95 shadow-subtle ${
                        activeImage === imgUrl ? 'border-brand-accent ring-2 ring-brand-accent/20' : 'border-brand-border hover:border-[#A69B8D]'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Assurance strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-3 sm:pt-4">
                <div className="p-3 rounded-xl skeuo-well flex items-center gap-2 text-xs text-brand-text">
                  <ShieldCheck className="w-4 h-4 text-brand-accent flex-shrink-0" />
                  <span className="font-semibold">ISO 9001:2015 Tested</span>
                </div>
                <div className="p-3 rounded-xl skeuo-well flex items-center gap-2 text-xs text-brand-text">
                  <Truck className="w-4 h-4 text-brand-accent flex-shrink-0" />
                  <span className="font-semibold">Transit Safe Packaging</span>
                </div>
              </div>

            </div>

            {/* Right Column: Information & Enquire Form CTA */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                
                {/* Category & Subcategory tags */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="skeuo-badge px-3 py-1 rounded-full text-brand-accent text-xs font-bold uppercase tracking-wider">
                      {product.category_name || product.category?.name || "Equipment"}
                    </span>
                    {product.subcategory && (
                      <span className="skeuo-badge px-3 py-1 rounded-full text-brand-text text-xs font-semibold">
                        {product.subcategory}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={handleCopyLink}
                    className="p-2 rounded-xl skeuo-btn-light active:scale-95 text-slate-500"
                    title="Share product link"
                  >
                    {copied ? <Check className="w-4 h-4 text-brand-accent" /> : <Share2 className="w-4 h-4" />}
                  </button>
                </div>

                {/* Product Name */}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-text tracking-tight leading-tight">
                  {product.name}
                </h1>

                {/* Short Overview */}
                <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                  {product.short_description || product.description}
                </p>

                {/* Primary Enquiry Action Card */}
                <div className="p-4 sm:p-6 rounded-2xl skeuo-well space-y-4 mt-4 sm:mt-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-muted block">
                        Procurement Mode
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-brand-text">
                        Commercial &amp; Tender Quotation
                      </span>
                    </div>
                    <span className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-[#F5ECE6] text-[#8C4726] font-bold text-xs shadow-xs border border-[#D4CDC5]">
                      Available on GeM
                    </span>
                  </div>

                  <p className="text-xs text-brand-muted">
                    We supply directly to educational institutions, polytechnics, and government contractors. Request an itemized proforma invoice or technical compliance sheet.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsEnquiryOpen(true)}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl skeuo-btn-accent text-sm font-semibold active:scale-[0.98] min-h-[44px]"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Request Proforma Quotation</span>
                    </button>
                    
                    <a
                      href={`https://wa.me/918707486915?text=${encodeURIComponent(`Hello SS Technology, I am interested in quotation for: ${product.name}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 shadow-md shadow-emerald-700/20 border-t border-white/20 active:translate-y-[1px] active:scale-[0.98] transition-all min-h-[44px]"
                    >
                      <span>WhatsApp Inquiry</span>
                    </a>
                  </div>
                </div>

                {/* Features List */}
                {features.length > 0 && (
                  <div className="pt-4 space-y-3">
                    <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-text">
                      Key Highlights &amp; Safety Features
                    </h3>
                    <ul className="grid grid-cols-1 gap-2.5">
                      {features.map((feat, index) => (
                        <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 p-2.5 rounded-xl skeuo-badge">
                          <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>
            </div>

          </div>

          {/* Full Description & Specifications Section */}
          <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-brand-border space-y-8 sm:space-y-10">
            
            {/* Description Tab */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-brand-text mb-3 sm:mb-4">
                Detailed Product Description
              </h3>
              <div className="prose max-w-none text-brand-muted text-sm sm:text-base leading-relaxed space-y-4">
                <p>{product.description}</p>
              </div>
            </div>

            {/* Technical Specifications Table */}
            {specs.length > 0 && (
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-brand-text mb-3 sm:mb-4">
                  Technical Specifications
                </h3>
                <div className="skeuo-card overflow-x-auto rounded-xl sm:rounded-2xl">
                  <table className="w-full text-left text-xs sm:text-sm min-w-[340px] sm:min-w-[480px]">
                    <thead className="skeuo-table-header uppercase tracking-wider text-[10px] sm:text-[11px]">
                      <tr>
                        <th className="px-4 sm:px-6 py-3 sm:py-3.5 w-1/3">Parameter</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-3.5">Standard Specification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border bg-white">
                      {specs.map((spec, index) => (
                        <tr key={index} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 sm:px-6 py-2.5 sm:py-3 font-semibold text-brand-text">
                            {spec.label || spec.name}
                          </td>
                          <td className="px-4 sm:px-6 py-2.5 sm:py-3 text-slate-700 font-mono text-xs sm:text-sm">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 sm:mt-16 space-y-6 sm:space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-accent block">
                  Complementary Lab Equipment
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-brand-text">
                  Related Equipment in this Category
                </h3>
              </div>
              <Link
                to={`/products?category=${product.category?.slug || ''}`}
                className="text-xs font-bold text-brand-accent hover:underline self-start sm:self-auto"
              >
                View Category &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onEnquire={() => {
                    navigate(`/products/${rel.slug}`);
                  }}
                />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        product={product}
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </div>
  );
}
