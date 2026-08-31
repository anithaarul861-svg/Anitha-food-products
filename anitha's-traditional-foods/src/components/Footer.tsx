import React from 'react';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#0f0e0d] border-t border-[#e9c177]/20 py-12 px-4 md:px-16 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        {/* Brand & Slogan */}
        <div className="col-span-1 flex flex-col gap-2">
          <button
            onClick={() => onNavigate('heritage')}
            className="font-headline-sm text-[24px] text-[#ffb595] tracking-tight hover:text-[#ffdea7] text-left cursor-pointer transition-colors"
          >
            Anitha's
          </button>
          <p className="font-body-md text-sm text-[#dcc1b6]">
            The Flame of Tradition. Crafting heritage into every jar.
          </p>
          <p className="font-data-mono text-xs text-[#e9c177]/70 mt-2">
            © 2024–2026 Anitha's Traditional Foods. All rights reserved.
          </p>
        </div>

        {/* Links Navigation */}
        <div className="col-span-1 md:col-span-3 flex flex-wrap gap-6 md:gap-10 justify-start md:justify-end items-center pt-2">
          <button
            onClick={() => onNavigate('heritage')}
            className="font-body-md text-sm text-[#dcc1b6] hover:text-[#ffb595] transition-colors cursor-pointer"
          >
            The Heritage
          </button>
          <button
            onClick={() => onNavigate('provenance')}
            className="font-body-md text-sm text-[#dcc1b6] hover:text-[#ffb595] transition-colors cursor-pointer"
          >
            Sourcing & Provenance
          </button>
          <button
            onClick={() => onNavigate('artisan')}
            className="font-body-md text-sm text-[#dcc1b6] hover:text-[#ffb595] transition-colors cursor-pointer"
          >
            Artisan Guilds
          </button>
          <button
            onClick={() => onNavigate('collection')}
            className="font-body-md text-sm text-[#dcc1b6] hover:text-[#ffb595] transition-colors cursor-pointer"
          >
            Collection
          </button>
          <a
            href="#shipping"
            onClick={(e) => {
              e.preventDefault();
              alert("Anitha's Heritage Vault ships in temperature-stabilized insulated terracotta packs with provenance seals across India and worldwide.");
            }}
            className="font-body-md text-sm text-[#dcc1b6] hover:text-[#ffb595] transition-colors cursor-pointer"
          >
            Shipping & Vault
          </a>
          <a
            href="#legal"
            onClick={(e) => {
              e.preventDefault();
              alert("Authentic Geographical Indication Certified. No artificial preservatives, fillers, or industrial food colorings.");
            }}
            className="font-body-md text-sm text-[#dcc1b6] hover:text-[#ffb595] transition-colors cursor-pointer"
          >
            Legal & G.I. Certifications
          </a>
        </div>
      </div>
    </footer>
  );
};
