import React, { useState, useEffect } from 'react';
import { 
  Building, 
  Save, 
  Upload, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Target, 
  Eye, 
  Check, 
  ExternalLink 
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { toast } from 'sonner';
import { DEFAULT_OWNER_IMAGE, FALLBACK_EXECUTIVE_IMAGE, handleImageError } from '../../lib/imageFallbacks';

export default function AdminCompanyProfilePage() {
  const { companyProfile, refreshCompanyProfile, setCompanyProfile } = useData();
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [formData, setFormData] = useState({
    company_name: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    owner_name: '',
    owner_designation: '',
    owner_bio: '',
    owner_image: '',
    logo_url: '',
    mission: '',
    vision: '',
    social_links: {
      linkedin: '',
      facebook: '',
      twitter: ''
    }
  });

  useEffect(() => {
    if (companyProfile) {
      setFormData({
        company_name: companyProfile.company_name || 'SS Technology',
        description: companyProfile.description || '',
        address: companyProfile.address || '',
        phone: companyProfile.phone || '',
        email: companyProfile.email || '',
        owner_name: companyProfile.owner_name || '',
        owner_designation: companyProfile.owner_designation || '',
        owner_bio: companyProfile.owner_bio || '',
        owner_image: companyProfile.owner_image || '',
        logo_url: companyProfile.logo_url || '',
        mission: companyProfile.mission || '',
        vision: companyProfile.vision || '',
        social_links: companyProfile.social_links || { linkedin: '', facebook: '', twitter: '' }
      });
    }
  }, [companyProfile]);

  // Upload Owner Image to Supabase Storage
  const handleOwnerPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      if (isSupabaseConfigured) {
        const fileExt = file.name.split('.').pop();
        const fileName = `owner-${Date.now()}.${fileExt}`;
        const filePath = `company/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('company-assets')
          .upload(filePath, file, { cacheControl: '3600', upsert: true });

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('company-assets')
          .getPublicUrl(filePath);

        setFormData(prev => ({ ...prev, owner_image: publicUrl }));
        toast.success('Owner photograph uploaded to Supabase Storage');
      } else {
        const localUrl = URL.createObjectURL(file);
        setFormData(prev => ({ ...prev, owner_image: localUrl }));
        toast.success('Owner photo preview loaded');
      }
    } catch (err) {
      toast.error('Upload error: ' + err.message);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSupabaseConfigured) {
        // Look up existing company_profile row or insert
        const { data: existingRows } = await supabase
          .from('company_profile')
          .select('id')
          .limit(1);

        if (existingRows && existingRows.length > 0) {
          const { error } = await supabase
            .from('company_profile')
            .update(formData)
            .eq('id', existingRows[0].id);
          if (error) throw error;
        } else {
          const { error } = await supabase
            .from('company_profile')
            .insert([formData]);
          if (error) throw error;
        }

        await refreshCompanyProfile();
      } else {
        setCompanyProfile(prev => ({ ...prev, ...formData }));
      }

      toast.success('Company profile updated. Public website updated instantly.');
    } catch (err) {
      toast.error('Failed to update company profile: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-brand-navy">Company Profile &amp; Leadership</h2>
          <p className="text-xs text-brand-muted">
            Update corporate contact info, business description, and owner profile.
          </p>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-semibold hover:bg-brand-blue shadow-subtle transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{loading ? 'Saving...' : 'Save Profile Changes'}</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Section 1: Business Overview */}
        <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-subtle space-y-4">
          <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
            <Building className="w-4 h-4 text-brand-blue" />
            <h3 className="text-sm font-bold text-brand-navy">Company Core Details</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Company Name
              </label>
              <input
                type="text"
                required
                value={formData.company_name}
                onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Official Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Business Phone / WhatsApp
              </label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Registered Address
              </label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Company Description / Narrative
              </label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-3 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Owner / Leadership Profile */}
        <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-subtle space-y-4">
          <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
            <User className="w-4 h-4 text-brand-blue" />
            <h3 className="text-sm font-bold text-brand-navy">
              Company Owner / Executive Leadership
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            
            {/* Owner Photo Preview & Upload */}
            <div className="sm:col-span-4 space-y-3 text-center">
              <div className="relative w-36 h-44 mx-auto rounded-2xl overflow-hidden bg-slate-100 border-2 border-brand-border shadow-subtle">
                <img
                  src={formData.owner_image || DEFAULT_OWNER_IMAGE}
                  alt="Owner"
                  className="w-full h-full object-cover"
                  onError={(e) => handleImageError(e, FALLBACK_EXECUTIVE_IMAGE)}
                />
              </div>

              <div>
                <input
                  type="file"
                  accept="image/*"
                  id="owner-file"
                  onChange={handleOwnerPhotoUpload}
                  className="hidden"
                />
                <label
                  htmlFor="owner-file"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-brand-border bg-brand-bg text-brand-navy hover:bg-slate-200 text-xs font-semibold cursor-pointer shadow-xs"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadingImage ? 'Uploading...' : 'Change Photo'}</span>
                </label>
              </div>
            </div>

            {/* Owner Details */}
            <div className="sm:col-span-8 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-brand-navy mb-1">
                    Owner Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Managing Director"
                    value={formData.owner_name}
                    onChange={(e) => setFormData({ ...formData, owner_name: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-navy mb-1">
                    Designation / Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Founder & Technical Director"
                    value={formData.owner_designation}
                    onChange={(e) => setFormData({ ...formData, owner_designation: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  Professional Biography
                </label>
                <textarea
                  rows={4}
                  placeholder="Professional background, industrial experience, educational leadership..."
                  value={formData.owner_bio}
                  onChange={(e) => setFormData({ ...formData, owner_bio: e.target.value })}
                  className="w-full p-3 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  Or Owner Image URL
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={formData.owner_image}
                  onChange={(e) => setFormData({ ...formData, owner_image: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue font-mono"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Section 3: Mission & Vision */}
        <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-subtle space-y-4">
          <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
            <Target className="w-4 h-4 text-brand-blue" />
            <h3 className="text-sm font-bold text-brand-navy">Mission &amp; Vision</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Corporate Mission
              </label>
              <textarea
                rows={3}
                value={formData.mission}
                onChange={(e) => setFormData({ ...formData, mission: e.target.value })}
                className="w-full p-3 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-navy mb-1">
                Corporate Vision
              </label>
              <textarea
                rows={3}
                value={formData.vision}
                onChange={(e) => setFormData({ ...formData, vision: e.target.value })}
                className="w-full p-3 text-xs rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-brand-navy text-white text-xs font-bold hover:bg-brand-blue shadow-card transition-all disabled:opacity-50"
          >
            {loading ? 'Saving to Database...' : 'Save All Company Details'}
          </button>
        </div>

      </form>
    </div>
  );
}
