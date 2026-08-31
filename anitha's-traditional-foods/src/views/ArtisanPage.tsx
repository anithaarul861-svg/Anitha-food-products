import React from 'react';
import { PageRoute, Product } from '../types';

interface ArtisanPageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
}

export const ArtisanPage: React.FC<ArtisanPageProps> = ({
  onNavigate,
  onSelectProduct,
  products,
}) => {
  const utensilProduct = products.find((p) => p.category === 'Utensils');

  return (
    <div className="w-full pt-28 pb-20 px-4 md:px-16 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-16 text-center max-w-3xl mx-auto">
        <span className="font-label-caps text-label-caps text-[#e9c177] mb-3 block">
          THE CRAFTSMEN & TOOLS
        </span>
        <h1 className="font-headline-xl text-4xl md:text-6xl text-[#ffdea7] mb-4">
          Artisan Guilds
        </h1>
        <p className="font-body-lg text-lg text-[#dcc1b6]">
          Honoring the hands that shape brass, hammer copper, and chisel granitic stone.
        </p>
      </header>

      {/* Ember Thread Motif */}
      <div className="ember-thread max-w-4xl mx-auto mb-16" />

      {/* Guild Feature 1: The Metalsmiths of Kumbakonam */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3">
            <span className="font-label-caps text-xs text-[#ffb595] px-2.5 py-1 glass-surface rounded border border-[#ffb595]/30">
              GUILD 01
            </span>
            <span className="font-label-caps text-xs text-[#a38c82]">BELL METAL & BRASS</span>
          </div>

          <h2 className="font-headline-lg text-3xl md:text-4xl text-[#e6e1df]">
            Forged in Fire: The Kumbakonam Smithy
          </h2>

          <p className="font-body-md text-[#dcc1b6] leading-relaxed">
            Cooking in heavy brass and bell metal is not a stylistic indulgence; it is a thermal science perfected over millennia. Our vessels and ladles are sand-cast and hand-beaten by hereditary smiths whose lineage dates back to Chola dynasty armories.
          </p>

          <p className="font-body-md text-[#dcc1b6] leading-relaxed">
            Each utensil undergoes 4,000 deliberate hand strikes to compress the crystalline metal lattice, creating high thermal inertia that allows curries to simmer gently without hot spots or scorched spices.
          </p>

          {utensilProduct && (
            <div className="pt-2">
              <button
                onClick={() => {
                  onSelectProduct(utensilProduct);
                  onNavigate('product-detail');
                }}
                className="btn-secondary px-6 py-3 font-label-caps text-xs inline-flex items-center gap-2"
              >
                <span>View Crafted Brass Utensils</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          )}
        </div>

        <div className="glass-surface p-3 rounded-2xl border border-[#e9c177]/20 relative overflow-hidden group">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs7pRFDPcJGhdmTWJADoC2fX_rQk42U1qwfYizhPse5REQy12xZR9WLju_yaPMGqybhgbQmfeVzHFdrp2CqdlDyAGWOLZSrcDFRs7hJlTNwpbbeN4QhjoL3D_j2nKgP_FDOl-YgMAJ88MLfAtxa0DqNecI-7VWzAqko_X0V_N5hbssNkFPnFzB3STQb6zqY0Ai1_ld4wf257td3TrzrYDX0KPxIhDen9vmzajfixzCnVPF0capxDxTiw"
            alt="Handcrafted brass spoons and tools"
            className="w-full h-96 object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="font-label-caps text-[11px] text-[#ffdea7] block">HAND-HAMMERED ARTIFACTS</span>
            <span className="font-headline-sm text-sm text-[#e6e1df]">Tin-Lined Heavy Brass Utensils</span>
          </div>
        </div>
      </section>

      {/* Guild Feature 2: The Stone Masons of Madurai */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="order-2 lg:order-1 glass-surface p-3 rounded-2xl border border-[#e9c177]/20 relative overflow-hidden group">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfKCVV9mrTMiwK5dNTf4MEJ1Kpqro1KgxJqrJpLFOz2L-KRUWwpdljmFDn-8R0NfY8_yuYgtnyw9UWvoipVg3TBsLhre35lDX7Ezdge7r-xfavv6l1GBhYEfKothlkibKkG3fbyG8ZMkDMWhjLPNDkx5l88wRBQ23NxhT3GIa8n9b0PKZhUiJWO26nUUW-sUQ8kpaJJrTxeafZg5K94gIAEcJgYr-dvIFelirWNe1tJewwd8hKHQZfCg"
            alt="Stone mortar craftsmanship"
            className="w-full h-96 object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="font-label-caps text-[11px] text-[#ffdea7] block">BLACK GRANITE MILLS</span>
            <span className="font-headline-sm text-sm text-[#e6e1df]">Sub-Thermal Friction Retention</span>
          </div>
        </div>

        <div className="order-1 lg:order-2 space-y-6">
          <div className="inline-flex items-center gap-3">
            <span className="font-label-caps text-xs text-[#ffb595] px-2.5 py-1 glass-surface rounded border border-[#ffb595]/30">
              GUILD 02
            </span>
            <span className="font-label-caps text-xs text-[#a38c82]">GRANITE SCULPTORS</span>
          </div>

          <h2 className="font-headline-lg text-3xl md:text-4xl text-[#e6e1df]">
            The Madurai Stone Grinders
          </h2>

          <p className="font-body-md text-[#dcc1b6] leading-relaxed">
            Our stone mortars (Ammi Kal and Aattukal) are carved from single monolithic blocks of dense black granite quarried near Thirupparankundram. The surface is deliberately hand-pecked (pulippu) with fine chisel teeth.
          </p>

          <p className="font-body-md text-[#dcc1b6] leading-relaxed">
            This microscopic roughness shears seeds rather than crushing them violently, creating our trademark velvety emulsification for preserves and coarse, crackling podi texture.
          </p>

          <div className="glass-ambient p-4 rounded-lg border-l-2 border-[#e9c177]">
            <p className="font-body-italic text-[#ffdea7] text-sm">
              "Granite retains the cold of the morning dew, protecting the volatile soul of the harvest."
            </p>
          </div>

          <div className="pt-2">
            {products.find((p) => p.id === 'earthen-soapstone-kalchatti') && (
              <button
                onClick={() => {
                  const soapstone = products.find((p) => p.id === 'earthen-soapstone-kalchatti');
                  if (soapstone) {
                    onSelectProduct(soapstone);
                    onNavigate('product-detail');
                  }
                }}
                className="btn-secondary px-6 py-3 font-label-caps text-xs inline-flex items-center gap-2"
              >
                <span>View Soapstone Kalchatti Uruli</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Guild Quote & Action */}
      <section className="text-center py-12 glass-elevated rounded-2xl border border-[#e9c177]/25 p-8 max-w-3xl mx-auto">
        <h3 className="font-headline-md text-2xl md:text-3xl text-[#ffdea7] mb-3">
          Preserving Ancestral Mastery
        </h3>
        <p className="font-body-md text-[#dcc1b6] text-sm mb-6 max-w-lg mx-auto">
          Every acquisition supports direct fair-share generational stipends to the guild artisans of Tamil Nadu and Karnataka.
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
