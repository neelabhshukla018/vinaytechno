import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = "", isDark = false, iconOnly = false, size = "md" }) {
  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12"
  };

  return (
    <Link to="/" className={`inline-flex items-center gap-3 group transition-opacity hover:opacity-95 ${className}`}>
      {/* SVG Monogram Emblem */}
      <div className={`relative flex-shrink-0 ${iconSizes[size] || iconSizes.md} rounded-xl overflow-hidden shadow-subtle border border-brand-blue/20`}>
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="64" height="64" fill="#142B45" />
          <rect x="2" y="2" width="60" height="60" rx="12" stroke="#2563EB" strokeOpacity="0.4" strokeWidth="2" />
          
          {/* Circuit nodes & paths */}
          <circle cx="14" cy="18" r="2.5" fill="#38BDF8" />
          <line x1="14" y1="18" x2="23" y2="18" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx="50" cy="46" r="2.5" fill="#38BDF8" />
          <line x1="41" y1="46" x2="50" y2="46" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="2 2" />
          
          {/* Dual Interlocking S paths */}
          <path d="M30 18 C22 18, 17 22, 17 27 C17 33, 27 34, 27 39 C27 43, 22 45, 17 44" 
                stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M47 20 C42 19, 37 21, 37 25 C37 30, 47 31, 47 37 C47 42, 42 46, 34 46" 
                stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="2.2" fill="#FFFFFF" />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span className={`font-heading font-extrabold tracking-tight text-lg sm:text-xl ${isDark ? 'text-white' : 'text-brand-navy'}`}>
              SS
            </span>
            <span className="font-heading font-extrabold tracking-tight text-lg sm:text-xl text-brand-blue">
              TECHNOLOGY
            </span>
          </div>
          <span className={`text-[10px] tracking-wider uppercase font-semibold mt-0.5 ${isDark ? 'text-slate-400' : 'text-brand-muted'}`}>
            Lab &amp; Industrial Systems
          </span>
        </div>
      )}
    </Link>
  );
}
