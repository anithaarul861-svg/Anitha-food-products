import React from 'react';

interface MobileFilterSheetProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  priceSort: 'featured' | 'price-low' | 'price-high';
  onSelectPriceSort: (sort: 'featured' | 'price-low' | 'price-high') => void;
  categories: string[];
}

export const MobileFilterSheet: React.FC<MobileFilterSheetProps> = ({
  isOpen,
  onClose,
  selectedCategory,
  onSelectCategory,
  priceSort,
  onSelectPriceSort,
  categories,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden md:hidden" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#0f0e0d]/80 backdrop-blur-sm" onClick={onClose} />

      <div className="fixed inset-x-0 bottom-0 max-h-[85vh] glass-elevated border-t border-[#e9c177]/25 rounded-t-2xl p-6 overflow-y-auto space-y-6 animate-in slide-in-from-bottom duration-300">
        <div className="flex items-center justify-between border-b border-[#e9c177]/15 pb-4">
          <div>
            <span className="font-label-caps text-[10px] text-[#e9c177] uppercase tracking-widest">
              Catalog Refinement
            </span>
            <h3 className="font-headline-sm text-xl text-[#e6e1df]">Filter & Sort</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#dcc1b6] hover:text-[#ffb595]"
            aria-label="Close filter options"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        {/* Category Filters */}
        <div className="space-y-3">
          <label className="font-label-caps text-xs text-[#e9c177] block">Category</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 rounded-full font-label-caps text-xs transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#b85c2e] text-[#141312] font-semibold border border-[#ffb595]'
                    : 'glass-ambient text-[#dcc1b6] hover:text-[#ffb595] border border-[#e9c177]/15'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Sort Options */}
        <div className="space-y-3">
          <label className="font-label-caps text-xs text-[#e9c177] block">Sort Allocation</label>
          <div className="space-y-2">
            {[
              { id: 'featured', label: 'Archival Sequence (Featured)' },
              { id: 'price-low', label: 'Value: Low to High' },
              { id: 'price-high', label: 'Value: High to Low' },
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => onSelectPriceSort(option.id as any)}
                className={`w-full text-left p-3 rounded-lg font-body-md text-sm transition-colors flex items-center justify-between ${
                  priceSort === option.id
                    ? 'bg-[#2b2a28] text-[#ffb595] border border-[#ffb595]/30'
                    : 'glass-ambient text-[#dcc1b6] hover:text-[#e6e1df] border border-[#e9c177]/10'
                }`}
              >
                <span>{option.label}</span>
                {priceSort === option.id && (
                  <span className="material-symbols-outlined text-sm text-[#ffb595]">check</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={onClose}
            className="w-full btn-primary py-3 font-label-caps text-xs text-center cursor-pointer"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};
