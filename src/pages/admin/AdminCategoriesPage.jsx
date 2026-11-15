import React, { useState } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  FolderTree, 
  Upload, 
  AlertTriangle, 
  Check, 
  X,
  ExternalLink
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { slugify } from '../../lib/utils';
import { toast } from 'sonner';
import { getCategoryFallbackImage, handleImageError } from '../../lib/imageFallbacks';

export default function AdminCategoriesPage() {
  const { categories, products, refreshCategories, setCategories } = useData();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    image_url: '',
  });

  const openAddModal = () => {
    setEditingCategory(null);
    setFormData({
      name: '',
      slug: '',
      description: '',
      image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (cat) => {
    setEditingCategory(cat);
    setFormData({
      name: cat.name || '',
      slug: cat.slug || '',
      description: cat.description || '',
      image_url: cat.image_url || '',
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error('Category name is required.');
      return;
    }

    setLoading(true);
    try {
      const cleanSlug = formData.slug.trim() || slugify(formData.name);
      const payload = {
        name: formData.name.trim(),
        slug: cleanSlug,
        description: formData.description.trim(),
        image_url: formData.image_url.trim() || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
      };

      if (isSupabaseConfigured) {
        if (editingCategory) {
          const { error } = await supabase
            .from('categories')
            .update(payload)
            .eq('id', editingCategory.id);
          if (error) throw error;
        } else {
          const { error } = await supabase
            .from('categories')
            .insert([payload]);
          if (error) throw error;
        }
        await refreshCategories();
      } else {
        if (editingCategory) {
          setCategories(prev => prev.map(c => c.id === editingCategory.id ? { ...c, ...payload } : c));
        } else {
          setCategories(prev => [...prev, { id: `cat-${Date.now()}`, ...payload }]);
        }
      }

      toast.success(editingCategory ? 'Category updated.' : 'Category added successfully.');
      setIsModalOpen(false);
    } catch (err) {
      toast.error('Error saving category: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteCandidate) return;

    // Check if products depend on this category
    const dependentProducts = products.filter(
      p => p.category_id === deleteCandidate.id || p.category?.slug === deleteCandidate.slug
    );

    if (dependentProducts.length > 0) {
      toast.error(
        `Cannot delete "${deleteCandidate.name}" because ${dependentProducts.length} product(s) are assigned to it. Reassign or delete those products first.`
      );
      setDeleteCandidate(null);
      return;
    }

    setLoading(true);
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase
          .from('categories')
          .delete()
          .eq('id', deleteCandidate.id);
        if (error) throw error;
        await refreshCategories();
      } else {
        setCategories(prev => prev.filter(c => c.id !== deleteCandidate.id));
      }

      toast.success(`Category "${deleteCandidate.name}" deleted.`);
      setDeleteCandidate(null);
    } catch (err) {
      toast.error('Deletion failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-brand-navy">Equipment Categories</h2>
          <p className="text-xs text-brand-muted">
            Manage catalogue departments, descriptions, and cover photos.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-semibold hover:bg-brand-blue shadow-subtle transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Category</span>
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const productCount = products.filter(
            p => p.category_id === cat.id || p.category?.slug === cat.slug
          ).length;

          return (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-brand-border overflow-hidden shadow-subtle hover:shadow-card transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 bg-slate-100 overflow-hidden">
                  <img
                    src={cat.image_url || getCategoryFallbackImage(cat.slug)}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                    onError={(e) => handleImageError(e, getCategoryFallbackImage(cat.slug))}
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[10px] font-bold text-brand-navy border border-brand-border">
                    {productCount} Products
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="text-base font-bold text-brand-navy">
                    {cat.name}
                  </h3>
                  <p className="text-xs font-mono text-slate-400">
                    /{cat.slug}
                  </p>
                  <p className="text-xs text-brand-muted line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="p-4 border-t border-brand-border/60 bg-brand-bg/40 flex items-center justify-between">
                <a
                  href={`/products?category=${cat.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-brand-blue hover:underline inline-flex items-center gap-1"
                >
                  <span>Public View</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditModal(cat)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-brand-navy hover:bg-slate-200"
                    title="Edit Category"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteCandidate(cat)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50"
                    title="Delete Category"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-brand-border space-y-5">
            <div className="flex items-center justify-between border-b border-brand-border pb-3">
              <h3 className="text-base font-bold text-brand-navy">
                {editingCategory ? 'Edit Category' : 'Create New Category'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Electrical Lab Equipment"
                  value={formData.name}
                  onChange={(e) => {
                    const name = e.target.value;
                    setFormData(prev => ({
                      ...prev,
                      name,
                      slug: !editingCategory ? slugify(name) : prev.slug,
                    }));
                  }}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  URL Slug
                </label>
                <input
                  type="text"
                  placeholder="electrical-lab-equipment"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: slugify(e.target.value) })}
                  className="w-full px-3.5 py-2 text-xs font-mono rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue bg-brand-bg text-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  Category Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Summary of equipment included in this trade or category..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-3 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  Cover Image URL
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-brand-border">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-brand-navy text-white hover:bg-brand-blue shadow-subtle disabled:opacity-50"
                >
                  {loading ? 'Saving...' : editingCategory ? 'Update Category' : 'Save Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Warning Modal */}
      {deleteCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-brand-border space-y-4">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-navy">Delete Category?</h3>
              <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                Are you sure you want to delete <span className="font-bold text-brand-navy">"{deleteCandidate.name}"</span>? If any products belong to this category, deletion will be blocked to safeguard data integrity.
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
                disabled={loading}
                onClick={handleDelete}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 shadow-subtle disabled:opacity-50"
              >
                {loading ? 'Checking...' : 'Delete Category'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
