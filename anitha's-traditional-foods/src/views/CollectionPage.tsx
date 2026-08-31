import React, { useState, useMemo } from 'react';
import { Product, PageRoute } from '../types';
import { MobileFilterSheet } from '../components/MobileFilterSheet';

interface CollectionPageProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onNavigate: (route: PageRoute) => void;
  onQuickAcquire: (product: Product) => void;
}

export const CollectionPage: React.FC<CollectionPageProps> = ({
  products,
  onSelectProduct,
  onNavigate,
  onQuickAcquire,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceSort, setPriceSort] = useState<'featured' | 'price-low' | 'price-high'>('featured');
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const categories = ['All', 'Preserves', 'Elixirs', 'Spices', 'Utensils'];

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (priceSort === 'price-low') {
      list.sort((a, b) => a.basePrice - b.basePrice);
    } else if (priceSort === 'price-high') {
      list.sort((a, b) => b.basePrice - a.basePrice);
    }

    return list;
  }, [products, selectedCategory, priceSort]);

  const handleProductClick = (product: Product) => {
    onSelectProduct(product);
    onNavigate('product-detail');
  };

  return (
    <div className="w-full pt-28 pb-20 px-4 md:px-16 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-12 text-center max-w-3xl mx-auto">
        <span className="font-label-caps text-label-caps text-[#e9c177] mb-2 block">
          SEASONAL ALLOCATIONS
        </span>
        <h1 className="font-headline-xl text-4xl md:text-6xl text-[#ffdea7] mb-4">
          The Collection
        </h1>
        <p className="font-body-lg text-lg text-[#dcc1b6]">
          Ancestral recipes, preserved in glass and shadow.
        </p>
      </header>

      {/* Filter Tabs & Mobile Trigger */}
      <div className="flex justify-between items-center mb-12 border-b border-[#e9c177]/15 pb-4">
        {/* Desktop Category Pills */}
        <div className="hidden md:flex items-center gap-3">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full font-label-caps text-xs transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#b85c2e] text-[#141312] font-semibold border border-[#ffb595] shadow-[0_0_12px_rgba(184,92,46,0.5)]'
                    : 'glass-ambient text-[#dcc1b6] hover:text-[#ffb595] border border-[#e9c177]/15 hover:border-[#e9c177]/35'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Mobile Filter Button */}
        <button
          onClick={() => setFilterSheetOpen(true)}
          className="md:hidden inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-surface border border-[#e9c177]/25 text-[#ffb595] font-label-caps text-xs"
        >
          <span className="material-symbols-outlined text-[18px]">tune</span>
          <span>
            Filter: {selectedCategory} {priceSort !== 'featured' ? `(${priceSort})` : ''}
          </span>
        </button>

        {/* Desktop Sort Dropdown */}
        <div className="hidden md:flex items-center gap-2 text-xs font-label-caps text-[#a38c82]">
          <span>Sort:</span>
          <select
            value={priceSort}
            onChange={(e) => setPriceSort(e.target.value as any)}
            className="bg-[#211f1e] text-[#ffdea7] border border-[#e9c177]/20 rounded px-2.5 py-1.5 focus:border-[#ffb595] focus:outline-none cursor-pointer"
          >
            <option value="featured">Featured Archive</option>
            <option value="price-low">Value: Low to High</option>
            <option value="price-high">Value: High to Low</option>
          </select>
        </div>

        <div className="text-xs font-data-mono text-[#a38c82]">
          Showing {filteredProducts.length} items
        </div>
      </div>

      {/* 3-Column Glass Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <article
            key={product.id}
            onClick={() => handleProductClick(product)}
            className="glass-surface glass-card-hover rounded-xl overflow-hidden group cursor-pointer flex flex-col justify-between border border-[#e9c177]/15 relative"
          >
            <div>
              {/* Card Image */}
              <div className="relative h-72 w-full overflow-hidden bg-[#1d1b1a]">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-transparent to-transparent opacity-80" />

                {/* Number & Category Badge */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-2.5 py-1 glass-elevated rounded text-[11px] font-data-mono text-[#ffb595] font-semibold border border-[#ffb595]/30">
                    {product.number}
                  </span>
                  <span className="px-2.5 py-1 glass-ambient rounded text-[11px] font-label-caps text-[#e9c177] border border-[#e9c177]/20">
                    {product.category}
                  </span>
                </div>

                {/* Batch Identification */}
                <div className="absolute top-4 right-4">
                  <span className="px-2 py-0.5 glass-ambient rounded text-[10px] font-data-mono text-[#a38c82]">
                    Batch {product.batchNo}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-md text-2xl text-[#e6e1df] group-hover:text-[#ffb595] transition-colors leading-tight">
                    {product.name}
                  </h3>
                </div>

                <div className="flex items-baseline gap-2 mb-3">
                  <span className="font-data-mono text-xl font-semibold text-[#ffb595]">
                    ₹{product.basePrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs font-body-md text-[#a38c82]">
                    / {product.weightOptions[0].weight}
                  </span>
                </div>

                <p className="font-body-md text-sm text-[#dcc1b6] line-clamp-3 leading-relaxed mb-4">
                  {product.description}
                </p>
              </div>
            </div>

            {/* Action Bar */}
            <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#e9c177]/10 mt-auto">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickAcquire(product);
                }}
                className="btn-secondary px-4 py-2 font-label-caps text-xs flex items-center gap-1.5 hover:bg-[#e9c177]/20"
              >
                <span className="material-symbols-outlined text-[16px]">add_shopping_cart</span>
                <span>ACQUIRE</span>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleProductClick(product);
                }}
                className="inline-flex items-center text-[#ffb595] hover:text-[#ffdea7] font-label-caps text-xs group/link"
              >
                <span>DETAILS</span>
                <span className="material-symbols-outlined text-sm ml-1 group-hover/link:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile Filter Sheet Component */}
      <MobileFilterSheet
        isOpen={filterSheetOpen}
        onClose={() => setFilterSheetOpen(false)}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setFilterSheetOpen(false);
        }}
        priceSort={priceSort}
        onSelectPriceSort={setPriceSort}
        categories={categories}
      />
    </div>
  );
};
