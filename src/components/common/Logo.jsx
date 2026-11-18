import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = "", isDark = false, iconOnly = false, size = "md" }) {
  const sizeConfigs = {
    sm: {
      icon: "w-9 h-9",
      badgePadding: "p-0.5",
      badgeRadius: "rounded-xl",
      gap: "gap-2.5",
      title: "text-base sm:text-lg",
      subtitle: "text-[9px] sm:text-[9.5px] mt-0.5",
    },
    md: {
      icon: "w-11 h-11",
      badgePadding: "p-1",
      badgeRadius: "rounded-xl sm:rounded-2xl",
      gap: "gap-3 sm:gap-3.5",
      title: "text-lg sm:text-xl",
      subtitle: "text-[10px] sm:text-[11px] mt-0.5",
    },
    lg: {
      icon: "w-12 h-12 sm:w-14 sm:h-14",
      badgePadding: "p-1 sm:p-1.5",
      badgeRadius: "rounded-2xl",
      gap: "gap-3 sm:gap-4",
      title: "text-lg sm:text-2xl",
      subtitle: "text-[11px] sm:text-xs mt-0.5 sm:mt-1",
    },
  };

  const config = sizeConfigs[size] || sizeConfigs.md;

  return (
    <Link
      to="/"
      className={`inline-flex items-center ${config.gap} group transition-opacity hover:opacity-95 ${className}`}
    >
      {/* Precision Engineering Monochrome SS Emblem Badge */}
      <div
        className={`relative flex-shrink-0 ${config.icon} ${config.badgeRadius} overflow-hidden ${config.badgePadding} transition-transform duration-300 group-hover:scale-105 ${
          isDark
            ? 'bg-[#171717] border border-[#3D3A37] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_2px_6px_rgba(0,0,0,0.4)]'
            : 'bg-[#171717] border border-brand-border shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_2px_4px_rgba(41,39,37,0.1)]'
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
        <div className="flex flex-col justify-center select-none">
          <div className="flex items-center gap-1.5 leading-none">
            <span className={`font-heading font-extrabold tracking-tight ${config.title} ${isDark ? 'text-white' : 'text-brand-text'}`}>
              SS
            </span>
            <span className={`font-heading font-extrabold tracking-tight ${config.title} text-brand-accent`}>
              TECHNOLOGY
            </span>
          </div>
          <span className={`tracking-wider uppercase font-semibold leading-tight ${config.subtitle} ${isDark ? 'text-[#A69B8D]' : 'text-brand-muted'}`}>
            Lab &amp; Industrial Systems
          </span>
        </div>
      )}
    </Link>
  );
}
