import React, { useState } from 'react';
import { Product, PageRoute } from '../types';

interface ProductDetailPageProps {
  product: Product;
  onAddToCart: (product: Product, weight: string, price: number, quantity: number) => void;
  onNavigate: (route: PageRoute) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onAddToCart,
  onNavigate,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [selectedWeight, setSelectedWeight] = useState<string>(
    product.weightOptions[0]?.weight || '250g'
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [addedToast, setAddedToast] = useState<boolean>(false);

  // Accordion open states
  const [openAccordions, setOpenAccordions] = useState<{ [key: string]: boolean }>({
    tasting: true,
    provenance: false,
    harvest: false,
  });

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const currentWeightOption =
    product.weightOptions.find((opt) => opt.weight === selectedWeight) ||
    product.weightOptions[0];

  const currentPrice = currentWeightOption ? currentWeightOption.price : product.basePrice;

  const handleAllocation = () => {
    onAddToCart(product, selectedWeight, currentPrice, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  return (
    <div className="w-full pt-28 pb-24 px-4 md:px-16 max-w-7xl mx-auto">
      {/* Toast Notification */}
      {addedToast && (
        <div className="fixed top-20 right-6 z-50 glass-elevated border border-[#e9c177]/40 px-5 py-3 rounded-lg flex items-center gap-3 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          <span className="material-symbols-outlined text-[#ffb595]">check_circle</span>
          <div>
            <p className="font-headline-sm text-sm text-[#fffeff]">Allocation Secured</p>
            <p className="font-data-mono text-xs text-[#e9c177]">
              {quantity} × {product.name} ({selectedWeight}) reserved in vault.
            </p>
          </div>
        </div>
      )}

      {/* Back to Collection Link */}
      <button
        onClick={() => onNavigate('collection')}
        className="inline-flex items-center gap-2 text-xs font-label-caps text-[#dcc1b6] hover:text-[#ffb595] transition-colors mb-8 cursor-pointer"
      >
        <span className="material-symbols-outlined text-sm">arrow_back</span>
        <span>Back to Seasonal Collection</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        
        {/* Left Column: Bento Image Gallery + Product Narrative & Accordions */}
        <div className="lg:col-span-7 space-y-10">
          
          {/* 3-Image Bento Gallery */}
          <div className="space-y-4">
            {/* Primary Large View */}
            <div className="relative h-80 sm:h-96 md:h-[480px] w-full rounded-2xl overflow-hidden glass-surface border border-[#e9c177]/20 bg-[#1d1b1a]">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/60 via-transparent to-transparent pointer-events-none" />
              
              {/* Image Number Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 glass-elevated rounded text-xs font-data-mono text-[#ffb595] border border-[#ffb595]/30">
                  {product.number}
                </span>
              </div>
            </div>

            {/* Thumbnail Selectors */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`h-24 sm:h-28 rounded-xl overflow-hidden glass-surface border transition-all cursor-pointer ${
                      selectedImageIndex === idx
                        ? 'border-[#ffb595] shadow-[0_0_12px_rgba(255,181,149,0.4)] scale-100'
                        : 'border-[#e9c177]/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Header & Narrative */}
          <div className="space-y-6">
            <div>
              <span className="font-label-caps text-xs text-[#e9c177] tracking-widest uppercase block mb-2">
                {product.provenance}
              </span>
              <h1 className="font-headline-lg text-3xl sm:text-4xl md:text-5xl text-[#ffdea7] mb-2 leading-tight">
                {product.name}
              </h1>
              <p className="font-label-caps text-xs text-[#a38c82]">
                {product.subtitle}
              </p>
            </div>

            {/* Quote block */}
            <div className="glass-ambient p-5 rounded-lg border-l-2 border-[#b85c2e]">
              <p className="font-body-italic text-[#ffdbcb] text-base md:text-lg">
                "The flame does not merely cook; it converses with the ingredients."
              </p>
            </div>

            {/* Detailed Body Paragraphs */}
            <div className="space-y-4 font-body-md text-[#dcc1b6] text-base leading-relaxed">
              {product.detailedDescription?.map((para, i) => (
                <p key={i}>{para}</p>
              )) || <p>{product.description}</p>}
            </div>
          </div>

          {/* Ember Thread Animated Divider */}
          <div className="ember-thread" />

          {/* Interactive Accordions */}
          <div className="space-y-4">
            
            {/* Accordion 1: Tasting Notes & Usage */}
            <div className="glass-surface rounded-xl overflow-hidden border border-[#e9c177]/15">
              <button
                onClick={() => toggleAccordion('tasting')}
                className="w-full p-5 text-left flex items-center justify-between font-headline-sm text-lg text-[#e6e1df] hover:text-[#ffb595] transition-colors cursor-pointer"
                aria-expanded={openAccordions.tasting}
              >
                <span>Tasting Notes & Usage</span>
                <span className="material-symbols-outlined text-[#ffb595] transition-transform duration-300">
                  {openAccordions.tasting ? 'remove' : 'add'}
                </span>
              </button>
              {openAccordions.tasting && (
                <div className="px-5 pb-5 pt-1 border-t border-[#e9c177]/10 font-body-md text-sm text-[#dcc1b6] leading-relaxed space-y-3">
                  <p>{product.tastingNotes || 'Complex floral and earthy notes that emerge beautifully when tempered in hot ghee or sesame oil.'}</p>
                  <p className="text-xs font-label-caps text-[#e9c177]">
                    Suggested Pairing: Steamed idlis, slow-cooked dal, or finished over heirloom sambar.
                  </p>
                </div>
              )}
            </div>

            {/* Accordion 2: Provenance Details */}
            <div className="glass-surface rounded-xl overflow-hidden border border-[#e9c177]/15">
              <button
                onClick={() => toggleAccordion('provenance')}
                className="w-full p-5 text-left flex items-center justify-between font-headline-sm text-lg text-[#e6e1df] hover:text-[#ffb595] transition-colors cursor-pointer"
                aria-expanded={openAccordions.provenance}
              >
                <span>Provenance Details</span>
                <span className="material-symbols-outlined text-[#ffb595] transition-transform duration-300">
                  {openAccordions.provenance ? 'remove' : 'add'}
                </span>
              </button>
              {openAccordions.provenance && (
                <div className="px-5 pb-5 pt-1 border-t border-[#e9c177]/10 font-body-md text-sm text-[#dcc1b6] leading-relaxed space-y-2">
                  <p>{product.provenanceDetails || 'Directly sourced from ancestral soil farming belts in Karnataka and Tamil Nadu.'}</p>
                  <div className="flex items-center gap-2 text-xs font-data-mono text-[#ffb595] pt-2">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Origin: {product.originDistrict || 'Karnataka & Tamil Nadu, India'}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Accordion 3: Harvest & Mill Report */}
            <div className="glass-surface rounded-xl overflow-hidden border border-[#e9c177]/15">
              <button
                onClick={() => toggleAccordion('harvest')}
                className="w-full p-5 text-left flex items-center justify-between font-headline-sm text-lg text-[#e6e1df] hover:text-[#ffb595] transition-colors cursor-pointer"
                aria-expanded={openAccordions.harvest}
              >
                <span>Harvest & Mill Report</span>
                <span className="material-symbols-outlined text-[#ffb595] transition-transform duration-300">
                  {openAccordions.harvest ? 'remove' : 'add'}
                </span>
              </button>
              {openAccordions.harvest && (
                <div className="px-5 pb-5 pt-1 border-t border-[#e9c177]/10 font-body-md text-sm text-[#dcc1b6] leading-relaxed space-y-3">
                  <p>{product.processDetails || 'Slow-milled in hand-carved black granite mortars with zero thermal degradation.'}</p>
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="glass-ambient p-2.5 rounded text-xs font-data-mono">
                      <span className="text-[#a38c82] block">Batch Allocation:</span>
                      <span className="text-[#ffdea7] font-semibold">{product.batchNo}</span>
                    </div>
                    <div className="glass-ambient p-2.5 rounded text-xs font-data-mono">
                      <span className="text-[#a38c82] block">Moisture Ratio:</span>
                      <span className="text-[#ffdea7] font-semibold">&lt; 8.2% Optimal</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Order Allocation Glass-Elevated Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="glass-elevated rounded-2xl p-6 sm:p-8 space-y-6 border border-[#e9c177]/25 shadow-2xl">
            
            {/* Header */}
            <div className="border-b border-[#e9c177]/15 pb-4">
              <span className="font-label-caps text-[11px] text-[#e9c177] uppercase tracking-widest block mb-1">
                HERITAGE ARCHIVE
              </span>
              <h2 className="font-headline-md text-2xl text-[#e6e1df]">Order Allocation</h2>
            </div>

            {/* Price & Batch Identification */}
            <div className="flex items-baseline justify-between">
              <div>
                <span className="font-data-mono text-3xl sm:text-4xl font-bold text-[#ffb595]">
                  ₹{currentPrice.toLocaleString('en-IN')}
                </span>
                <span className="font-data-mono text-xs text-[#a38c82] ml-2">
                  / {selectedWeight}
                </span>
              </div>
              <span className="font-data-mono text-xs text-[#e9c177] px-2.5 py-1 glass-ambient rounded border border-[#e9c177]/20">
                Batch No. {product.batchNo}
              </span>
            </div>

            {/* Weight Selector Pill Component */}
            <div className="space-y-2">
              <label className="font-label-caps text-xs text-[#dcc1b6] block">
                Select Allocation Size
              </label>
              <div className="grid grid-cols-3 gap-2">
                {product.weightOptions.map((option) => {
                  const isSelected = selectedWeight === option.weight;
                  return (
                    <button
                      key={option.weight}
                      onClick={() => setSelectedWeight(option.weight)}
                      className={`py-2.5 px-3 rounded-lg font-data-mono text-xs font-semibold transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? 'bg-[#b85c2e] text-[#ffffff] border border-[#ffb595] shadow-[0_0_10px_rgba(184,92,46,0.6)]'
                          : 'glass-ambient text-[#dcc1b6] hover:text-[#ffb595] border border-[#e9c177]/15 hover:border-[#e9c177]/35'
                      }`}
                    >
                      <div>{option.weight}</div>
                      <div className="text-[10px] opacity-80 mt-0.5">
                        ₹{option.price.toLocaleString('en-IN')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="space-y-2">
              <label className="font-label-caps text-xs text-[#dcc1b6] block">
                Quantity Allocation
              </label>
              <div className="flex items-center justify-between glass-surface p-2 rounded-lg border border-[#e9c177]/20 max-w-[160px]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="w-8 h-8 rounded flex items-center justify-center text-[#dcc1b6] hover:text-[#ffb595] hover:bg-[#3b3937] transition-colors disabled:opacity-30 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <span className="material-symbols-outlined text-sm">remove</span>
                </button>
                <span className="font-data-mono text-base font-bold text-[#fffeff]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded flex items-center justify-center text-[#dcc1b6] hover:text-[#ffb595] hover:bg-[#3b3937] transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                </button>
              </div>
            </div>

            {/* Ember Thread Divider */}
            <div className="ember-thread" />

            {/* Secure Allocation CTA Button with Ember Glow */}
            <div className="space-y-3">
              <button
                onClick={handleAllocation}
                className="w-full btn-primary py-4 font-label-caps text-label-caps font-bold tracking-wider flex items-center justify-center gap-2 group cursor-pointer pulse-ember"
              >
                <span>SECURE ALLOCATION</span>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>

              <button
                onClick={() => {
                  handleAllocation();
                  onNavigate('checkout');
                }}
                className="w-full btn-secondary py-3 font-label-caps text-xs text-center cursor-pointer"
              >
                Instant Checkout
              </button>
            </div>

            {/* Trust Markers & Assurances */}
            <div className="border-t border-[#e9c177]/15 pt-5 space-y-3">
              <div className="flex items-center gap-3 text-xs text-[#dcc1b6]">
                <span className="material-symbols-outlined text-[#e9c177] text-base">
                  verified
                </span>
                <span>100% Certified Organic & Single Origin</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#dcc1b6]">
                <span className="material-symbols-outlined text-[#e9c177] text-base">
                  local_shipping
                </span>
                <span>Ships in temperature-stabilized heritage packaging</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#dcc1b6]">
                <span className="material-symbols-outlined text-[#e9c177] text-base">
                  history_edu
                </span>
                <span>Accompanied by signed Harvest Batch Certificate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
