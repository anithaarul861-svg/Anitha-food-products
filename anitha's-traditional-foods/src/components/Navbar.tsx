import React, { useState, useEffect } from 'react';
import { PageRoute } from '../types';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenAccount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: PageRoute; label: string }[] = [
    { id: 'heritage', label: 'Heritage' },
    { id: 'collection', label: 'Collection' },
    { id: 'provenance', label: 'Provenance' },
    { id: 'artisan', label: 'Artisan' },
  ];

  return (
    <>
      {/* Desktop & Tablet Top Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
          scrolled ? 'py-3' : 'py-4'
        } px-4 md:px-16 bg-[#141312]/85 backdrop-blur-[16px] border-b border-[#e9c177]/10 flex justify-between items-center`}
      >
        {/* Brand / Logo */}
        <button
          onClick={() => onNavigate('heritage')}
          className="font-headline-md text-[28px] md:text-headline-md text-[#ffb595] tracking-tighter hover:text-[#ffdea7] transition-colors focus-visible:ring-2 focus-visible:ring-[#ffb595] rounded px-1 cursor-pointer text-left"
          aria-label="Anitha's Traditional Foods Homepage"
        >
          Anitha's
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => {
            const isActive =
              currentRoute === link.id ||
              (link.id === 'collection' && currentRoute === 'product-detail');

            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`font-label-caps text-label-caps transition-colors duration-300 py-1 relative cursor-pointer ${
                  isActive
                    ? 'text-[#ffb595] font-semibold'
                    : 'text-[#dcc1b6] hover:text-[#ffb595]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#b85c2e] via-[#ffb595] to-[#e9c177] shadow-[0_0_8px_rgba(255,181,149,0.6)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Action Buttons & Mobile Menu Trigger */}
        <div className="flex items-center gap-2 md:gap-3 text-[#ffb595]">
          <button
            onClick={onOpenCart}
            aria-label={`Shopping bag with ${cartCount} items`}
            className="p-2 rounded-full text-[#dcc1b6] hover:text-[#ffb595] hover:bg-[#3b3937]/50 transition-all duration-300 relative cursor-pointer focus-visible:ring-2 focus-visible:ring-[#ffb595]"
          >
            <span className="material-symbols-outlined text-[24px]" data-icon="shopping_bag">
              shopping_bag
            </span>
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#b85c2e] text-[#ffffff] text-[10px] font-data-mono font-bold rounded-full flex items-center justify-center shadow-[0_0_6px_rgba(184,92,46,0.8)]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenAccount}
            aria-label="Patron account and allocation status"
            className="p-2 rounded-full text-[#dcc1b6] hover:text-[#ffb595] hover:bg-[#3b3937]/50 transition-all duration-300 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#ffb595]"
          >
            <span className="material-symbols-outlined text-[24px]" data-icon="account_circle">
              account_circle
            </span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 text-[#ffb595] hover:text-[#ffdea7] focus-visible:ring-2 focus-visible:ring-[#ffb595] rounded cursor-pointer"
          >
            <span className="material-symbols-outlined text-[26px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#141312]/95 backdrop-blur-2xl md:hidden pt-24 px-6 flex flex-col justify-between pb-10">
          <div className="flex flex-col gap-6">
            <div className="font-label-caps text-[11px] text-[#e9c177] uppercase tracking-widest border-b border-[#e9c177]/20 pb-2">
              Heritage Index
            </div>
            {navLinks.map((link) => {
              const isActive =
                currentRoute === link.id ||
                (link.id === 'collection' && currentRoute === 'product-detail');

              return (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left text-2xl font-headline-lg transition-colors py-2 flex items-center justify-between ${
                    isActive ? 'text-[#ffb595]' : 'text-[#e6e1df] hover:text-[#ffb595]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive ? (
                    <span className="text-xs font-label-caps text-[#e9c177]">Active</span>
                  ) : (
                    <span className="material-symbols-outlined text-sm text-[#a38c82]">
                      arrow_forward
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="border-t border-[#e9c177]/20 pt-6 space-y-4">
            <button
              onClick={() => {
                onOpenCart();
                setMobileMenuOpen(false);
              }}
              className="w-full btn-primary py-3 flex items-center justify-center gap-2 font-label-caps text-label-caps"
            >
              <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
              <span>View Allocations ({cartCount})</span>
            </button>
            <p className="text-center font-body-italic text-[13px] text-[#dcc1b6]">
              "The flame does not merely cook; it converses with the ingredients."
            </p>
          </div>
        </div>
      )}
    </>
  );
};
