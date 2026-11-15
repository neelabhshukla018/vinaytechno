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
        <div className="w-12 h-12 border-4 border-brand-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-brand-muted text-sm">Loading equipment specifications...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="text-2xl font-bold text-brand-navy">Equipment Not Found</h2>
        <p className="text-brand-muted text-sm">
          The requested product may have been archived or moved.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-semibold hover:bg-brand-blue transition-colors"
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
      <div className="bg-white border-b border-brand-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-brand-muted">
            <Link to="/" className="hover:text-brand-blue transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/products" className="hover:text-brand-blue transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              to={`/products?category=${product.category?.slug || product.category_slug || ''}`}
              className="hover:text-brand-blue transition-colors"
            >
              {product.category_name || product.category?.name || "Equipment"}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-brand-navy font-semibold truncate max-w-[200px] sm:max-w-xs">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Product Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-white rounded-3xl border border-brand-border shadow-card p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Image Gallery */}
            <div className="lg:col-span-6 space-y-4">
              
              {/* Primary Active Image */}
              <div className="relative h-[360px] sm:h-[440px] rounded-2xl bg-slate-50 border border-brand-border overflow-hidden flex items-center justify-center p-4">
                <img
                  src={activeImage || product.main_image || DEFAULT_PRODUCT_IMAGE}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain transition-all duration-300"
                  onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                />
                
                {product.is_featured && (
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-blue text-white text-xs font-bold shadow-sm">
                      <Zap className="w-3 h-3 fill-white" />
                      Featured Equipment
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnails Row */}
              {gallery.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {gallery.map((imgUrl, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                        activeImage === imgUrl ? 'border-brand-blue ring-2 ring-brand-blue/20' : 'border-brand-border hover:border-slate-400'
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
              <div className="grid grid-cols-2 gap-3 pt-4">
                <div className="p-3 rounded-xl bg-brand-bg border border-brand-border flex items-center gap-2 text-xs text-brand-navy">
                  <ShieldCheck className="w-4 h-4 text-brand-blue flex-shrink-0" />
                  <span className="font-semibold">ISO 9001:2015 Tested</span>
                </div>
                <div className="p-3 rounded-xl bg-brand-bg border border-brand-border flex items-center gap-2 text-xs text-brand-navy">
                  <Truck className="w-4 h-4 text-brand-blue flex-shrink-0" />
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
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider">
                      {product.category_name || product.category?.name || "Equipment"}
                    </span>
                    {product.subcategory && (
                      <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                        {product.subcategory}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={handleCopyLink}
                    className="p-2 rounded-xl text-slate-400 hover:text-brand-navy hover:bg-slate-100 transition-colors"
                    title="Share product link"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                  </button>
                </div>

                {/* Product Name */}
                <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight leading-tight">
                  {product.name}
                </h1>

                {/* Short Overview */}
                <p className="text-base text-brand-muted leading-relaxed">
                  {product.short_description || product.description}
                </p>

                {/* Primary Enquiry Action Card */}
                <div className="p-6 rounded-2xl bg-brand-bg border border-brand-border space-y-4 mt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                        Procurement Mode
                      </span>
                      <span className="text-base font-extrabold text-brand-navy">
                        Commercial &amp; Tender Quotation
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 font-bold text-xs">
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
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-brand-navy text-white text-sm font-semibold hover:bg-brand-blue shadow-card transition-all active:scale-[0.98]"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Request Proforma Quotation</span>
                    </button>
                    
                    <a
                      href={`https://wa.me/918707486915?text=${encodeURIComponent(`Hello SS Technology, I am interested in quotation for: ${product.name}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-subtle"
                    >
                      <span>WhatsApp Inquiry</span>
                    </a>
                  </div>
                </div>

                {/* Features List */}
                {features.length > 0 && (
                  <div className="pt-4 space-y-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-brand-navy">
                      Key Highlights &amp; Safety Features
                    </h3>
                    <ul className="grid grid-cols-1 gap-2.5">
                      {features.map((feat, index) => (
                        <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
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
          <div className="mt-14 pt-10 border-t border-brand-border space-y-10">
            
            {/* Description Tab */}
            <div>
              <h3 className="text-xl font-bold text-brand-navy mb-4">
                Detailed Product Description
              </h3>
              <div className="prose max-w-none text-brand-muted text-sm sm:text-base leading-relaxed space-y-4">
                <p>{product.description}</p>
              </div>
            </div>

            {/* Technical Specifications Table */}
            {specs.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-brand-navy mb-4">
                  Technical Specifications
                </h3>
                <div className="border border-brand-border rounded-2xl overflow-hidden shadow-subtle">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-brand-bg text-brand-navy font-bold uppercase tracking-wider text-[11px] border-b border-brand-border">
                      <tr>
                        <th className="px-6 py-3.5 w-1/3">Parameter</th>
                        <th className="px-6 py-3.5">Standard Specification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border bg-white">
                      {specs.map((spec, index) => (
                        <tr key={index} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-3 font-semibold text-brand-navy">
                            {spec.label || spec.name}
                          </td>
                          <td className="px-6 py-3 text-slate-700 font-mono text-xs sm:text-sm">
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
          <div className="mt-16 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-blue block">
                  Complementary Lab Equipment
                </span>
                <h3 className="text-2xl font-extrabold text-brand-navy">
                  Related Equipment in this Category
                </h3>
              </div>
              <Link
                to={`/products?category=${product.category?.slug || ''}`}
                className="text-xs font-bold text-brand-blue hover:underline"
              >
                View Category &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
