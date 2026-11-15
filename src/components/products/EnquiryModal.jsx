import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, AlertCircle, Building, Mail, Phone, User, Package } from 'lucide-react';
import { toast } from 'sonner';
import { useData } from '../../context/DataContext';
import { DEFAULT_PRODUCT_IMAGE, handleImageError } from '../../lib/imageFallbacks';

export default function EnquiryModal({ product, isOpen, onClose }) {
  const { submitEnquiry } = useData();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    subject: product ? `Quotation for ${product.name}` : 'General Equipment Inquiry',
    message: product 
      ? `Dear SS Technology,\n\nPlease provide specifications, pricing and dispatch schedule for "${product.name}".\n\nEstimated quantity: 1 unit.`
      : '',
  });

  useEffect(() => {
    if (product) {
      setFormData(prev => ({
        ...prev,
        subject: `Quotation for ${product.name}`,
        message: `Dear SS Technology,\n\nPlease provide quotation and technical catalog for "${product.name}".\n\nEstimated requirement: 1 unit.`
      }));
    }
  }, [product]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in your name, email, and requirements message.');
      return;
    }

    try {
      setLoading(true);
      await submitEnquiry({
        ...formData,
        product_id: product?.id || null,
      });

      setSuccess(true);
      toast.success('Your quotation inquiry has been submitted successfully!');
    } catch (err) {
      toast.error(`Submission error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSuccess(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navyDark/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-brand-border max-h-[95vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-brand-border bg-brand-bg">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-navy">
                {product ? 'Request Product Quotation' : 'Equipment Inquiry'}
              </h3>
              <p className="text-xs text-brand-muted">
                {product ? product.name : 'Prompt response from SS Technology engineering team'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:text-brand-navy hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {success ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-brand-navy">Quotation Request Received!</h4>
              <p className="text-sm text-brand-muted max-w-sm mx-auto leading-relaxed">
                Thank you for your interest. Our technical sales team will review your specifications and contact you shortly with an official quotation.
              </p>
              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-brand-navy text-white rounded-xl text-sm font-semibold hover:bg-brand-navyLight transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {product && (
                <div className="p-3 bg-brand-bg rounded-xl border border-brand-border flex items-center gap-3">
                  <img
                    src={product.main_image || DEFAULT_PRODUCT_IMAGE}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded-lg border border-brand-border"
                    onError={(e) => handleImageError(e, DEFAULT_PRODUCT_IMAGE)}
                  />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-blue tracking-wider block">Selected Item</span>
                    <span className="text-xs font-bold text-brand-navy line-clamp-1">{product.name}</span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brand-navy mb-1">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Prof. Rajesh Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-navy mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. purchase@institution.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brand-navy mb-1">
                    Phone / WhatsApp
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      placeholder="e.g. +91 87074 86915"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-navy mb-1">
                    College / Organization
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="e.g. Govt. ITI / Polytechnic"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1">
                  Requirement Details &amp; Message *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Specify required quantity, delivery location, or specific test bench ratings..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3 text-sm rounded-xl border border-brand-border focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-navy text-white text-sm font-semibold hover:bg-brand-blue transition-all disabled:opacity-70 shadow-card"
                >
                  {loading ? (
                    <span>Submitting quotation request...</span>
                  ) : (
                    <>
                      <span>Submit Quotation Request</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
