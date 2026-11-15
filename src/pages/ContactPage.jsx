import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Clock, 
  Building2, 
  User, 
  MessageSquare, 
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { toast } from 'sonner';
import { useData } from '../context/DataContext';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const { companyProfile, products, submitEnquiry } = useData();

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const initialProduct = searchParams.get('product') || '';
  const initialProductId = searchParams.get('product_id') || '';
  const isQuoteRequest = searchParams.get('type') === 'quote';
  const isSupportRequest = searchParams.get('type') === 'support';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    subject: initialProduct 
      ? `Quotation Request: ${initialProduct}` 
      : isQuoteRequest 
        ? 'Institutional Equipment Quotation Request' 
        : isSupportRequest
          ? 'Technical Support & Maintenance Request'
          : 'General Technical Inquiry',
    product_id: initialProductId || '',
    message: initialProduct
      ? `Dear SS Technology,\n\nPlease provide formal quotation and technical data sheet for "${initialProduct}".\n\nEstimated quantity: 1\nDelivery location:`
      : isSupportRequest
        ? `Dear SS Technology Technical Support,\n\nI am contacting you regarding technical assistance / equipment calibration / manuals:\n\nEquipment Name / Model:\nInstallation Site / College:\nNature of Query / Issue:`
        : '',
    honeypot: '', // anti-bot spam trap
  });

  useEffect(() => {
    if (initialProduct && !formData.message) {
      setFormData(prev => ({
        ...prev,
        subject: `Quotation Request: ${initialProduct}`,
        product_id: initialProductId,
        message: `Dear SS Technology,\n\nPlease provide formal quotation and technical data sheet for "${initialProduct}".\n\nEstimated quantity: 1\nDelivery location:`
      }));
    } else if (isSupportRequest && !formData.message) {
      setFormData(prev => ({
        ...prev,
        subject: 'Technical Support & Maintenance Request',
        message: `Dear SS Technology Technical Support,\n\nI am contacting you regarding technical assistance / equipment calibration / manuals:\n\nEquipment Name / Model:\nInstallation Site / College:\nNature of Query / Issue:`
      }));
    }
  }, [initialProduct, initialProductId, isSupportRequest]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot spam protection
    if (formData.honeypot) {
      console.warn('Spam submission detected and discarded.');
      setSubmitted(true);
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please complete all required fields.');
      return;
    }

    try {
      setLoading(true);
      await submitEnquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        organization: formData.organization,
        subject: formData.subject,
        message: formData.message,
        product_id: formData.product_id || null,
      });

      setSubmitted(true);
      toast.success('Your message has been delivered to SS Technology!');
    } catch (err) {
      toast.error(`Error sending message: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-brand-bg min-h-screen pb-24">
      {/* Banner */}
      <section className="bg-[#242220] text-white py-12 sm:py-16 border-b border-[#383431] relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-2 sm:mb-3 block">
              Contact &amp; Procurement
            </span>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-white">
              Direct Engineering Consultation &amp; Quotations
            </h1>
            <p className="mt-2.5 sm:mt-3 text-slate-300 text-xs sm:text-base leading-relaxed">
              Reach out to our sales and technical team for tender inquiries, laboratory equipment sizing, proforma invoices, or custom manufacturing requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="skeuo-card p-5 sm:p-8 space-y-5 sm:space-y-6">
              <h3 className="text-lg sm:text-xl font-bold text-brand-text">
                Corporate Office &amp; Operations
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                {/* Address */}
                <div className="flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-xl skeuo-icon-well flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#292725] group-hover:text-white transition-all">
                    <MapPin className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-brand-muted uppercase tracking-wider block">Office Address</span>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(companyProfile?.address || "RajaRam Market Shop No -02 Basement PrayagRaj Road Payagipur Sultanpur - 228001, India")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-text hover:text-brand-accent hover:underline transition-colors mt-0.5 leading-snug block cursor-pointer"
                      title="Click to view location on Google Maps"
                    >
                      {companyProfile?.address || "RajaRam Market Shop No -02 Basement PrayagRaj Road Payagipur Sultanpur - 228001, India"}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl skeuo-icon-well flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-brand-muted uppercase tracking-wider block">Direct Phone</span>
                    <a
                      href={`tel:${companyProfile?.phone || '+918707486915'}`}
                      className="font-semibold text-brand-text hover:text-brand-accent transition-colors mt-0.5 block"
                    >
                      {companyProfile?.phone || "+91-8707486915"}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl skeuo-icon-well flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-brand-muted uppercase tracking-wider block">Official Email</span>
                    <a
                      href={`mailto:${companyProfile?.email || 'sst3052020@gmail.com'}`}
                      className="font-semibold text-brand-text hover:text-brand-accent transition-colors mt-0.5 block"
                    >
                      {companyProfile?.email || "sst3052020@gmail.com"}
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/918707486915?text=${encodeURIComponent("Hello SS Technology, I would like to inquire about laboratory equipment.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 text-white font-semibold text-xs sm:text-sm hover:bg-emerald-700 shadow-md shadow-emerald-700/20 border-t border-white/20 active:translate-y-[1px] active:scale-[0.98] transition-all min-h-[44px]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp (+91-8707486915)</span>
                </a>
              </div>
            </div>

            {/* Facility & Operations Center Visual */}
            <div className="skeuo-card overflow-hidden p-2.5 sm:p-3">
              <div className="w-full h-36 sm:h-44 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900 relative group shadow-skeuo-well">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
                  alt="SS Technology Equipment & Supply Facility"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#242220]/80 via-transparent to-transparent flex items-end p-3.5 sm:p-4">
                  <div>
                    <span className="text-[10px] font-bold text-brand-accent uppercase tracking-wider block">
                      Central Facility &amp; Dispatch
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white">
                      Sultanpur Testing &amp; Operations Hub
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Box */}
            <div className="skeuo-card overflow-hidden p-2.5 sm:p-3">
              <div className="w-full h-48 sm:h-56 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 relative shadow-skeuo-well">
                <iframe
                  title="SS Technology Sultanpur Location"
                  src="https://maps.google.com/maps?q=RajaRam%20Market%20Payagipur%20Prayagraj%20Road%20Sultanpur%20Uttar%20Pradesh%20228001&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                />
              </div>
              <div className="p-3 text-center">
                <a
                  href="https://maps.google.com/?q=RajaRam+Market+Payagipur+Prayagraj+Road+Sultanpur+Uttar+Pradesh+228001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-brand-muted hover:text-brand-accent hover:underline transition-colors inline-block cursor-pointer"
                  title="Click to open full Google Maps directions"
                >
                  RajaRam Market Shop No -02 Basement, PrayagRaj Road, Payagipur, Sultanpur - 228001
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Quotation Form */}
          <div className="lg:col-span-7">
            <div className="skeuo-card p-5 sm:p-8 lg:p-10">
              
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-1 block">
                  Official Communication Channel
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-brand-text tracking-tight">
                  Request Quotation / Technical Inquiry
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-brand-muted">
                  Complete the form below to receive itemized pricing, delivery timelines, and official catalogs.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-[#F5ECE6] text-brand-accent rounded-full flex items-center justify-center mx-auto shadow-skeuo-well">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-text">Message Received!</h3>
                  <p className="text-sm text-brand-muted max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to SS Technology. An engineering executive will review your enquiry and respond with required details.
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl skeuo-btn-accent text-xs font-semibold"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Anti-spam trap field (hidden from legitimate users) */}
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-text mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          required
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl skeuo-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-brand-text mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="email"
                          required
                          placeholder="official@institution.edu"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl skeuo-input"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Phone & Organization */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-text mb-1">
                        Phone / WhatsApp *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="tel"
                          required
                          placeholder="+91-8707486915"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl skeuo-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-brand-text mb-1">
                        Institution / Company *
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Govt Polytechnic / Private ITI"
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl skeuo-input"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Product of Interest Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-text mb-1">
                      Product of Interest (Optional)
                    </label>
                    <select
                      value={formData.product_id}
                      onChange={(e) => {
                        const selId = e.target.value;
                        const selProd = products.find(p => p.id === selId);
                        setFormData({
                          ...formData,
                          product_id: selId,
                          subject: selProd ? `Quotation Request: ${selProd.name}` : formData.subject
                        });
                      }}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl skeuo-input bg-white"
                    >
                      <option value="">-- General Equipment Inquiry / Full Lab Setup --</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.category_name || 'Lab Equipment'})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-text mb-1">
                      Inquiry Subject *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Quotation for Electrician Trade Practical Equipment"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl skeuo-input"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-text mb-1">
                      Detailed Requirements &amp; Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Please specify trade trade syllabus requirements, estimated quantities, pin code for freight calculation, or tender submission deadlines..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-3.5 text-sm rounded-xl skeuo-input"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl skeuo-btn-accent text-sm font-semibold disabled:opacity-70 active:scale-[0.98]"
                    >
                      {loading ? (
                        <span>Sending your inquiry...</span>
                      ) : (
                        <>
                          <span>Submit Official Inquiry</span>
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
      </div>
    </div>
  );
}
