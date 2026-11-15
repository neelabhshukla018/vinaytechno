import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  INITIAL_COMPANY_PROFILE,
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_CERTIFICATIONS,
} from '../lib/sampleData';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [certifications, setCertifications] = useState(INITIAL_CERTIFICATIONS);
  const [companyProfile, setCompanyProfile] = useState(INITIAL_COMPANY_PROFILE);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Categories
  const fetchCategories = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      if (data && data.length > 0) {
        setCategories(data);
      }
    } catch (err) {
      console.warn('Could not load categories from Supabase, using defaults:', err.message);
    }
  }, []);

  // Fetch Products
  const fetchProducts = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    try {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(id, name, slug),
          images:product_images(id, image_url, alt_text, display_order)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data && data.length > 0) {
        // Flatten category name if present
        const mapped = data.map(item => ({
          ...item,
          category_name: item.category?.name || 'General',
          images: item.images?.length > 0 ? item.images.map(img => img.image_url) : [item.main_image].filter(Boolean)
        }));
        setProducts(mapped);
      }
    } catch (err) {
      console.warn('Could not load products from Supabase, using defaults:', err.message);
    }
  }, []);

  // Fetch Certifications
  const fetchCertifications = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    try {
      const { data, error } = await supabase
        .from('certifications')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data && data.length > 0) {
        setCertifications(data);
      }
    } catch (err) {
      console.warn('Could not load certifications from Supabase, using defaults:', err.message);
    }
  }, []);

  // Fetch Company Profile
  const fetchCompanyProfile = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    try {
      const { data, error } = await supabase
        .from('company_profile')
        .select('*')
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setCompanyProfile(prev => ({ ...prev, ...data }));
      }
    } catch (err) {
      console.warn('Could not load company profile from Supabase, using defaults:', err.message);
    }
  }, []);

  // Fetch Enquiries (for Admin)
  const fetchEnquiries = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    try {
      const { data, error } = await supabase
        .from('enquiries')
        .select(`
          *,
          product:products(id, name, slug)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) {
        setEnquiries(data);
      }
    } catch (err) {
      console.warn('Could not load enquiries from Supabase:', err.message);
    }
  }, []);

  // Initial load
  useEffect(() => {
    async function loadAll() {
      setLoading(true);
      await Promise.allSettled([
        fetchCategories(),
        fetchProducts(),
        fetchCertifications(),
        fetchCompanyProfile(),
      ]);
      setLoading(false);
    }
    loadAll();
  }, [fetchCategories, fetchProducts, fetchCertifications, fetchCompanyProfile]);

  // Submit Enquiry
  const submitEnquiry = async (formData) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('enquiries')
        .insert([{
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          organization: formData.organization || null,
          subject: formData.subject || 'Equipment Quotation Request',
          message: formData.message,
          product_id: formData.product_id || null,
          status: 'New'
        }])
        .select();

      if (error) throw error;
      return { success: true, data };
    } else {
      // Local demo submission
      const demoEntry = {
        id: `demo-${Date.now()}`,
        ...formData,
        status: 'New',
        created_at: new Date().toISOString()
      };
      setEnquiries(prev => [demoEntry, ...prev]);
      return { success: true, demo: true };
    }
  };

  return (
    <DataContext.Provider
      value={{
        products,
        categories,
        certifications,
        companyProfile,
        enquiries,
        loading,
        refreshProducts: fetchProducts,
        refreshCategories: fetchCategories,
        refreshCertifications: fetchCertifications,
        refreshCompanyProfile: fetchCompanyProfile,
        refreshEnquiries: fetchEnquiries,
        submitEnquiry,
        setProducts,
        setCategories,
        setCertifications,
        setCompanyProfile,
        setEnquiries
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
