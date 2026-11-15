import React, { useState } from 'react';
import { 
  Award, 
  Plus, 
  Edit, 
  Trash2, 
  Upload, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  X,
  Calendar,
  Building,
  FileText,
  FileCheck,
  ExternalLink,
  ZoomIn
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatDate } from '../../lib/utils';
import { toast } from 'sonner';
import LightboxModal, { isPdfUrl } from '../../components/certifications/LightboxModal';
import { getCertificateTheme } from '../../components/certifications/CertificateFolderCard';

export default function AdminCertificationsPage() {
  const { certifications, refreshCertifications, setCertifications } = useData();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [previewCert, setPreviewCert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    issuing_organization: '',
    certificate_number: '',
    issue_date: '',
    expiry_date: '',
    image_url: '',
    is_published: true,
  });

  const openAddModal = () => {
    setEditingCert(null);
    setFormData({
      title: '',
      issuing_organization: '',
      certificate_number: '',
      issue_date: new Date().toISOString().split('T')[0],
      expiry_date: '',
      image_url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80',
      is_published: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (cert) => {
    setEditingCert(cert);
    setFormData({
      title: cert.title || '',
      issuing_organization: cert.issuing_organization || '',
      certificate_number: cert.certificate_number || '',
      issue_date: cert.issue_date || '',
      expiry_date: cert.expiry_date || '',
      image_url: cert.image_url || '',
      is_published: cert.is_published !== false,
    });
    setIsModalOpen(true);
  };

  // Upload certificate file to Supabase Storage
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingFile(true);
    try {
      if (isSupabaseConfigured) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
        const filePath = `certs/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('certifications')
          .upload(filePath, file, { cacheControl: '3600', upsert: false });

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('certifications')
          .getPublicUrl(filePath);

        setFormData(prev => ({ ...prev, image_url: publicUrl }));
        toast.success('Certificate document uploaded to Supabase Storage');
      } else {
        const localUrl = URL.createObjectURL(file);
        setFormData(prev => ({ ...prev, image_url: localUrl }));
        toast.success('Certificate preview loaded');
      }
    } catch (err) {
      toast.error('Upload error: ' + err.message);
    } finally {
      setUploadingFile(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.issuing_organization.trim()) {
      toast.error('Please fill in certificate title and issuing organization.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        title: formData.title.trim(),
        issuing_organization: formData.issuing_organization.trim(),
        certificate_number: formData.certificate_number.trim() || null,
        issue_date: formData.issue_date || null,
        expiry_date: formData.expiry_date || null,
        image_url: formData.image_url || 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80',
        is_published: formData.is_published,
      };

      if (isSupabaseConfigured) {
        if (editingCert) {
          const { error } = await supabase
            .from('certifications')
            .update(payload)
            .eq('id', editingCert.id);
          if (error) throw error;
        } else {
          const { error } = await supabase
            .from('certifications')
            .insert([payload]);
          if (error) throw error;
        }
        await refreshCertifications();
      } else {
        if (editingCert) {
          setCertifications(prev => prev.map(c => c.id === editingCert.id ? { ...c, ...payload } : c));
        } else {
          setCertifications(prev => [...prev, { id: `cert-${Date.now()}`, ...payload }]);
        }
      }

      toast.success(editingCert ? 'Certificate updated.' : 'Certificate published.');
      setIsModalOpen(false);
    } catch (err) {
      toast.error('Failed to save certificate: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePublish = async (cert) => {
    const updated = !cert.is_published;
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase
          .from('certifications')
          .update({ is_published: updated })
          .eq('id', cert.id);
        if (error) throw error;
      }

      setCertifications(prev => prev.map(c => c.id === cert.id ? { ...c, is_published: updated } : c));
      toast.success(`Certificate ${updated ? 'published' : 'hidden from public view'}`);
    } catch (err) {
      toast.error('Status change failed: ' + err.message);
    }
  };

  const handleDelete = async (certId) => {
    if (!window.confirm('Are you sure you want to delete this certificate?')) return;
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase
          .from('certifications')
          .delete()
          .eq('id', certId);
        if (error) throw error;
      }
      setCertifications(prev => prev.filter(c => c.id !== certId));
      toast.success('Certificate removed.');
    } catch (err) {
      toast.error('Deletion failed: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-brand-navy">Accreditation &amp; Certifications</h2>
          <p className="text-xs text-brand-muted">
            Manage ISO, GeM, MSME, and quality credentials displayed to prospective clients.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-semibold hover:bg-brand-blue shadow-subtle transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Certificate</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert) => {
          const isPdf = isPdfUrl(cert.image_url);
          const theme = getCertificateTheme(cert.title, cert.issuing_organization);
          return (
            <div
              key={cert.id}
              className="bg-white rounded-3xl border border-brand-border overflow-hidden shadow-subtle hover:shadow-card transition-all flex flex-col justify-between"
            >
              <div>
                {/* Clickable Folder Cover opening directly in new tab */}
                <a
                  href={cert.image_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative h-52 p-3.5 border-b border-brand-border bg-slate-50/70 group"
                  title="Open official PDF in new tab"
                >
                  <div className={`w-full h-full rounded-2xl border-2 border-slate-200/90 shadow-2xs p-3.5 flex flex-col justify-between relative overflow-hidden ${theme.folderBg}`}>
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider border ${theme.badgeBg}`}>
                        {theme.tag}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 bg-white/80 px-2 py-0.5 rounded border border-slate-200 flex items-center gap-1">
                        <ExternalLink className="w-2.5 h-2.5 text-brand-blue" />
                        <span>PDF</span>
                      </span>
                    </div>

                    <div className="text-center py-1">
                      <h3 className={`text-3xl font-black tracking-tight bg-gradient-to-r ${theme.accentColor} bg-clip-text text-transparent`}>
                        {theme.acronym}
                      </h3>
                      <p className="text-[11px] font-bold text-brand-navy truncate mt-0.5">
                        {cert.title}
                      </p>
                      <p className="text-[10px] text-brand-muted truncate">
                        {cert.issuing_organization}
                      </p>
                    </div>

                    <div className="pt-1.5 border-t border-slate-200/70 flex items-center justify-between text-[10px] font-mono text-slate-500">
                      <span className="truncate max-w-[130px]">{cert.certificate_number || 'Accredited Record'}</span>
                      <span className="text-brand-blue font-sans font-bold flex items-center gap-0.5">
                        <span>Open &rarr;</span>
                      </span>
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-brand-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-3 backdrop-blur-[1px]">
                    <span className="bg-white text-brand-navy text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-md">
                      <ExternalLink className="w-3.5 h-3.5 text-brand-blue" />
                      <span>Open {theme.acronym} in New Tab</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleTogglePublish(cert);
                    }}
                    className={`absolute top-5 right-5 px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow-xs flex items-center gap-1 z-10 ${
                      cert.is_published !== false
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {cert.is_published !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    <span>{cert.is_published !== false ? 'Published' : 'Hidden'}</span>
                  </button>
                </a>

                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue block">
                    {cert.issuing_organization}
                  </span>
                  <h3 className="text-sm font-bold text-brand-navy line-clamp-1">
                    {cert.title}
                  </h3>
                  {cert.certificate_number && (
                    <p className="text-xs font-mono text-slate-500">
                      Reg No: {cert.certificate_number}
                    </p>
                  )}
                  <p className="text-[11px] text-brand-muted">
                    Issued: {cert.issue_date ? formatDate(cert.issue_date) : 'N/A'} 
                    {cert.expiry_date ? ` • Exp: ${formatDate(cert.expiry_date)}` : ' • Permanent'}
                  </p>
                </div>
              </div>

              <div className="p-4 border-t border-brand-border/60 bg-brand-bg/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <a
                    href={cert.image_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-brand-blue font-bold hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Tab</span>
                  </a>
                  <span className="text-slate-300">|</span>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="text-xs text-slate-600 hover:text-brand-navy"
                  >
                    Preview
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditModal(cert)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-brand-navy hover:bg-slate-200"
                    title="Edit Certificate"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(cert.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50"
                    title="Delete Certificate"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-brand-border space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-brand-border pb-3">
              <h3 className="text-base font-bold text-brand-navy">
                {editingCert ? 'Edit Certificate' : 'Upload New Certification'}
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
                  Certificate Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ISO 9001:2015 Quality Management System"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  Issuing Organization *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ministry of MSME / GeM SPV"
                  value={formData.issuing_organization}
                  onChange={(e) => setFormData({ ...formData, issuing_organization: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  Registration / Certificate Number
                </label>
                <input
                  type="text"
                  placeholder="e.g. UDYAM-UP-00-0019284"
                  value={formData.certificate_number}
                  onChange={(e) => setFormData({ ...formData, certificate_number: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs font-mono rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-brand-navy mb-1">
                    Issue Date
                  </label>
                  <input
                    type="date"
                    value={formData.issue_date}
                    onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brand-navy mb-1">
                    Expiry Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={formData.expiry_date}
                    onChange={(e) => setFormData({ ...formData, expiry_date: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              {/* Upload Certificate File */}
              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  Upload Document / Scan
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    id="cert-file"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="cert-file"
                    className="px-3 py-2 rounded-xl border border-brand-border bg-brand-bg text-brand-navy hover:bg-slate-200 text-xs font-semibold cursor-pointer flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Choose File</span>
                  </label>
                  <span className="text-[11px] text-brand-muted truncate flex-1">
                    {uploadingFile ? 'Uploading to Supabase...' : formData.image_url ? 'File attached' : 'No file chosen'}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  Image / Document URL
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="cert-publish"
                  checked={formData.is_published}
                  onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                  className="w-4 h-4 text-brand-blue rounded border-brand-border"
                />
                <label htmlFor="cert-publish" className="text-xs font-semibold text-brand-navy cursor-pointer">
                  Publish to Public Certifications Wall
                </label>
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
                  {loading ? 'Saving...' : editingCert ? 'Update Certificate' : 'Publish Certificate'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Document / PDF Lightbox Preview */}
      {previewCert && (
        <LightboxModal
          certificate={previewCert}
          onClose={() => setPreviewCert(null)}
        />
      )}

    </div>
  );
}
