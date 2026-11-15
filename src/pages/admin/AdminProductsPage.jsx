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
          <h2 className="text-xl font-extrabold text-brand-navy">All Equipment Products</h2>
          <p className="text-xs text-brand-muted">
            Manage, publish, edit, and organize laboratory apparatus.
          </p>
        </div>

        <Link
          to="/admin/products/add"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-semibold hover:bg-brand-blue shadow-subtle transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product (2-Min Flow)</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-brand-border shadow-subtle flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search products by title or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border border-brand-border bg-brand-bg font-semibold text-brand-navy focus:outline-none"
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
            className="px-3 py-2 text-xs rounded-xl border border-brand-border bg-brand-bg font-semibold text-brand-navy focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-brand-border shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-brand-bg text-brand-muted uppercase tracking-wider font-semibold border-b border-brand-border">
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
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    {/* Product Name & Photo */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.main_image || DEFAULT_PRODUCT_IMAGE}
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover bg-slate-100 border border-brand-border flex-shrink-0"
                          onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-brand-navy truncate max-w-xs sm:max-w-sm">
                            {item.name}
                          </p>
                          <span className="text-[11px] text-slate-400 font-mono">
                            /{item.slug}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-3.5 text-slate-700 font-medium whitespace-nowrap">
                      {item.category_name || item.category?.name || 'General'}
                    </td>

                    {/* Status Toggle */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(item)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors ${
                          item.status === 'draft'
                            ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                            : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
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
                        className={`p-1.5 rounded-lg border transition-colors ${
                          item.is_featured
                            ? 'bg-blue-50 border-blue-200 text-brand-blue'
                            : 'border-slate-200 text-slate-300 hover:text-slate-500'
                        }`}
                        title="Toggle featured flag"
                      >
                        <Zap className={`w-3.5 h-3.5 ${item.is_featured ? 'fill-brand-blue' : ''}`} />
                      </button>
                    </td>

                    {/* Date */}
                    <td className="px-4 py-3.5 text-slate-500 whitespace-nowrap text-[11px]">
                      {formatDate(item.created_at)}
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          to={`/products/${item.slug}`}
                          target="_blank"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-brand-blue hover:bg-slate-100"
                          title="View on Public Website"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>

                        <Link
                          to={`/admin/products/edit/${item.id}`}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-brand-navy hover:bg-slate-100"
                          title="Edit Product"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setDeleteCandidate(item)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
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
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-brand-border space-y-4">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-navy">Delete Equipment Product?</h3>
              <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                Are you sure you want to delete <span className="font-bold text-brand-navy">"{deleteCandidate.name}"</span>? This will permanently remove the item from the public catalogue and database.
              </p>
            </div>
            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => setDeleteCandidate(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={actionLoading}
                onClick={handleDeleteConfirm}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 shadow-subtle disabled:opacity-50"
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
