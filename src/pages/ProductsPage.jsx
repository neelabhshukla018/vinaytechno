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
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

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
      <section className="bg-brand-bg border-b border-brand-border py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-2 block">
                Technical Equipment Catalogue
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-text tracking-tight">
                Industrial &amp; Educational Lab Systems
              </h1>
              <p className="mt-2 text-xs sm:text-base text-brand-muted max-w-2xl">
                Explore our comprehensive range of electrician trainers, heavy electrical machinery setups, and mechanical workshop tools.
              </p>
            </div>

            <div className="text-xs sm:text-sm text-brand-muted">
              Showing <span className="font-bold text-brand-text">{filteredProducts.length}</span> verified products
            </div>
          </div>
        </div>
      </section>

      {/* Main Filter & Search Control Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="skeuo-card p-3.5 sm:p-5 rounded-2xl mb-8 space-y-3.5 sm:space-y-4">
          
          {/* Top row: Search input & View toggles */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search equipment by name, trade, or specs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl skeuo-input"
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
            <div className="flex items-center justify-between sm:justify-end gap-2.5 sm:gap-3">
              <div className="relative flex-1 sm:flex-initial">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full sm:w-auto appearance-none pl-3 pr-8 py-2.5 text-xs font-semibold text-brand-text rounded-xl skeuo-input bg-white cursor-pointer"
                >
                  <option value="newest">Sort: Newest First</option>
                  <option value="name-asc">Sort: A to Z</option>
                  <option value="name-desc">Sort: Z to A</option>
                </select>
                <ArrowUpDown className="w-3.5 h-3.5 text-brand-muted absolute right-2.5 top-3.5 pointer-events-none" />
              </div>

              {/* View Toggle */}
              <div className="flex items-center border border-brand-border rounded-xl p-1 bg-brand-bg shadow-[inset_0_1px_2px_rgba(41,39,37,0.06)] flex-shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-all active:scale-95 ${viewMode === 'grid' ? 'skeuo-card shadow-xs text-brand-accent font-bold' : 'text-slate-500 hover:text-brand-text'}`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-all active:scale-95 ${viewMode === 'list' ? 'skeuo-card shadow-xs text-brand-accent font-bold' : 'text-slate-500 hover:text-brand-text'}`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Bottom row: Category Pills */}
          <div className="pt-2 border-t border-brand-border/60">
            <div className="flex items-center justify-between gap-2 mb-2 sm:hidden">
              <span className="text-xs font-bold text-brand-text">Filter Categories</span>
              {(searchQuery || selectedCategory !== 'all' || selectedSubcategory !== 'all') && (
                <button
                  onClick={handleClearFilters}
                  className="text-xs font-semibold text-rose-600 hover:text-rose-700 underline"
                >
                  Clear all
                </button>
              )}
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto pb-1.5 sm:pb-0 sm:flex-wrap">
              <span className="text-xs font-semibold text-brand-muted mr-1 hidden sm:inline">
                Category:
              </span>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedSubcategory('all');
                  setSearchParams({});
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all active:scale-95 flex-shrink-0 ${
                  selectedCategory === 'all'
                    ? 'skeuo-btn-accent text-white'
                    : 'skeuo-btn-light'
                }`}
              >
                All ({products.filter(p => p.status === 'published' || !p.status).length})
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
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all active:scale-95 flex-shrink-0 ${
                      selectedCategory === cat.slug
                        ? 'skeuo-btn-accent text-white'
                        : 'skeuo-btn-light'
                    }`}
                  >
                    {cat.name} ({count})
                  </button>
                );
              })}

              {(searchQuery || selectedCategory !== 'all' || selectedSubcategory !== 'all') && (
                <button
                  onClick={handleClearFilters}
                  className="hidden sm:inline-block ml-auto text-xs font-semibold text-rose-600 hover:text-rose-700 underline whitespace-nowrap"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </div>

          {/* Subcategory Pills if any */}
          {availableSubcategories.length > 0 && (
            <div className="flex items-center gap-1.5 pt-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap border-t border-brand-border/40">
              <span className="text-[11px] font-semibold text-slate-400 mr-1 uppercase tracking-wider flex-shrink-0">
                Subcategory:
              </span>
              <button
                onClick={() => setSelectedSubcategory('all')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-all active:scale-95 flex-shrink-0 ${
                  selectedSubcategory === 'all'
                    ? 'skeuo-btn-accent'
                    : 'skeuo-btn-light'
                }`}
              >
                All
              </button>
              {availableSubcategories.map((sub, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedSubcategory(sub)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-all active:scale-95 flex-shrink-0 ${
                    selectedSubcategory === sub
                      ? 'skeuo-btn-accent'
                      : 'skeuo-btn-light'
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="skeuo-card h-96 animate-pulse" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="skeuo-card rounded-3xl p-8 sm:p-12 text-center max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full skeuo-icon-well flex items-center justify-center mx-auto">
              <PackageX className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-brand-text">No Matching Equipment Found</h3>
            <p className="text-sm text-brand-muted">
              We couldn't find any products matching your current filters. Try loosening your search terms or view our complete catalogue.
            </p>
            <div className="pt-2">
              <button
                onClick={handleClearFilters}
                className="px-5 py-2.5 rounded-xl skeuo-btn-accent text-xs font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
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
                className="skeuo-card-interactive p-4 sm:p-5 rounded-2xl flex flex-col md:flex-row items-stretch md:items-center gap-4 sm:gap-6"
              >
                <div className="w-full md:w-56 h-48 sm:h-56 md:h-48 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0 shadow-[inset_0_2px_4px_rgba(41,39,37,0.06)]">
                  <img
                    src={product.main_image || DEFAULT_PRODUCT_IMAGE}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="skeuo-badge text-xs font-bold text-brand-accent uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-block">
                      {product.category_name || product.category?.name}
                    </span>
                    {product.subcategory && (
                      <span className="text-xs text-slate-400">• {product.subcategory}</span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-brand-text hover:text-brand-accent transition-colors">
                    <Link to={`/products/${product.slug}`}>{product.name}</Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-muted line-clamp-2">
                    {product.short_description || product.description}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 sm:gap-3 w-full md:w-44 flex-shrink-0">
                  <Link
                    to={`/products/${product.slug}`}
                    className="flex-1 py-2.5 px-4 rounded-xl skeuo-btn-light text-xs font-semibold text-center min-h-[44px] flex items-center justify-center"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => handleEnquire(product)}
                    className="flex-1 py-2.5 px-4 rounded-xl skeuo-btn-accent text-xs font-semibold text-center flex items-center justify-center gap-1.5 min-h-[44px]"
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
          <div className="text-center mt-10 sm:mt-12">
            <button
              onClick={() => setItemsToShow(prev => prev + 6)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl skeuo-btn-light font-semibold text-sm transition-all"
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
