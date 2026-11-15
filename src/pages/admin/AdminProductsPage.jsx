import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  ExternalLink, 
  Check, 
  X, 
  Eye, 
  EyeOff, 
  Zap, 
  AlertTriangle,
  Filter
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatDate } from '../../lib/utils';
import { toast } from 'sonner';
import { DEFAULT_PRODUCT_IMAGE, handleImageError } from '../../lib/imageFallbacks';

export default function AdminProductsPage() {
  const { products, categories, refreshProducts, setProducts } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Filter products
  const filtered = products.filter(p => {
    if (categoryFilter !== 'all' && p.category_id !== categoryFilter && p.category?.slug !== categoryFilter) {
      return false;
    }
    if (statusFilter !== 'all' && (p.status || 'published') !== statusFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const inName = p.name?.toLowerCase().includes(q);
      const inDesc = p.description?.toLowerCase().includes(q);
      if (!inName && !inDesc) return false;
    }
    return true;
  });

  // Toggle Publish/Draft status
  const handleToggleStatus = async (product) => {
    const newStatus = product.status === 'draft' ? 'published' : 'draft';
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase
          .from('products')
          .update({ status: newStatus })
          .eq('id', product.id);

        if (error) throw error;
      }

      setProducts(prev => prev.map(p => p.id === product.id ? { ...p, status: newStatus } : p));
      toast.success(`Product ${newStatus === 'published' ? 'published' : 'moved to drafts'}`);
    } catch (err) {
      toast.error('Failed to update status: ' + err.message);
    }
  };

  // Toggle Featured status
  const handleToggleFeatured = async (product) => {
    const newFeatured = !product.is_featured;
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase
          .from('products')
          .update({ is_featured: newFeatured })
          .eq('id', product.id);

        if (error) throw error;
      }

      setProducts(prev => prev.map(p => p.id === product.id ? { ...p, is_featured: newFeatured } : p));
      toast.success(`Product ${newFeatured ? 'marked as featured' : 'unmarked from featured'}`);
    } catch (err) {
      toast.error('Failed to update featured flag: ' + err.message);
    }
  };

  // Delete product
  const handleDeleteConfirm = async () => {
    if (!deleteCandidate) return;
    try {
      setActionLoading(true);
      if (isSupabaseConfigured) {
        const { error } = await supabase
          .from('products')
          .delete()
          .eq('id', deleteCandidate.id);

        if (error) throw error;
      }

      setProducts(prev => prev.filter(p => p.id !== deleteCandidate.id));
      toast.success(`Product "${deleteCandidate.name}" removed successfully.`);
      setDeleteCandidate(null);
    } catch (err) {
      toast.error('Failed to delete product: ' + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header with Title and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-brand-text">All Equipment Products</h2>
          <p className="text-xs text-brand-muted">
            Manage, publish, edit, and organize laboratory apparatus.
          </p>
        </div>

        <Link
          to="/admin/products/add"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl skeuo-btn-accent text-white text-xs font-semibold self-start sm:self-auto active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product (2-Min Flow)</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-brand-border skeuo-card flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-brand-neutral absolute left-3.5 top-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search products by title or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl skeuo-input"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl skeuo-input font-semibold text-brand-text"
          >
            <option value="all">All Categories</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl skeuo-input font-semibold text-brand-text"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Mobile Products Cards List (< 768px) */}
      <div className="block md:hidden space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-brand-border p-8 text-center text-brand-muted text-xs skeuo-card">
            No products found matching your current filters.
          </div>
        ) : (
          filtered.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-2xl border border-brand-border skeuo-card space-y-3">
              <div className="flex items-start gap-3">
                <img
                  src={item.main_image || DEFAULT_PRODUCT_IMAGE}
                  alt={item.name}
                  className="w-14 h-14 rounded-xl object-cover bg-brand-bgSecondary border border-brand-border flex-shrink-0"
                  onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-sm text-brand-text leading-tight">{item.name}</h4>
                  <p className="text-[11px] text-brand-neutral font-mono mt-0.5">/{item.slug}</p>
                  <span className="inline-block mt-1 text-[10px] font-bold text-brand-accent bg-[#F5ECE6] px-2 py-0.5 rounded-md">
                    {item.category_name || item.category?.name || 'General'}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-brand-border/60 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(item)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border skeuo-badge active:scale-95 ${
                      item.status === 'draft'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    }`}
                  >
                    {item.status === 'draft' ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    <span>{item.status === 'draft' ? 'Draft' : 'Published'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(item)}
                    className={`p-1.5 rounded-lg border transition-all active:scale-95 ${
                      item.is_featured
                        ? 'bg-[#F5ECE6] border-[#D4CDC5] text-brand-accent skeuo-badge'
                        : 'border-[#D4CDC5] text-brand-neutral skeuo-btn-light'
                    }`}
                    title="Toggle featured flag"
                  >
                    <Zap className={`w-3.5 h-3.5 ${item.is_featured ? 'fill-brand-accent' : ''}`} />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <Link
                    to={`/products/${item.slug}`}
                    target="_blank"
                    className="p-2 rounded-xl text-brand-muted hover:text-brand-accent skeuo-btn-light active:scale-95"
                    title="View on Public Website"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to={`/admin/products/edit/${item.id}`}
                    className="p-2 rounded-xl text-brand-text hover:text-brand-accent skeuo-btn-light active:scale-95"
                    title="Edit Product"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeleteCandidate(item)}
                    className="p-2 rounded-xl text-rose-500 hover:text-rose-700 skeuo-btn-light active:scale-95"
                    title="Delete Product"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop & Tablet Products Table (>= 768px) */}
      <div className="hidden md:block bg-white rounded-2xl border border-brand-border skeuo-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="skeuo-table-header text-brand-muted uppercase tracking-wider font-semibold border-b border-brand-border">
              <tr>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Featured</th>
                <th className="px-4 py-3.5">Date Added</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-brand-muted text-xs">
                    No products found matching your current filters.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F8F7F4] transition-colors">
                    {/* Product Name & Photo */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.main_image || DEFAULT_PRODUCT_IMAGE}
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover bg-brand-bgSecondary border border-brand-border flex-shrink-0"
                          onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-brand-text truncate max-w-xs sm:max-w-sm">
                            {item.name}
                          </p>
                          <span className="text-[11px] text-brand-neutral font-mono">
                            /{item.slug}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-3.5 text-brand-text font-medium whitespace-nowrap">
                      {item.category_name || item.category?.name || 'General'}
                    </td>

                    {/* Status Toggle */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(item)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border skeuo-badge active:scale-95 transition-all ${
                          item.status === 'draft'
                            ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                            : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                        }`}
                        title="Click to toggle publish status"
                      >
                        {item.status === 'draft' ? (
                          <>
                            <EyeOff className="w-3 h-3" />
                            <span>Draft</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3 h-3" />
                            <span>Published</span>
                          </>
                        )}
                      </button>
                    </td>

                    {/* Featured Toggle */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(item)}
                        className={`p-1.5 rounded-lg border transition-all active:scale-95 ${
                          item.is_featured
                            ? 'bg-[#F5ECE6] border-[#D4CDC5] text-brand-accent skeuo-badge'
                            : 'border-[#D4CDC5] text-brand-neutral hover:text-brand-text skeuo-btn-light'
                        }`}
                        title="Toggle featured flag"
                      >
                        <Zap className={`w-3.5 h-3.5 ${item.is_featured ? 'fill-brand-accent' : ''}`} />
                      </button>
                    </td>

                    {/* Date */}
                    <td className="px-4 py-3.5 text-brand-muted whitespace-nowrap text-[11px]">
                      {formatDate(item.created_at)}
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          to={`/products/${item.slug}`}
                          target="_blank"
                          className="p-1.5 rounded-lg text-brand-muted hover:text-brand-accent skeuo-btn-light active:scale-95"
                          title="View on Public Website"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>

                        <Link
                          to={`/admin/products/edit/${item.id}`}
                          className="p-1.5 rounded-lg text-brand-text hover:text-brand-accent skeuo-btn-light active:scale-95"
                          title="Edit Product"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setDeleteCandidate(item)}
                          className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 skeuo-btn-light active:scale-95"
                          title="Delete Product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 skeuo-modal space-y-4">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center skeuo-icon-well border-rose-200">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-text">Delete Equipment Product?</h3>
              <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                Are you sure you want to delete <span className="font-bold text-brand-text">"{deleteCandidate.name}"</span>? This will permanently remove the item from the public catalogue and database.
              </p>
            </div>
            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => setDeleteCandidate(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold skeuo-btn-light active:scale-95"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={actionLoading}
                onClick={handleDeleteConfirm}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_1px_2px_rgba(225,29,72,0.3)] active:translate-y-[1px] disabled:opacity-50 transition-all"
              >
                {actionLoading ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
