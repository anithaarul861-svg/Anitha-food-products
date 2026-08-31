import React from 'react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#0f0e0d]/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg glass-elevated border border-[#e9c177]/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-[#e9c177]/15 pb-4">
          <div>
            <span className="font-label-caps text-xs text-[#e9c177] uppercase tracking-widest block">
              PATRON VAULT
            </span>
            <h3 className="font-headline-md text-2xl text-[#e6e1df]">Heritage Member Portal</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#dcc1b6] hover:text-[#ffb595] transition-colors"
            aria-label="Close patron modal"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        {/* Member Profile */}
        <div className="flex items-center gap-4 glass-surface p-4 rounded-xl border border-[#e9c177]/20">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#b85c2e] to-[#ffb595] flex items-center justify-center text-[#141312] font-bold text-xl font-headline-sm">
            DS
          </div>
          <div>
            <h4 className="font-headline-sm text-lg text-[#ffdea7]">Lady Devayani Sundaram</h4>
            <span className="font-label-caps text-xs text-[#e9c177]">
              Patron Tier: Golden Ember Guild
            </span>
            <p className="font-data-mono text-[11px] text-[#a38c82]">Member Since: 2024 • ID: #ATF-8842</p>
          </div>
        </div>

        {/* Prior Allocations Record */}
        <div className="space-y-3">
          <h5 className="font-label-caps text-xs text-[#dcc1b6]">Recent Batch Allocations</h5>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            <div className="glass-ambient p-3 rounded-lg flex justify-between items-center text-xs">
              <div>
                <p className="font-headline-sm text-sm text-[#e6e1df]">Byadgi Reserve Chili Powder (500g)</p>
                <p className="font-data-mono text-[#a38c82]">Batch 042-MDU • Dispatched</p>
              </div>
              <span className="font-data-mono text-[#ffb595] font-semibold">₹1,550</span>
            </div>
            <div className="glass-ambient p-3 rounded-lg flex justify-between items-center text-xs">
              <div>
                <p className="font-headline-sm text-sm text-[#e6e1df]">Ghee & Saffron (250ml)</p>
                <p className="font-data-mono text-[#a38c82]">Batch 007-KSH • Delivered</p>
              </div>
              <span className="font-data-mono text-[#ffb595] font-semibold">₹7,100</span>
            </div>
          </div>
        </div>

        {/* Ember Thread */}
        <div className="ember-thread" />

        {/* Guild Privileges */}
        <div className="space-y-2 text-xs font-body-md text-[#dcc1b6]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm text-[#e9c177]">star</span>
            <span>Priority access to seasonal solstitial harvest releases.</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm text-[#e9c177]">lock</span>
            <span>Hand-sealed terracotta insulation on all bespoke dispatch.</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full btn-primary py-3 font-label-caps text-xs text-center cursor-pointer"
        >
          Return to Browse
        </button>
      </div>
    </div>
  );
};
