import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = "", isDark = false, iconOnly = false, size = "md" }) {
  const iconSizes = {
    sm: "w-9 h-9",
    md: "w-11 h-11",
    lg: "w-13 h-13 sm:w-14 sm:h-14"
  };

  return (
    <Link to="/" className={`inline-flex items-center gap-3 sm:gap-3.5 group transition-opacity hover:opacity-95 ${className}`}>
      {/* Soft Skeuomorphic Interlocking SS Emblem Badge with Balanced Spacing */}
      <div
        className={`relative flex-shrink-0 ${iconSizes[size] || iconSizes.md} rounded-xl sm:rounded-2xl overflow-hidden p-1 sm:p-1.5 transition-transform duration-300 group-hover:scale-105 shadow-skeuo-card ${
          isDark
            ? 'bg-gradient-to-b from-[#FAF9F6] to-[#ECEAE4] border border-white/20'
            : 'bg-gradient-to-b from-[#FAF9F6] to-[#ECEAE4] border border-[#DDD9D0]'
        }`}
      >
        <img
          src="/logo-mark.png"
          alt="SS Technology Emblem"
          className="w-full h-full object-contain filter drop-shadow-xs"
          loading="eager"
        />
      </div>

      {!iconOnly && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1.5 leading-none">
            <span className={`font-heading font-extrabold tracking-tight text-lg sm:text-xl ${isDark ? 'text-white' : 'text-brand-navy'}`}>
              SS
            </span>
            <span className="font-heading font-extrabold tracking-tight text-lg sm:text-xl text-brand-blue">
              TECHNOLOGY
            </span>
          </div>
          <span className={`text-[10px] sm:text-[11px] tracking-wider uppercase font-semibold mt-1 ${isDark ? 'text-slate-400' : 'text-brand-muted'}`}>
            Lab &amp; Industrial Systems
          </span>
        </div>
      )}
    </Link>
  );
}
