import React, { useState } from 'react';
import { 
  Mail, 
  Search, 
  Trash2, 
  Phone, 
  Building, 
  Calendar, 
  CheckCircle, 
  Clock, 
  MessageSquare, 
  X, 
  Filter,
  Check
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatDate } from '../../lib/utils';
import { toast } from 'sonner';

export default function AdminEnquiriesPage() {
  const { enquiries, refreshEnquiries, setEnquiries } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [loading, setLoading] = useState(false);

  const filtered = enquiries.filter(enq => {
    if (statusFilter !== 'all' && enq.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const inName = enq.name?.toLowerCase().includes(q);
      const inEmail = enq.email?.toLowerCase().includes(q);
      const inOrg = enq.organization?.toLowerCase().includes(q);
      const inSubject = enq.subject?.toLowerCase().includes(q);
      if (!inName && !inEmail && !inOrg && !inSubject) return false;
    }
    return true;
  });

  const handleUpdateStatus = async (enquiryId, newStatus) => {
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase
          .from('enquiries')
          .update({ status: newStatus })
          .eq('id', enquiryId);

        if (error) throw error;
      }

      setEnquiries(prev => prev.map(e => e.id === enquiryId ? { ...e, status: newStatus } : e));
      if (selectedEnquiry?.id === enquiryId) {
        setSelectedEnquiry(prev => ({ ...prev, status: newStatus }));
      }
      toast.success(`Enquiry marked as "${newStatus}"`);
    } catch (err) {
      toast.error('Failed to update status: ' + err.message);
    }
  };

  const handleDelete = async (enquiryId) => {
    if (!window.confirm('Are you sure you want to delete this enquiry record?')) return;
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase
          .from('enquiries')
          .delete()
          .eq('id', enquiryId);
        if (error) throw error;
      }

      setEnquiries(prev => prev.filter(e => e.id !== enquiryId));
      if (selectedEnquiry?.id === enquiryId) setSelectedEnquiry(null);
      toast.success('Enquiry record deleted.');
    } catch (err) {
      toast.error('Deletion error: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-brand-text">Customer Quotation &amp; Enquiries</h2>
          <p className="text-xs text-brand-muted">
            Track inquiries, tender requests, and client response statuses.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-brand-muted">
            Total: <span className="font-bold text-brand-text">{enquiries.length}</span> ({enquiries.filter(e => e.status === 'New').length} new)
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-brand-border skeuo-card flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-brand-neutral absolute left-3.5 top-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by client name, email, organization, or subject..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl skeuo-input"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl skeuo-input font-semibold text-brand-text"
          >
            <option value="all">All Statuses ({enquiries.length})</option>
            <option value="New">New ({enquiries.filter(e => e.status === 'New').length})</option>
            <option value="Contacted">Contacted ({enquiries.filter(e => e.status === 'Contacted').length})</option>
            <option value="Resolved">Resolved ({enquiries.filter(e => e.status === 'Resolved').length})</option>
          </select>
        </div>
      </div>

      {/* Mobile Enquiries Cards List (< 768px) */}
      <div className="block md:hidden space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-brand-border p-8 text-center text-brand-muted text-xs skeuo-card">
            No inquiries found matching your filters.
          </div>
        ) : (
          filtered.map((enq) => (
            <div key={enq.id} className="bg-white p-4 rounded-2xl border border-brand-border skeuo-card space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-sm text-brand-text">{enq.name}</h4>
                  <p className="text-xs text-brand-muted flex items-center gap-1 mt-0.5">
                    <Building className="w-3 h-3 text-brand-neutral" />
                    <span>{enq.organization || 'Individual / Non-specified'}</span>
                  </p>
                </div>
                <select
                  value={enq.status}
                  onChange={(e) => handleUpdateStatus(enq.id, e.target.value)}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border skeuo-badge cursor-pointer ${
                    enq.status === 'New'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : enq.status === 'Contacted'
                        ? 'bg-[#F5ECE6] text-brand-accent border-[#D4CDC5]'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <div className="p-2.5 bg-brand-bg rounded-xl text-xs space-y-1">
                <p className="font-semibold text-brand-text truncate">{enq.subject}</p>
                <p className="text-[11px] text-brand-muted line-clamp-2">{enq.message}</p>
              </div>

              <div className="pt-1 flex items-center justify-between text-xs text-brand-muted">
                <span>{formatDate(enq.created_at)}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedEnquiry(enq)}
                    className="px-3 py-1.5 rounded-lg skeuo-btn-light text-xs font-semibold active:scale-95"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(enq.id)}
                    className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 skeuo-btn-light active:scale-95"
                    title="Delete Record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop & Tablet Table (>= 768px) */}
      <div className="hidden md:block bg-white rounded-2xl border border-brand-border skeuo-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="skeuo-table-header text-brand-muted uppercase tracking-wider font-semibold border-b border-brand-border">
              <tr>
                <th className="px-5 py-3.5">Client &amp; Organization</th>
                <th className="px-4 py-3.5">Subject / Equipment</th>
                <th className="px-4 py-3.5">Contact Details</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Date</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-brand-muted text-xs">
                    No inquiries found matching your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((enq) => (
                  <tr key={enq.id} className="hover:bg-[#F8F7F4] transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="min-w-0">
                        <p className="font-bold text-brand-text">{enq.name}</p>
                        <span className="text-[11px] text-brand-muted flex items-center gap-1">
                          <Building className="w-3 h-3 text-brand-neutral" />
                          <span>{enq.organization || 'Individual / Non-specified'}</span>
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 max-w-xs">
                      <p className="font-semibold text-brand-text line-clamp-1">{enq.subject}</p>
                      <p className="text-[11px] text-brand-muted line-clamp-1">{enq.message}</p>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap text-brand-text">
                      <div>
                        <a href={`mailto:${enq.email}`} className="text-brand-accent hover:underline block">
                          {enq.email}
                        </a>
                        {enq.phone && (
                          <a href={`tel:${enq.phone}`} className="text-[11px] text-brand-muted hover:text-brand-text block">
                            {enq.phone}
                          </a>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <select
                        value={enq.status}
                        onChange={(e) => handleUpdateStatus(enq.id, e.target.value)}
                        className={`text-[10px] font-bold px-2 py-1 rounded-full border skeuo-badge cursor-pointer ${
                          enq.status === 'New'
                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                            : enq.status === 'Contacted'
                              ? 'bg-[#F5ECE6] text-brand-accent border-[#D4CDC5]'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap text-brand-muted text-[11px]">
                      {formatDate(enq.created_at)}
                    </td>

                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedEnquiry(enq)}
                          className="px-3 py-1 rounded-lg skeuo-btn-light text-xs font-semibold active:scale-95"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(enq.id)}
                          className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 skeuo-btn-light active:scale-95"
                          title="Delete Record"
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

      {/* Detail Slideout / Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-xl w-full p-4 sm:p-6 skeuo-modal space-y-4 sm:space-y-5 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-brand-border pb-3">
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border skeuo-badge ${
                  selectedEnquiry.status === 'New' 
                    ? 'bg-rose-50 text-rose-700 border-rose-200' 
                    : selectedEnquiry.status === 'Contacted' 
                      ? 'bg-[#F5ECE6] text-brand-accent border-[#D4CDC5]' 
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}>
                  {selectedEnquiry.status}
                </span>
                <span className="text-xs text-brand-muted">
                  Submitted {formatDate(selectedEnquiry.created_at)}
                </span>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-1.5 rounded-xl text-brand-neutral hover:text-brand-text skeuo-btn-light active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-neutral block">
                  Client / Organization
                </span>
                <p className="text-base font-bold text-brand-text mt-0.5">
                  {selectedEnquiry.name}
                </p>
                <p className="text-xs text-brand-muted">
                  {selectedEnquiry.organization || 'No organization provided'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 p-3 bg-brand-bg rounded-xl border border-brand-border skeuo-well">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-neutral block">
                    Email Address
                  </span>
                  <a href={`mailto:${selectedEnquiry.email}`} className="font-semibold text-brand-accent hover:underline mt-0.5 block break-all">
                    {selectedEnquiry.email}
                  </a>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-neutral block">
                    Phone Number
                  </span>
                  <a href={`tel:${selectedEnquiry.phone}`} className="font-semibold text-brand-text hover:underline mt-0.5 block">
                    {selectedEnquiry.phone || 'N/A'}
                  </a>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-neutral block">
                  Subject
                </span>
                <p className="font-bold text-brand-text text-sm mt-0.5">
                  {selectedEnquiry.subject}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-neutral block mb-1">
                  Client Requirements / Message
                </span>
                <div className="p-3.5 sm:p-4 bg-brand-bgSecondary/40 border border-brand-border rounded-xl text-brand-text leading-relaxed whitespace-pre-wrap font-sans text-xs skeuo-well">
                  {selectedEnquiry.message}
                </div>
              </div>

              {/* Status Update Controls */}
              <div className="pt-2 border-t border-brand-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-brand-text">Set Status:</span>
                  <button
                    onClick={() => handleUpdateStatus(selectedEnquiry.id, 'New')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border skeuo-badge active:scale-95 ${
                      selectedEnquiry.status === 'New' ? 'bg-rose-50 border-rose-300 text-rose-700 font-bold' : 'border-brand-border'
                    }`}
                  >
                    New
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedEnquiry.id, 'Contacted')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border skeuo-badge active:scale-95 ${
                      selectedEnquiry.status === 'Contacted' ? 'bg-[#F5ECE6] border-[#D4CDC5] text-brand-accent font-bold' : 'border-brand-border'
                    }`}
                  >
                    Contacted
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedEnquiry.id, 'Resolved')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border skeuo-badge active:scale-95 ${
                      selectedEnquiry.status === 'Resolved' ? 'bg-emerald-50 border-emerald-300 text-emerald-700 font-bold' : 'border-brand-border'
                    }`}
                  >
                    Resolved
                  </button>
                </div>

                <a
                  href={`mailto:${selectedEnquiry.email}?subject=${encodeURIComponent(`RE: ${selectedEnquiry.subject}`)}`}
                  className="px-4 py-2 rounded-xl skeuo-btn-accent text-white text-xs font-semibold text-center active:scale-[0.98]"
                >
                  Reply via Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
