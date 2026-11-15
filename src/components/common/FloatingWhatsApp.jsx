import React, { useState } from 'react';
import { useData } from '../../context/DataContext';

export default function FloatingWhatsApp() {
  const { companyProfile } = useData();
  const [isHovered, setIsHovered] = useState(false);

  // Normalize phone to digits for wa.me link
  const rawPhone = companyProfile?.phone || '8707486915';
  const cleanDigits = rawPhone.replace(/\D/g, '');
  const waNumber = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;

  const defaultMsg = encodeURIComponent(
    'Hello SS Technology, I would like to inquire about laboratory & industrial equipment.'
  );
  const waUrl = `https://wa.me/${waNumber}?text=${defaultMsg}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3 pointer-events-none">
      {/* Tooltip badge on hover or subtle callout */}
      <div
        className={`hidden sm:flex items-center gap-2 bg-white text-brand-text px-3.5 py-2 rounded-2xl skeuo-card text-xs font-semibold transition-all duration-300 origin-right ${isHovered
          ? 'opacity-100 scale-100 translate-x-0 pointer-events-auto'
          : 'opacity-0 scale-95 translate-x-2 pointer-events-none'
          }`}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span>Chat on WhatsApp: +91 87074 86915</span>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SS Technology on WhatsApp"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="pointer-events-auto relative group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.4),0_8px_20px_-2px_rgba(16,185,129,0.4),0_2px_4px_rgba(0,0,0,0.1)] hover:bg-[#20ba59] hover:scale-105 active:scale-95 active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.25)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-300 cursor-pointer"
      >
        {/* Pulsing ring animation */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 group-hover:opacity-60 animate-ping pointer-events-none" />

        {/* WhatsApp Official SVG Icon */}
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 sm:w-7 sm:h-7 relative z-10 drop-shadow-sm"
          fill="currentColor"
        >
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.5c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.47c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.18-.47-.3z" />
        </svg>

        {/* Online Status Dot */}
        <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-white rounded-full flex items-center justify-center shadow">
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
        </span>
      </a>
    </div>
  );
}
