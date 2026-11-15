import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Upload, 
  Plus, 
  Trash2, 
  Check, 
  Image as ImageIcon, 
  Sparkles, 
  Zap, 
  Save, 
  Eye, 
  X,
  Star
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { slugify } from '../../lib/utils';
import { toast } from 'sonner';
import { DEFAULT_PRODUCT_IMAGE, handleImageError } from '../../lib/imageFallbacks';

export default function AdminProductFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const { categories, products, refreshProducts, setProducts } = useData();

  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    category_id: categories[0]?.id || '',
    subcategory: '',
    short_description: '',
    description: '',
    main_image: '',
    images: [],
    specifications: [
      { label: 'Supply Voltage', value: '230V AC ± 10%, 50Hz' },
      { label: 'Construction', value: 'Powder-coated CRCA Sheet Steel' },
    ],
    features: [
      'Modular industrial training system conforming to standard norms',
      'Integrated electrical protection and safety terminals',
    ],
    is_featured: false,
    status: 'published',
  });

  // Populate data in edit mode
  useEffect(() => {
    if (isEditMode) {
      const existing = products.find(p => p.id === id);
      if (existing) {
        setFormData({
          name: existing.name || '',
          slug: existing.slug || '',
          category_id: existing.category_id || categories[0]?.id || '',
          subcategory: existing.subcategory || '',
          short_description: existing.short_description || '',
          description: existing.description || '',
          main_image: existing.main_image || '',
          images: existing.images || (existing.main_image ? [existing.main_image] : []),
          specifications: Array.isArray(existing.specifications) && existing.specifications.length > 0
            ? existing.specifications
            : [{ label: '', value: '' }],
          features: Array.isArray(existing.features) && existing.features.length > 0
            ? existing.features
            : [''],
          is_featured: Boolean(existing.is_featured),
          status: existing.status || 'published',
        });
      }
    } else if (categories.length > 0 && !formData.category_id) {
      setFormData(prev => ({ ...prev, category_id: categories[0].id }));
    }
  }, [id, isEditMode, products, categories]);

  // Handle name change and auto-generate slug
  const handleNameChange = (e) => {
    const val = e.target.value;
    setFormData(prev => ({
      ...prev,
      name: val,
      // Only auto-update slug if not manually customized or in add mode
      slug: !isEditMode ? slugify(val) : prev.slug,
    }));
  };

  // Image Upload Handler (Supabase Storage + preview fallback)
  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setUploadingImage(true);
    try {
      const uploadedUrls = [];

      for (const file of files) {
        if (!file.type.startsWith('image/')) {
          toast.error(`${file.name} is not an image file.`);
          continue;
        }

        if (file.size > 5 * 1024 * 1024) {
          toast.error(`${file.name} exceeds 5MB size limit.`);
          continue;
        }

        if (isSupabaseConfigured) {
          const fileExt = file.name.split('.').pop();
          const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
          const filePath = `products/${fileName}`;

          const { error: uploadError } = await supabase.storage
            .from('products')
            .upload(filePath, file, { cacheControl: '3600', upsert: false });

          if (uploadError) {
            console.error('Storage upload error:', uploadError);
            throw uploadError;
          }

          const { data: { publicUrl } } = supabase.storage
            .from('products')
            .getPublicUrl(filePath);

          uploadedUrls.push(publicUrl);
        } else {
          // Preview fallback: Object URL
          const localUrl = URL.createObjectURL(file);
          uploadedUrls.push(localUrl);
        }
      }

      if (uploadedUrls.length > 0) {
        setFormData(prev => {
          const newImages = [...prev.images, ...uploadedUrls];
          return {
            ...prev,
            images: newImages,
            main_image: prev.main_image || newImages[0],
          };
        });
        toast.success(`Uploaded ${uploadedUrls.length} image(s)`);
      }
    } catch (err) {
      toast.error('Image upload failed: ' + err.message);
    } finally {
      setUploadingImage(false);
    }
  };

  // Add Direct Image URL
  const [directUrlInput, setDirectUrlInput] = useState('');
  const handleAddDirectUrl = () => {
    if (!directUrlInput.trim()) return;
    setFormData(prev => {
      const newImages = [...prev.images, directUrlInput.trim()];
      return {
        ...prev,
        images: newImages,
        main_image: prev.main_image || directUrlInput.trim(),
      };
    });
    setDirectUrlInput('');
    toast.success('Image URL added to gallery');
  };

  const handleRemoveImage = (indexToRemove) => {
    setFormData(prev => {
      const newImages = prev.images.filter((_, idx) => idx !== indexToRemove);
      let newMain = prev.main_image;
      if (prev.main_image === prev.images[indexToRemove]) {
        newMain = newImages[0] || '';
      }
      return {
        ...prev,
        images: newImages,
        main_image: newMain,
      };
    });
  };

  const handleSetPrimaryImage = (imgUrl) => {
    setFormData(prev => ({ ...prev, main_image: imgUrl }));
    toast.success('Set as primary cover image');
  };

  // Specs helper
  const handleSpecChange = (index, field, value) => {
    const updated = [...formData.specifications];
    updated[index][field] = value;
    setFormData(prev => ({ ...prev, specifications: updated }));
  };

  const handleAddSpec = () => {
    setFormData(prev => ({
      ...prev,
      specifications: [...prev.specifications, { label: '', value: '' }]
    }));
  };

  const handleRemoveSpec = (index) => {
    setFormData(prev => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== index)
    }));
  };

  // Features helper
  const handleFeatureChange = (index, value) => {
    const updated = [...formData.features];
    updated[index] = value;
    setFormData(prev => ({ ...prev, features: updated }));
  };

  const handleAddFeature = () => {
    setFormData(prev => ({
      ...prev,
      features: [...prev.features, '']
    }));
  };

  const handleRemoveFeature = (index) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  // Form Submit
  const handleSubmit = async (targetStatus) => {
    if (!formData.name.trim()) {
      toast.error('Please enter the product name.');
      return;
    }

    if (!formData.category_id) {
      toast.error('Please select an equipment category.');
      return;
    }

    setLoading(true);
    try {
      const cleanSlug = formData.slug.trim() || slugify(formData.name);
      const cleanMainImage = formData.main_image || formData.images[0] || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80';
      const cleanSpecs = formData.specifications.filter(s => s.label.trim() && s.value.trim());
      const cleanFeatures = formData.features.filter(f => f.trim());

      const productPayload = {
        name: formData.name.trim(),
        slug: cleanSlug,
        category_id: formData.category_id,
        subcategory: formData.subcategory.trim() || null,
        short_description: formData.short_description.trim() || null,
        description: formData.description.trim() || formData.name.trim(),
        specifications: cleanSpecs,
        features: cleanFeatures,
        main_image: cleanMainImage,
        is_featured: formData.is_featured,
        status: targetStatus || formData.status,
      };

      if (isSupabaseConfigured) {
        if (isEditMode) {
          const { error } = await supabase
            .from('products')
            .update(productPayload)
            .eq('id', id);

          if (error) throw error;
        } else {
          const { data: newProd, error } = await supabase
            .from('products')
            .insert([productPayload])
            .select()
            .single();

          if (error) throw error;

          // Insert images to product_images table
          if (formData.images.length > 0 && newProd?.id) {
            const imgInserts = formData.images.map((url, i) => ({
              product_id: newProd.id,
              image_url: url,
              display_order: i,
            }));
            await supabase.from('product_images').insert(imgInserts);
          }
        }

        await refreshProducts();
      } else {
        // Local state update for preview
        const selectedCat = categories.find(c => c.id === formData.category_id);
        const updatedItem = {
          id: isEditMode ? id : `p-${Date.now()}`,
          ...productPayload,
          category_name: selectedCat?.name || 'Equipment',
          images: formData.images.length > 0 ? formData.images : [cleanMainImage],
          created_at: new Date().toISOString(),
        };

        if (isEditMode) {
          setProducts(prev => prev.map(p => p.id === id ? updatedItem : p));
        } else {
          setProducts(prev => [updatedItem, ...prev]);
        }
      }

      toast.success(
        isEditMode
          ? 'Product updated successfully!'
          : `Product "${formData.name}" published successfully in under two minutes!`
      );
      navigate('/admin/products');
    } catch (err) {
      toast.error('Failed to save product: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/admin/products"
            className="p-2 rounded-xl text-slate-500 hover:text-brand-navy hover:bg-white border border-brand-border transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h2 className="text-xl font-extrabold text-brand-navy">
              {isEditMode ? 'Edit Product' : 'Quick Add Product (Under 2 Minutes)'}
            </h2>
            <p className="text-xs text-brand-muted">
              {isEditMode ? 'Update equipment details & specifications.' : 'Fill in the 5 simple steps below to publish instantly.'}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={() => handleSubmit('draft')}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-brand-border text-brand-navy hover:bg-slate-50 transition-colors shadow-subtle disabled:opacity-50"
          >
            Save as Draft
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => handleSubmit('published')}
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-brand-navy text-white hover:bg-brand-blue shadow-subtle transition-colors flex items-center gap-1.5 disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isEditMode ? 'Save Changes' : 'Publish Product'}</span>
          </button>
        </div>
      </div>

      <div className="space-y-6">
        
        {/* STEP 1 & 2: Name, Category, Subcategory */}
        <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-subtle space-y-5">
          <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
            <span className="w-6 h-6 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center font-bold text-xs">
              1
            </span>
            <h3 className="text-sm font-bold text-brand-navy">General Product Information</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Product Name */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Product Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 3-Phase Squirrel Cage Induction Motor Test Bench"
                value={formData.name}
                onChange={handleNameChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue font-semibold text-brand-navy"
              />
            </div>

            {/* URL Slug */}
            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Product URL Slug (Auto-generated)
              </label>
              <input
                type="text"
                placeholder="e.g. 3-phase-induction-motor-test-bench"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: slugify(e.target.value) })}
                className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-brand-border bg-brand-bg text-slate-700 focus:outline-none focus:border-brand-blue"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Equipment Category *
              </label>
              <select
                required
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-brand-border bg-white text-brand-navy focus:outline-none focus:border-brand-blue"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Subcategory */}
            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Subcategory / Trade Tag (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Wiring Boards, Motors, Bench Vice..."
                value={formData.subcategory}
                onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
              />
            </div>

            {/* Featured Checkbox */}
            <div className="flex items-center gap-2 pt-5">
              <input
                type="checkbox"
                id="is_featured"
                checked={formData.is_featured}
                onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                className="w-4 h-4 text-brand-blue rounded border-brand-border focus:ring-brand-blue"
              />
              <label htmlFor="is_featured" className="text-xs font-semibold text-brand-navy cursor-pointer">
                Feature on Homepage Showcase
              </label>
            </div>
          </div>
        </div>

        {/* STEP 3: Photographs Upload & Drag-and-Drop */}
        <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-subtle space-y-5">
          <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
            <span className="w-6 h-6 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center font-bold text-xs">
              2
            </span>
            <h3 className="text-sm font-bold text-brand-navy">Product Photography</h3>
          </div>

          {/* Drag & drop upload area */}
          <div className="border-2 border-dashed border-brand-border hover:border-brand-blue rounded-2xl p-6 text-center bg-brand-bg/50 transition-colors">
            <input
              type="file"
              multiple
              accept="image/*"
              id="file-upload"
              onChange={handleFileUpload}
              className="hidden"
            />
            <label htmlFor="file-upload" className="cursor-pointer block space-y-2">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center mx-auto">
                <Upload className="w-6 h-6" />
              </div>
              <p className="text-xs font-bold text-brand-navy">
                Click to browse or Drag &amp; Drop product photos
              </p>
              <p className="text-[11px] text-brand-muted">
                JPG, PNG, WebP up to 5MB. Multiple photos supported.
              </p>
            </label>
            {uploadingImage && (
              <p className="text-xs font-semibold text-brand-blue mt-2 animate-pulse">
                Uploading photo to Supabase storage...
              </p>
            )}
          </div>

          {/* Direct URL input fallback */}
          <div className="flex gap-2">
            <input
              type="url"
              placeholder="Or paste direct image URL (https://...)"
              value={directUrlInput}
              onChange={(e) => setDirectUrlInput(e.target.value)}
              className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
            />
            <button
              type="button"
              onClick={handleAddDirectUrl}
              className="px-3 py-1.5 rounded-xl bg-brand-bg text-brand-navy border border-brand-border text-xs font-semibold hover:bg-slate-200"
            >
              Add URL
            </button>
          </div>

          {/* Gallery Preview Grid */}
          {formData.images.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-brand-navy mb-2">
                Uploaded Photographs ({formData.images.length}) — Click star to set primary cover:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {formData.images.map((imgUrl, idx) => {
                  const isPrimary = formData.main_image === imgUrl;
                  return (
                    <div
                      key={idx}
                      className={`relative group rounded-xl overflow-hidden border-2 bg-slate-50 h-28 ${
                        isPrimary ? 'border-brand-blue ring-2 ring-brand-blue/20' : 'border-brand-border'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Photo ${idx + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                      />
                      
                      {/* Top actions */}
                      <div className="absolute top-1.5 right-1.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => handleSetPrimaryImage(imgUrl)}
                          className={`p-1 rounded-md shadow ${isPrimary ? 'bg-brand-blue text-white' : 'bg-white text-slate-600 hover:text-amber-500'}`}
                          title="Set as Cover"
                        >
                          <Star className="w-3.5 h-3.5 fill-current" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="p-1 rounded-md bg-white text-rose-600 hover:bg-rose-50 shadow"
                          title="Remove Photo"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {isPrimary && (
                        <div className="absolute bottom-1 left-1 bg-brand-blue text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                          Cover
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* STEP 4: Description, Specifications & Features */}
        <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-subtle space-y-5">
          <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
            <span className="w-6 h-6 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center font-bold text-xs">
              3
            </span>
            <h3 className="text-sm font-bold text-brand-navy">Description &amp; Specifications</h3>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-xs font-semibold text-brand-navy mb-1">
              Short Description (Card Summary)
            </label>
            <input
              type="text"
              placeholder="A one-line summary for catalogue cards..."
              value={formData.short_description}
              onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
            />
          </div>

          {/* Full Description */}
          <div>
            <label className="block text-xs font-semibold text-brand-navy mb-1">
              Full Technical Description
            </label>
            <textarea
              rows={4}
              placeholder="Explain functions, experimental capabilities, syllabus compliance, and build quality..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full p-3 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
            />
          </div>

          {/* Technical Specifications Key-Value rows */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-brand-navy">
                Technical Specifications (Parameters)
              </label>
              <button
                type="button"
                onClick={handleAddSpec}
                className="text-xs text-brand-blue font-semibold hover:underline inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Row</span>
              </button>
            </div>

            <div className="space-y-2">
              {formData.specifications.map((spec, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Parameter (e.g. Spindle Speed)"
                    value={spec.label}
                    onChange={(e) => handleSpecChange(index, 'label', e.target.value)}
                    className="w-1/3 px-3 py-1.5 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                  />
                  <input
                    type="text"
                    placeholder="Value (e.g. 300 to 2600 RPM)"
                    value={spec.value}
                    onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSpec(index)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Features Bullets */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-brand-navy">
                Key Features &amp; Highlights (Bullet points)
              </label>
              <button
                type="button"
                onClick={handleAddFeature}
                className="text-xs text-brand-blue font-semibold hover:underline inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Feature</span>
              </button>
            </div>

            <div className="space-y-2">
              {formData.features.map((feat, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="e.g. Heavy-duty cast iron body with vibration dampers"
                    value={feat}
                    onChange={(e) => handleFeatureChange(index, e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(index)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* STEP 5: Final Publish Bar */}
        <div className="p-6 bg-brand-navy text-white rounded-2xl shadow-card flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold">Ready to Publish?</h4>
            <p className="text-xs text-slate-300">
              Changes reflect immediately on the live public website.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={() => handleSubmit('draft')}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
            >
              Save as Draft
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => handleSubmit('published')}
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-brand-blue text-white hover:bg-brand-blueDark shadow transition-all active:scale-[0.98]"
            >
              {isEditMode ? 'Update Product' : 'Publish Product Now'}
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
