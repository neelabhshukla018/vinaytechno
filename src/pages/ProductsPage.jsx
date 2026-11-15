import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  X, 
  LayoutGrid, 
  List, 
  ChevronDown, 
  ArrowUpDown, 
  Sparkles,
  PackageX,
  MessageSquare
} from 'lucide-react';
import { useData } from '../context/DataContext';
import ProductCard from '../components/products/ProductCard';
import EnquiryModal from '../components/products/EnquiryModal';
import { DEFAULT_PRODUCT_IMAGE, handleImageError } from '../lib/imageFallbacks';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, categories, loading } = useData();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedSubcategory, setSelectedSubcategory] = useState(searchParams.get('sub') || 'all');
  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'name-asc', 'name-desc'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [itemsToShow, setItemsToShow] = useState(9);

  // Enquiry Modal state
  const [selectedProductForEnquiry, setSelectedProductForEnquiry] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Synchronize category param from URL
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
      setSelectedSubcategory('all');
    }
  }, [searchParams]);

  // Derive available subcategories based on selected category
  const currentCategoryObj = categories.find(c => c.slug === selectedCategory);
  const availableSubcategories = useMemo(() => {
    if (selectedCategory === 'all') {
      const subs = new Set();
      products.forEach(p => {
        if (p.subcategory) subs.add(p.subcategory);
      });
      return Array.from(subs);
    }
    const subs = new Set();
    products
      .filter(p => p.category_id === currentCategoryObj?.id || p.category?.slug === selectedCategory)
      .forEach(p => {
        if (p.subcategory) subs.add(p.subcategory);
      });
    return Array.from(subs);
  }, [selectedCategory, currentCategoryObj, products]);

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return products.filter(item => {
      // Must be published
      if (item.status && item.status !== 'published') return false;

      // Category filter
      if (selectedCategory !== 'all') {
        const matchesCategory = 
          item.category_id === currentCategoryObj?.id || 
          item.category?.slug === selectedCategory ||
          item.category_slug === selectedCategory;
        if (!matchesCategory) return false;
      }

      // Subcategory filter
      if (selectedSubcategory !== 'all') {
        if (item.subcategory !== selectedSubcategory) return false;
      }

      // Search query (name, short_description, subcategory, features)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const inName = item.name?.toLowerCase().includes(query);
        const inDesc = item.description?.toLowerCase().includes(query) || item.short_description?.toLowerCase().includes(query);
        const inSub = item.subcategory?.toLowerCase().includes(query);
        const inCat = (item.category_name || item.category?.name || '')?.toLowerCase().includes(query);
        if (!inName && !inDesc && !inSub && !inCat) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'name-desc') {
        return b.name.localeCompare(a.name);
      }
      // default: newest first
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });
  }, [products, selectedCategory, selectedSubcategory, searchQuery, sortBy, currentCategoryObj]);

  const displayedProducts = filteredProducts.slice(0, itemsToShow);
  const hasMore = itemsToShow < filteredProducts.length;

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedSubcategory('all');
    setSortBy('newest');
    setSearchParams({});
  };

  const handleEnquire = (prod) => {
    setSelectedProductForEnquiry(prod);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-brand-bg min-h-screen pb-24">
      {/* Page Title Banner */}
      <section className="bg-white border-b border-brand-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-blue mb-2 block">
                Technical Equipment Catalogue
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Industrial &amp; Educational Lab Systems
              </h1>
              <p className="mt-2 text-sm sm:text-base text-brand-muted max-w-2xl">
                Explore our comprehensive range of electrician trainers, heavy electrical machinery setups, and mechanical workshop tools.
              </p>
            </div>

            <div className="text-sm text-brand-muted">
              Showing <span className="font-bold text-brand-navy">{filteredProducts.length}</span> verified products
            </div>
          </div>
        </div>
      </section>

      {/* Main Filter & Search Control Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-brand-border shadow-subtle mb-8 space-y-4">
          
          {/* Top row: Search input & View toggles */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search equipment by name, trade, or specs (e.g. motor, multimeter, vice)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sorting & Grid/List switches */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2.5 text-xs font-semibold text-brand-navy bg-brand-bg rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                >
                  <option value="newest">Sort: Newest First</option>
                  <option value="name-asc">Sort: A to Z</option>
                  <option value="name-desc">Sort: Z to A</option>
                </select>
                <ArrowUpDown className="w-3.5 h-3.5 text-brand-muted absolute right-2.5 top-3.5 pointer-events-none" />
              </div>

              {/* View Toggle */}
              <div className="flex items-center border border-brand-border rounded-xl p-1 bg-brand-bg">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white shadow-xs text-brand-blue' : 'text-slate-500 hover:text-brand-navy'}`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white shadow-xs text-brand-blue' : 'text-slate-500 hover:text-brand-navy'}`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Bottom row: Category Pills */}
          <div className="pt-2 border-t border-brand-border/60 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-brand-muted mr-1">
              Category:
            </span>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSubcategory('all');
                setSearchParams({});
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-brand-navy text-white'
                  : 'bg-brand-bg text-brand-navy hover:bg-slate-200'
              }`}
            >
              All Categories ({products.filter(p => p.status === 'published' || !p.status).length})
            </button>

            {categories.map((cat) => {
              const count = products.filter(
                p => (p.status === 'published' || !p.status) && (p.category_id === cat.id || p.category?.slug === cat.slug)
              ).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.slug);
                    setSelectedSubcategory('all');
                    setSearchParams({ category: cat.slug });
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    selectedCategory === cat.slug
                      ? 'bg-brand-navy text-white'
                      : 'bg-brand-bg text-brand-navy hover:bg-slate-200'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}

            {(searchQuery || selectedCategory !== 'all' || selectedSubcategory !== 'all') && (
              <button
                onClick={handleClearFilters}
                className="ml-auto text-xs font-semibold text-rose-600 hover:text-rose-700 underline"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Subcategory Pills if any */}
          {availableSubcategories.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-2">
              <span className="text-[11px] font-semibold text-slate-400 mr-1 uppercase tracking-wider">
                Subcategory:
              </span>
              <button
                onClick={() => setSelectedSubcategory('all')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                  selectedSubcategory === 'all'
                    ? 'bg-brand-blue text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All
              </button>
              {availableSubcategories.map((sub, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedSubcategory(sub)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    selectedSubcategory === sub
                      ? 'bg-brand-blue text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Cards Container */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl h-96 border border-brand-border animate-pulse" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-brand-border p-12 text-center max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <PackageX className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-brand-navy">No Matching Equipment Found</h3>
            <p className="text-sm text-brand-muted">
              We couldn't find any products matching your current filters. Try loosening your search terms or view our complete catalogue.
            </p>
            <div className="pt-2">
              <button
                onClick={handleClearFilters}
                className="px-5 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-semibold hover:bg-brand-blue transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEnquire={handleEnquire}
              />
            ))}
          </div>
        ) : (
          /* List View */
          <div className="space-y-4">
            {displayedProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-brand-border p-5 shadow-subtle hover:shadow-card flex flex-col md:flex-row items-center gap-6 transition-all"
              >
                <div className="w-full md:w-56 h-48 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={product.main_image || DEFAULT_PRODUCT_IMAGE}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">
                      {product.category_name || product.category?.name}
                    </span>
                    {product.subcategory && (
                      <span className="text-xs text-slate-400">• {product.subcategory}</span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy hover:text-brand-blue transition-colors">
                    <Link to={`/products/${product.slug}`}>{product.name}</Link>
                  </h3>
                  <p className="text-sm text-brand-muted line-clamp-2">
                    {product.short_description || product.description}
                  </p>
                </div>
                <div className="flex flex-row md:flex-col gap-3 w-full md:w-44 flex-shrink-0">
                  <Link
                    to={`/products/${product.slug}`}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-brand-bg text-brand-navy hover:bg-slate-200 text-xs font-semibold text-center border border-brand-border"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => handleEnquire(product)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-brand-navy text-white hover:bg-brand-blue text-xs font-semibold text-center shadow-subtle flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Enquire</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Load More Pagination */}
        {hasMore && (
          <div className="text-center mt-12">
            <button
              onClick={() => setItemsToShow(prev => prev + 6)}
              className="px-8 py-3.5 rounded-xl bg-white border border-brand-border text-brand-navy font-semibold text-sm hover:border-brand-blue hover:text-brand-blue shadow-subtle transition-all"
            >
              Load More Equipment ({filteredProducts.length - itemsToShow} remaining)
            </button>
          </div>
        )}

      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        product={selectedProductForEnquiry}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
