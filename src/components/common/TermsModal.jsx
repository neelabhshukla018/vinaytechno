import React from 'react';
import { X, ShieldCheck, FileText, CheckCircle2, Lock, Truck, Award } from 'lucide-react';

export default function TermsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[88vh] sm:max-h-[85vh] flex flex-col skeuo-modal overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 bg-[#242220] text-white flex items-center justify-between border-b border-[#383431] flex-shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#B96840]/20 border border-[#B96840]/30 flex items-center justify-center text-brand-accent skeuo-icon-well flex-shrink-0">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold">Privacy Policy &amp; Terms of Supply</h3>
              <p className="text-[11px] sm:text-xs text-slate-300">SS Technology • Institutional Standards &amp; Client Rights</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] active:scale-95 focus:outline-none flex-shrink-0"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {/* Section 1 */}
          <div>
            <h4 className="text-base font-bold text-brand-text flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-brand-accent" />
              <span>1. Institutional Quotations &amp; Tenders</span>
            </h4>
            <p className="text-xs text-slate-600">
              Proforma quotations and official equipment estimates issued by SS Technology are valid for 30 calendar days from the date of issue unless specified otherwise. We honor approved Government e-Marketplace (GeM) purchase orders, State Technical Education directorate contracts, and institutional procurement norms.
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h4 className="text-base font-bold text-brand-text flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-brand-accent" />
              <span>2. Warranty &amp; Calibration Standards</span>
            </h4>
            <p className="text-xs text-slate-600">
              Every equipment setup, electrician trainer board, motor-generator bench, and precision measuring tool is covered by a <strong>12-Month Standard Warranty</strong> against manufacturing and assembly defects. Each unit is supplied with verified inspection certificates conforming to relevant DGT / NCVT syllabus requirements.
            </p>
          </div>

          {/* Section 3 */}
          <div>
            <h4 className="text-base font-bold text-brand-text flex items-center gap-2 mb-2">
              <Truck className="w-4 h-4 text-brand-accent" />
              <span>3. Packaging, Freight &amp; Safe Transit</span>
            </h4>
            <p className="text-xs text-slate-600">
              Consignments are packed in heavy-duty wooden crates with vibration-damped protective liners. Dispatches are routed via insured national logistics carriers directly to polytechnics, ITIs, engineering colleges, and industrial workshops across India.
            </p>
          </div>

          {/* Section 4 */}
          <div>
            <h4 className="text-base font-bold text-brand-text flex items-center gap-2 mb-2">
              <Lock className="w-4 h-4 text-brand-accent" />
              <span>4. Data Privacy Policy</span>
            </h4>
            <p className="text-xs text-slate-600">
              Personal and institutional contact data collected through this website (name, email address, phone/WhatsApp number, college name, and quotation specifications) is used exclusively for quotation processing, order fulfillment, and client support by SS Technology. We never sell, lease, or distribute customer details to third-party marketing entities.
            </p>
          </div>

          {/* Section 5 */}
          <div className="pt-2 border-t border-brand-border text-xs text-brand-muted">
            <p>
              Registered Office: RajaRam Market Shop No -02 Basement PrayagRaj Road Payagipur Sultanpur - 228001, India. For inquiries regarding contracts or policies, email <a href="mailto:sst3052020@gmail.com" className="text-brand-accent font-semibold hover:underline">sst3052020@gmail.com</a>.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-brand-border flex items-center justify-between text-xs text-brand-muted flex-shrink-0">
          <span>Official Corporate Governance</span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl skeuo-btn-accent text-xs font-semibold active:scale-[0.98]"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
