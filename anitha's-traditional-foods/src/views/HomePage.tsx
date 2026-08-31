import React from 'react';
import { PageRoute, Product } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProduct,
  products,
}) => {
  const handleDiscover = (category: string) => {
    if (category === 'PROVENANCE') {
      onNavigate('provenance');
    } else if (category === 'ARTISAN') {
      onNavigate('artisan');
    } else {
      onNavigate('collection');
    }
  };

  const handleCardClick = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (product) {
      onSelectProduct(product);
      onNavigate('product-detail');
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[85vh] md:min-h-[920px] flex items-center justify-center px-4 md:px-16 py-12 md:py-24 overflow-hidden">
        {/* Background Image with Dark Mood & Luminosity */}
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-40 mix-blend-luminosity drift-ambient"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB_R8wrcpy4CaFaw9GdcQ7y_MMdrCFrnSbn8TY-uflluAxbwnQeYTBM3n5NVCGr2Yd8OF6PEHBB8xqD-iReN34JalOF7hGktwwDYoloVT_YzFRwt-3JnXUStpiffY7nPsGEhfK740F2SLdEQnojQBXO6BTUOhgbYWXVSQh4wXMe1hLpHtDteYMPkjqkZYTHG_bx15nH7rnuJ7IYe3Sd06-z4io11v_ipCCgk6JZpM_92g3ci0EZCj5oUQ')`,
          }}
          aria-hidden="true"
        />

        {/* Ambient Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-[#141312]/80 to-transparent z-10" />

        {/* Hero Content Container */}
        <div className="relative z-20 text-center max-w-4xl mx-auto flex flex-col items-center">
          <h1
            className="font-hero-lg text-4xl sm:text-6xl md:text-[88px] lg:text-[112px] text-[#ffdea7] mb-6 drop-shadow-2xl transition-all duration-700"
            style={{
              fontVariationSettings: "'opsz' 144, 'wght' 480, 'SOFT' 10",
            }}
          >
            The Flame of Tradition
          </h1>

          <p className="font-body-lg text-base sm:text-lg md:text-[18px] text-[#dcc1b6] max-w-2xl mb-8 leading-relaxed">
            Meticulously crafted ancestral recipes, slow-cooked in the glowing embers of history. Experience ultra-luxury culinary heritage.
          </p>

          {/* Ember Thread Motif */}
          <div className="ember-thread mb-8 w-3/4 max-w-md" />

          <button
            onClick={() => onNavigate('collection')}
            className="btn-primary px-8 py-4 font-label-caps text-label-caps text-[#141312] font-semibold cursor-pointer pulse-ember"
          >
            EXPLORE THE HERITAGE
          </button>
        </div>
      </section>

      {/* Category Grid Section */}
      <section className="w-full px-4 md:px-16 py-12 md:py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          
          {/* Card 1: Ancestral Spices */}
          <article
            onClick={() => handleCardClick('ancestral-spices-box')}
            className="glass-surface glass-card-hover rounded-xl overflow-hidden group cursor-pointer flex flex-col"
          >
            <div className="relative h-64 w-full overflow-hidden bg-[#1d1b1a]">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
                alt="Ancestral Spices"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZo9igFftpqpKxZUelDNEDGTPDJ0TEBJsAgDCMCwuXiRi5QHyIjFwcnNGcndbNqK94EE_Jh97VFIz1CM0MnVSiNpLcag147yN5pVVwxzgoZECFJZ7q9QsmzQO7GtBu5KgwJOsIRls_6Rzs2EERq5jZMUd00SL6BoJQbH3p-KrOAKBpPrwIEJqLH9TxLrUm-yupx60XxMco0hPOA-z5Zx1gyJBe9TkNjuRKRIeaR3Sp83gFvNOk9x1sZg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-transparent to-transparent" />
            </div>
            <div className="p-6 relative z-10 flex-grow flex flex-col justify-between">
              <div>
                <span className="font-label-caps text-label-caps text-[#e9c177] mb-1 block">
                  PROVENANCE
                </span>
                <h3 className="font-headline-md text-2xl text-[#e6e1df] mb-2 group-hover:text-[#ffb595] transition-colors">
                  Ancestral Spices
                </h3>
                <p className="font-body-md text-sm text-[#dcc1b6] mb-4">
                  Sourced directly from generational farmers maintaining ancient varietals.
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDiscover('PROVENANCE');
                }}
                className="inline-flex items-center text-[#ffb595] hover:text-[#ffdea7] transition-colors font-label-caps text-label-caps self-start"
              >
                DISCOVER
                <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
              </button>
            </div>
          </article>

          {/* Card 2: Slow-Cooked Curries */}
          <article
            onClick={() => handleCardClick('slow-cooked-curry')}
            className="glass-surface glass-card-hover rounded-xl overflow-hidden group cursor-pointer flex flex-col"
          >
            <div className="relative h-64 w-full overflow-hidden bg-[#1d1b1a]">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
                alt="Slow-Cooked Curries"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzCHIYb9UAyxU6hQXp0O6LJ3nav52sqcFiAMvdlrcDZwl7AynYjZ2R2rKmWxjKZIqFyIhPa6vOKq9OmuxMDTXq1yqA9GZ7fS7cO5dOKDSgHyNgzsOfsZPFyg0EbM-OfHZ8fPvddMvgwjNj9GkCqTHDmpwjMfSuamBul_wkfdQ7RSJOjdbwawXISm7BMylud5w7_PGFtqxljlhPzXQz6BnFjr6yUoFWlh9ozarzXGcePYQ7DXh1PSOHCA"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-transparent to-transparent" />
            </div>
            <div className="p-6 relative z-10 flex-grow flex flex-col justify-between">
              <div>
                <span className="font-label-caps text-label-caps text-[#e9c177] mb-1 block">
                  COLLECTION
                </span>
                <h3 className="font-headline-md text-2xl text-[#e6e1df] mb-2 group-hover:text-[#ffb595] transition-colors">
                  Slow-Cooked Curries
                </h3>
                <p className="font-body-md text-sm text-[#dcc1b6] mb-4">
                  Prepared over hardwood embers for unmatched depth of flavor.
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDiscover('COLLECTION');
                }}
                className="inline-flex items-center text-[#ffb595] hover:text-[#ffdea7] transition-colors font-label-caps text-label-caps self-start"
              >
                DISCOVER
                <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
              </button>
            </div>
          </article>

          {/* Card 3: Crafted Utensils */}
          <article
            onClick={() => handleCardClick('crafted-utensils-set')}
            className="glass-surface glass-card-hover rounded-xl overflow-hidden group cursor-pointer flex flex-col"
          >
            <div className="relative h-64 w-full overflow-hidden bg-[#1d1b1a]">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
                alt="Crafted Utensils"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs7pRFDPcJGhdmTWJADoC2fX_rQk42U1qwfYizhPse5REQy12xZR9WLju_yaPMGqybhgbQmfeVzHFdrp2CqdlDyAGWOLZSrcDFRs7hJlTNwpbbeN4QhjoL3D_j2nKgP_FDOl-YgMAJ88MLfAtxa0DqNecI-7VWzAqko_X0V_N5hbssNkFPnFzB3STQb6zqY0Ai1_ld4wf257td3TrzrYDX0KPxIhDen9vmzajfixzCnVPF0capxDxTiw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-transparent to-transparent" />
            </div>
            <div className="p-6 relative z-10 flex-grow flex flex-col justify-between">
              <div>
                <span className="font-label-caps text-label-caps text-[#e9c177] mb-1 block">
                  ARTISAN
                </span>
                <h3 className="font-headline-md text-2xl text-[#e6e1df] mb-2 group-hover:text-[#ffb595] transition-colors">
                  Crafted Utensils
                </h3>
                <p className="font-body-md text-sm text-[#dcc1b6] mb-4">
                  Tools forged by master craftsmen to honor the cooking process.
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDiscover('ARTISAN');
                }}
                className="inline-flex items-center text-[#ffb595] hover:text-[#ffdea7] transition-colors font-label-caps text-label-caps self-start"
              >
                DISCOVER
                <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Ember Divider Motif */}
      <div className="max-w-4xl mx-auto px-4 my-12">
        <div className="ember-thread" />
      </div>
    </div>
  );
};
