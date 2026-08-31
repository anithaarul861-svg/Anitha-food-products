import React from 'react';
import { PageRoute } from '../types';

interface ProvenancePageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ProvenancePage: React.FC<ProvenancePageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full pt-28 pb-20 px-4 md:px-16 max-w-7xl mx-auto">
      {/* Title & Introduction */}
      <header className="mb-16 text-center max-w-3xl mx-auto">
        <span className="font-label-caps text-label-caps text-[#e9c177] mb-3 block">
          HERITAGE CHRONICLES
        </span>
        <h1 className="font-headline-xl text-4xl md:text-6xl text-[#ffdea7] mb-4">
          Provenance
        </h1>
        <p className="font-body-lg text-lg md:text-xl text-[#dcc1b6]">
          Roots deep in red earth. Flavors refined by time, wood embers, and ancient granitic stone.
        </p>
      </header>

      {/* Ember Thread Motif */}
      <div className="ember-thread max-w-4xl mx-auto mb-16" />

      {/* Chapter 01: THE HEARTH */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3">
            <span className="font-label-caps text-xs text-[#ffb595] px-2.5 py-1 glass-surface rounded border border-[#ffb595]/30">
              CHAPTER 01
            </span>
            <span className="font-label-caps text-xs text-[#a38c82]">THE HEARTH</span>
          </div>

          <h2 className="font-headline-lg text-3xl md:text-4xl text-[#e6e1df]">
            Where the Fire Began
          </h2>

          <p className="font-body-md text-[#dcc1b6] leading-relaxed">
            Centuries before modern shortcuts, flavor was earned through patience. Our recipes trace back to an era when spices were sun-dried on terracotta rooftops, stone-ground with steady hands, and simmered over slow tamarind and neem embers.
          </p>

          <p className="font-body-md text-[#dcc1b6] leading-relaxed">
            In our ancestral kitchens in Tamil Nadu and Karnataka, the hearth was regarded as a sacred precinct. Ingredients were not measured by sterile grams, but by lunar timing, aroma shifts, and the crackle of cold-pressed sesame oil against hot iron.
          </p>

          <div className="glass-ambient p-5 rounded-lg border-l-2 border-[#b85c2e]">
            <p className="font-body-italic text-[#ffdbcb] text-base">
              "To hasten the flame is to silence the memory of the seed. True heat waits for the oil to surrender."
            </p>
            <span className="font-label-caps text-xs text-[#e9c177] mt-2 block">
              — Anitha Ammal, Ancestral Recipe Keeper
            </span>
          </div>
        </div>

        <div className="glass-surface p-3 rounded-2xl border border-[#e9c177]/20 relative overflow-hidden group">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_R8wrcpy4CaFaw9GdcQ7y_MMdrCFrnSbn8TY-uflluAxbwnQeYTBM3n5NVCGr2Yd8OF6PEHBB8xqD-iReN34JalOF7hGktwwDYoloVT_YzFRwt-3JnXUStpiffY7nPsGEhfK740F2SLdEQnojQBXO6BTUOhgbYWXVSQh4wXMe1hLpHtDteYMPkjqkZYTHG_bx15nH7rnuJ7IYe3Sd06-z4io11v_ipCCgk6JZpM_92g3ci0EZCj5oUQ"
            alt="Ancestral Hearth & Embers"
            className="w-full h-96 object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="font-label-caps text-[11px] text-[#ffdea7] block">ARCHIVAL ARTIFACT</span>
            <span className="font-headline-sm text-sm text-[#e6e1df]">Hardwood Hearth Cookery, Est. 1892</span>
          </div>
        </div>
      </section>

      {/* Ember Thread Motif */}
      <div className="ember-thread max-w-4xl mx-auto mb-16" />

      {/* Chapter 02: THE PROCESS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="order-2 lg:order-1 glass-surface p-3 rounded-2xl border border-[#e9c177]/20 relative overflow-hidden group">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXkDSLCgnm8gIai8xPtB1DTZ3Uy8jGSREVmvbh4uhe7aVB9_psGXAqPc_EqXUE3bI0x1y7wISg97URyyuwCTic9S5l3Q2H-rpXePUW2AVTTlt8PnFo9bORi_u7jZ_fxneQGmKoi8JqF-cVWyyxtHQF9Ilr95IICanXPyabjnkFcLcpnwRII7oI41nS4730JbK5ZECe5Uim_xg-_d27KmYfXd7GqgdHgRkBeJSoQyy8cOhqMyoHiGEr4A"
            alt="Granite stone-milling"
            className="w-full h-96 object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="font-label-caps text-[11px] text-[#ffdea7] block">SLOW STONE-MILLING</span>
            <span className="font-headline-sm text-sm text-[#e6e1df]">Granite Mortar Thermal Preservation</span>
          </div>
        </div>

        <div className="order-1 lg:order-2 space-y-6">
          <div className="inline-flex items-center gap-3">
            <span className="font-label-caps text-xs text-[#ffb595] px-2.5 py-1 glass-surface rounded border border-[#ffb595]/30">
              CHAPTER 02
            </span>
            <span className="font-label-caps text-xs text-[#a38c82]">THE PROCESS</span>
          </div>

          <h2 className="font-headline-lg text-3xl md:text-4xl text-[#e6e1df]">
            Patience Etched in Stone
          </h2>

          <p className="font-body-md text-[#dcc1b6] leading-relaxed">
            Every batch is stone-ground on heavy granitic mills turning at sub-thermal speeds. High-speed industrial pulverizers heat the spice to over 65°C, destroying ethereal aromatic terpenes before they ever reach your home.
          </p>

          <p className="font-body-md text-[#dcc1b6] leading-relaxed">
            By grinding below 28°C on unpolished Madurai black stone, the essential oils remain bound to the grain structure, waiting to release their explosive fragrance only when they touch hot oil in your skillet.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="glass-ambient p-4 rounded border border-[#e9c177]/10">
              <span className="font-data-mono text-2xl text-[#ffb595] font-bold block">&lt; 28°C</span>
              <span className="font-label-caps text-xs text-[#a38c82]">Milling Temperature</span>
            </div>
            <div className="glass-ambient p-4 rounded border border-[#e9c177]/10">
              <span className="font-data-mono text-2xl text-[#e9c177] font-bold block">100%</span>
              <span className="font-label-caps text-xs text-[#a38c82]">Volatile Oil Retention</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Vault Footer */}
      <section className="text-center py-12 glass-elevated rounded-2xl border border-[#e9c177]/25 p-8 max-w-3xl mx-auto mt-16">
        <h3 className="font-headline-md text-2xl md:text-3xl text-[#ffdea7] mb-3">
          Experience the Difference
        </h3>
        <p className="font-body-md text-[#dcc1b6] text-sm mb-6 max-w-lg mx-auto">
          Explore our seasonal reserve of stone-ground single-origin spices, slow-aged mango preserves, and wood-fired saffron ghee.
        </p>
        <button
          onClick={() => onNavigate('collection')}
          className="btn-primary px-8 py-3.5 font-label-caps text-label-caps text-[#141312] font-semibold cursor-pointer pulse-ember"
        >
          EXPLORE THE COLLECTION
        </button>
      </section>
    </div>
  );
};
