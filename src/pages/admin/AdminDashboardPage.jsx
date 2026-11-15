import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  FolderTree, 
  Award, 
  Mail, 
  Plus, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Eye, 
  Zap,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { formatDate } from '../../lib/utils';
import { isSupabaseConfigured } from '../../lib/supabase';
import { DEFAULT_PRODUCT_IMAGE, handleImageError } from '../../lib/imageFallbacks';

export default function AdminDashboardPage() {
  const { products, categories, certifications, enquiries } = useData();

  // Statistics
  const totalProducts = products.length;
  const publishedProducts = products.filter(p => p.status === 'published' || !p.status).length;
  const draftProducts = products.filter(p => p.status === 'draft').length;
  const totalCategories = categories.length;
  const totalCertifications = certifications.length;
  const totalEnquiries = enquiries.length;
  const newEnquiries = enquiries.filter(e => e.status === 'New').length;

  // Recent items
  const recentProducts = [...products]
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
    .slice(0, 5);

  const recentEnquiries = [...enquiries]
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      
      {/* Top Banner if Supabase not configured */}
      {!isSupabaseConfigured && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-3 shadow-subtle">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-amber-800">Supabase Connection Pending</p>
            <p className="mt-0.5 text-amber-700">
              You are currently viewing initial starter data. To connect to your Supabase PostgreSQL instance and enable real-time cloud storage, provide your credentials in your <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">.env</code> file.
            </p>
          </div>
        </div>
      )}

      {/* Quick Action Ribbon */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-brand-border skeuo-card">
        <div>
          <h3 className="text-base font-bold text-brand-text">Management Quick Actions</h3>
          <p className="text-xs text-brand-muted">Rapidly update catalogue or company credentials in seconds.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Link
            to="/admin/products/add"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl skeuo-btn-accent text-white text-xs font-semibold active:scale-[0.98]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Product</span>
          </Link>
          <Link
            to="/admin/certifications"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl skeuo-btn-light text-xs font-semibold active:scale-[0.98]"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Upload Certificate</span>
          </Link>
        </div>
      </div>

      {/* Live Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        {/* Total Products */}
        <div className="bg-white p-5 rounded-2xl border border-brand-border skeuo-card hover:-translate-y-0.5 transition-transform">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-brand-muted uppercase tracking-wider">Total Products</span>
            <div className="w-9 h-9 rounded-xl bg-[#F5ECE6] text-brand-accent flex items-center justify-center skeuo-icon-well">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-brand-text mt-3 font-heading">
            {totalProducts}
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs text-brand-muted">
            <span className="text-emerald-600 font-semibold">{publishedProducts} published</span>
            <span>•</span>
            <span>{draftProducts} draft</span>
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white p-5 rounded-2xl border border-brand-border skeuo-card hover:-translate-y-0.5 transition-transform">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-brand-muted uppercase tracking-wider">Categories</span>
            <div className="w-9 h-9 rounded-xl bg-[#F5ECE6] text-brand-accent flex items-center justify-center skeuo-icon-well">
              <FolderTree className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-brand-text mt-3 font-heading">
            {totalCategories}
          </div>
          <p className="text-xs text-brand-muted mt-2">
            Active equipment domains
          </p>
        </div>

        {/* Certifications */}
        <div className="bg-white p-5 rounded-2xl border border-brand-border skeuo-card hover:-translate-y-0.5 transition-transform">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-brand-muted uppercase tracking-wider">Certificates</span>
            <div className="w-9 h-9 rounded-xl bg-[#F5ECE6] text-brand-accent flex items-center justify-center skeuo-icon-well">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-brand-text mt-3 font-heading">
            {totalCertifications}
          </div>
          <p className="text-xs text-brand-muted mt-2">
            Verified compliance docs
          </p>
        </div>

        {/* Enquiries */}
        <div className="bg-white p-5 rounded-2xl border border-brand-border skeuo-card hover:-translate-y-0.5 transition-transform">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-brand-muted uppercase tracking-wider">Enquiries</span>
            <div className="w-9 h-9 rounded-xl bg-[#F5ECE6] text-brand-accent flex items-center justify-center skeuo-icon-well">
              <Mail className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-brand-text mt-3 font-heading">
            {totalEnquiries}
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs">
            {newEnquiries > 0 ? (
              <span className="font-bold text-rose-600 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full skeuo-badge">
                {newEnquiries} New Quotations
              </span>
            ) : (
              <span className="text-brand-muted">All enquiries addressed</span>
            )}
          </div>
        </div>

      </div>

      {/* Tables Row: Recent Products & Recent Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Products (8 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-brand-border skeuo-card overflow-hidden">
          <div className="p-5 border-b border-brand-border bg-gradient-to-b from-white to-brand-bg/40 flex items-center justify-between">
            <div>
              <h4 className="text-base font-bold text-brand-text">Recent Products</h4>
              <p className="text-xs text-brand-muted">Latest equipment items added to the catalogue</p>
            </div>
            <Link
              to="/admin/products"
              className="text-xs font-bold text-brand-accent hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-brand-border overflow-x-auto">
            {recentProducts.map((p) => (
              <div key={p.id} className="p-4 flex items-center justify-between gap-4 hover:bg-[#F8F7F4] transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={p.main_image || DEFAULT_PRODUCT_IMAGE}
                    alt={p.name}
                    className="w-10 h-10 rounded-lg object-cover bg-brand-bgSecondary flex-shrink-0 border border-brand-border shadow-xs"
                    onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-brand-text truncate">
                      {p.name}
                    </p>
                    <span className="text-[10px] text-brand-muted">
                      {p.category_name || p.category?.name || 'Equipment'} • {formatDate(p.created_at)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border skeuo-badge ${
                    p.status === 'draft' ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  }`}>
                    {p.status || 'published'}
                  </span>
                  <Link
                    to={`/admin/products/edit/${p.id}`}
                    className="px-3 py-1 rounded-lg text-xs font-semibold skeuo-btn-light active:scale-95"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Enquiries (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-brand-border skeuo-card overflow-hidden">
          <div className="p-5 border-b border-brand-border bg-gradient-to-b from-white to-brand-bg/40 flex items-center justify-between">
            <div>
              <h4 className="text-base font-bold text-brand-text">Recent Enquiries</h4>
              <p className="text-xs text-brand-muted">Latest quotation &amp; tender requests</p>
            </div>
            <Link
              to="/admin/enquiries"
              className="text-xs font-bold text-brand-accent hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-brand-border">
            {recentEnquiries.length === 0 ? (
              <div className="p-8 text-center text-xs text-brand-muted">
                No customer enquiries submitted yet.
              </div>
            ) : (
              recentEnquiries.map((enq) => (
                <div key={enq.id} className="p-4 space-y-1 hover:bg-[#F8F7F4] transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand-text truncate">
                      {enq.name}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border skeuo-badge ${
                      enq.status === 'New' 
                        ? 'bg-rose-50 text-rose-700 border-rose-200' 
                        : enq.status === 'Contacted' 
                          ? 'bg-[#F5ECE6] text-brand-accent border-[#D4CDC5]' 
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}>
                      {enq.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-brand-muted truncate">
                    {enq.organization || enq.email} • {enq.subject}
                  </p>
                  <p className="text-[10px] text-brand-neutral">
                    {formatDate(enq.created_at)}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
