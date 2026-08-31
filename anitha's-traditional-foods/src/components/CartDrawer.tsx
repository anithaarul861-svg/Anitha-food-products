import React from 'react';
import { CartItem, PageRoute } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onNavigate: (route: PageRoute) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate,
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    onClose();
    onNavigate('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0f0e0d]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md glass-elevated border-l border-[#e9c177]/20 flex flex-col justify-between p-6 md:p-8 shadow-2xl relative">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#e9c177]/10">
            <div>
              <span className="font-label-caps text-[11px] text-[#e9c177] uppercase tracking-widest block">
                Heritage Reserve
              </span>
              <h2 className="font-headline-md text-2xl text-[#e6e1df]">Selected Allocations</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#dcc1b6] hover:text-[#ffb595] transition-colors rounded-full focus-visible:ring-2 focus-visible:ring-[#ffb595]"
              aria-label="Close allocations drawer"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
          </div>

          {/* Items List */}
          <div className="flex-grow overflow-y-auto py-4 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <span className="material-symbols-outlined text-4xl text-[#a38c82]">
                  inventory_2
                </span>
                <p className="font-headline-sm text-lg text-[#dcc1b6]">No allocations reserved yet</p>
                <p className="font-body-md text-xs text-[#dcc1b6]/70 max-w-xs">
                  Select from our seasonal batch of heritage spices, stone-ground podis, and wood-fired elixirs.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onNavigate('collection');
                  }}
                  className="btn-secondary px-6 py-2.5 font-label-caps text-xs mt-2"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              items.map((item, index) => (
                <div
                  key={`${item.product.id}-${item.selectedWeight}-${index}`}
                  className="glass-surface rounded-lg p-3 flex gap-3 items-center border border-[#e9c177]/15"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded bg-[#1d1b1a] border border-[#e9c177]/10"
                  />
                  <div className="flex-grow min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="font-headline-sm text-sm text-[#e6e1df] truncate">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(index)}
                        className="text-[#a38c82] hover:text-[#ffb4ab] text-xs p-1"
                        title="Remove allocation"
                      >
                        <span className="material-symbols-outlined text-base">delete</span>
                      </button>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-data-mono text-[#e9c177]">
                      <span>{item.selectedWeight}</span>
                      <span className="text-[#a38c82]">•</span>
                      <span>Batch {item.product.batchNo}</span>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center glass-ambient rounded border border-[#e9c177]/20">
                        <button
                          onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="px-2 py-0.5 text-xs text-[#dcc1b6] hover:text-[#ffb595] disabled:opacity-30"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-data-mono text-[#fffeff]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs text-[#dcc1b6] hover:text-[#ffb595]"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-data-mono text-sm text-[#ffb595] font-semibold">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Ember Thread Motif Divider */}
          <div className="ember-thread my-3" />

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-body-md text-[#dcc1b6]">
                  <span>Preservation & Courier Packaging</span>
                  <span className="font-data-mono text-[#e9c177]">Complimentary</span>
                </div>
                <div className="flex justify-between items-baseline pt-1">
                  <span className="font-body-md text-sm text-[#e6e1df]">Total Heritage Value</span>
                  <span className="font-data-mono text-2xl font-bold text-[#ffb595]">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full btn-primary py-3.5 font-label-caps text-label-caps flex items-center justify-center gap-2 group cursor-pointer shadow-lg"
              >
                <span>Secure Allocation</span>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>

              <p className="text-[11px] text-center font-label-caps text-[#a38c82]">
                Includes Batch Authenticity Certificate & Vault Packing
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
