import React, { useState } from 'react';
import { CartItem, PageRoute } from '../types';

interface CheckoutPageProps {
  items: CartItem[];
  onClearCart: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  onClearCart,
  onNavigate,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    fullName: 'Lady Devayani Sundaram',
    email: 'devayani.s@heritagevault.in',
    phone: '+91 98401 23456',
    address: 'Flat 4B, Palatial Regency, Boat Club Road',
    city: 'Chennai',
    state: 'Tamil Nadu',
    postalCode: '600028',
    paymentMethod: 'card',
    cardNumber: '•••• •••• •••• 8842',
    cardExp: '09/29',
    cardCvv: '•••',
    specialInstructions: 'Please seal outer terracotta insulation with natural beeswax seal.',
  });

  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [certificateId] = useState(`ATF-${Math.floor(100000 + Math.random() * 900000)}`);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const packagingFee = 0; // Complimentary
  const total = subtotal + packagingFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderConfirmed(true);
    setCurrentStep(4);
    onClearCart();
  };

  if (items.length === 0 && !orderConfirmed) {
    return (
      <div className="w-full pt-36 pb-24 px-4 text-center max-w-lg mx-auto">
        <div className="glass-elevated p-8 rounded-2xl border border-[#e9c177]/20 space-y-4">
          <span className="material-symbols-outlined text-5xl text-[#a38c82]">
            inventory_2
          </span>
          <h2 className="font-headline-md text-2xl text-[#e6e1df]">No Active Allocations</h2>
          <p className="font-body-md text-sm text-[#dcc1b6]">
            Your reservation vault is empty. Please select products from our seasonal heritage catalogue.
          </p>
          <button
            onClick={() => onNavigate('collection')}
            className="btn-primary px-6 py-3 font-label-caps text-xs mt-2"
          >
            Explore Collection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pt-28 pb-24 px-4 md:px-16 max-w-5xl mx-auto">
      
      {/* Header */}
      <header className="mb-10 text-center">
        <span className="font-label-caps text-label-caps text-[#e9c177] mb-2 block">
          HERITAGE ACQUISITION
        </span>
        <h1 className="font-headline-xl text-3xl md:text-5xl text-[#ffdea7] mb-2">
          {orderConfirmed ? 'Allocation Confirmed' : 'Vault Allocation Checkout'}
        </h1>
        <p className="font-body-md text-sm text-[#dcc1b6]">
          {orderConfirmed
            ? 'Your archival batch has been registered in the master cellar ledger.'
            : 'Secure your numbered harvest allotments with temperature-stabilized courier dispatch.'}
        </p>
      </header>

      {/* Ember Thread Step Progress Indicator */}
      {!orderConfirmed && (
        <div className="mb-12">
          <div className="flex justify-between items-center mb-3">
            {[
              { num: 1, label: '1. Review' },
              { num: 2, label: '2. Provenance Dispatch' },
              { num: 3, label: '3. Vault Settlement' },
            ].map((step) => (
              <button
                key={step.num}
                onClick={() => step.num < currentStep && setCurrentStep(step.num)}
                className={`font-label-caps text-xs transition-colors ${
                  currentStep === step.num
                    ? 'text-[#ffb595] font-bold'
                    : currentStep > step.num
                    ? 'text-[#e9c177]'
                    : 'text-[#a38c82]'
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>

          {/* Ember Thread Active Progress Bar */}
          <div className="relative h-1 bg-[#2b2a28] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#b85c2e] via-[#ffb595] to-[#e9c177] shadow-[0_0_10px_rgba(255,181,149,0.8)] transition-all duration-500"
              style={{
                width: currentStep === 1 ? '33%' : currentStep === 2 ? '66%' : '100%',
              }}
            />
          </div>
        </div>
      )}

      {/* Step 1: Allocation Review */}
      {currentStep === 1 && !orderConfirmed && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 space-y-4">
            <h3 className="font-headline-md text-xl text-[#e6e1df] mb-2">Reserved Items</h3>
            {items.map((item, idx) => (
              <div
                key={idx}
                className="glass-surface p-4 rounded-xl border border-[#e9c177]/15 flex gap-4 items-center"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-lg bg-[#1d1b1a] border border-[#e9c177]/10"
                />
                <div className="flex-grow">
                  <h4 className="font-headline-sm text-base text-[#e6e1df]">{item.product.name}</h4>
                  <div className="flex items-center gap-2 font-data-mono text-xs text-[#e9c177] mt-1">
                    <span>{item.selectedWeight}</span>
                    <span>•</span>
                    <span>Batch {item.product.batchNo}</span>
                    <span>•</span>
                    <span>Qty: {item.quantity}</span>
                  </div>
                  <div className="font-data-mono text-base font-bold text-[#ffb595] mt-1">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="md:col-span-5">
            <div className="glass-elevated p-6 rounded-2xl border border-[#e9c177]/25 space-y-6">
              <h3 className="font-headline-md text-lg text-[#e6e1df] border-b border-[#e9c177]/15 pb-3">
                Summary & Packaging
              </h3>
              <div className="space-y-2 font-body-md text-sm text-[#dcc1b6]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-data-mono text-[#fffeff]">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Terracotta Insulation Pack</span>
                  <span className="font-data-mono text-[#e9c177]">Complimentary</span>
                </div>
                <div className="flex justify-between">
                  <span>Priority Courier Dispatch</span>
                  <span className="font-data-mono text-[#e9c177]">Complimentary</span>
                </div>
                <div className="border-t border-[#e9c177]/15 pt-3 flex justify-between items-baseline">
                  <span className="font-headline-sm text-base text-[#e6e1df]">Total</span>
                  <span className="font-data-mono text-2xl font-bold text-[#ffb595]">
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setCurrentStep(2)}
                className="w-full btn-primary py-3.5 font-label-caps text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue to Shipping</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Shipping & Provenance Courier */}
      {currentStep === 2 && !orderConfirmed && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setCurrentStep(3);
          }}
          className="glass-elevated p-6 md:p-8 rounded-2xl border border-[#e9c177]/25 space-y-6"
        >
          <h3 className="font-headline-md text-2xl text-[#e6e1df] border-b border-[#e9c177]/15 pb-3">
            Dispatch & Recipient Coordinates
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="font-label-caps text-xs text-[#dcc1b6] block mb-1">
                Full Name / Estate Title
              </label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full input-base p-3 text-sm"
              />
            </div>
            <div>
              <label className="font-label-caps text-xs text-[#dcc1b6] block mb-1">
                Contact Phone (For Secure Courier Verification)
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full input-base p-3 text-sm font-data-mono"
              />
            </div>
          </div>

          <div>
            <label className="font-label-caps text-xs text-[#dcc1b6] block mb-1">
              Delivery Address & Suite / Bungalow
            </label>
            <input
              type="text"
              name="address"
              required
              value={formData.address}
              onChange={handleInputChange}
              className="w-full input-base p-3 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="font-label-caps text-xs text-[#dcc1b6] block mb-1">City</label>
              <input
                type="text"
                name="city"
                required
                value={formData.city}
                onChange={handleInputChange}
                className="w-full input-base p-3 text-sm"
              />
            </div>
            <div>
              <label className="font-label-caps text-xs text-[#dcc1b6] block mb-1">State / Province</label>
              <input
                type="text"
                name="state"
                required
                value={formData.state}
                onChange={handleInputChange}
                className="w-full input-base p-3 text-sm"
              />
            </div>
            <div>
              <label className="font-label-caps text-xs text-[#dcc1b6] block mb-1">Postal PIN Code</label>
              <input
                type="text"
                name="postalCode"
                required
                value={formData.postalCode}
                onChange={handleInputChange}
                className="w-full input-base p-3 text-sm font-data-mono"
              />
            </div>
          </div>

          <div>
            <label className="font-label-caps text-xs text-[#dcc1b6] block mb-1">
              Special Handling Instructions
            </label>
            <textarea
              name="specialInstructions"
              rows={2}
              value={formData.specialInstructions}
              onChange={handleInputChange}
              className="w-full input-base p-3 text-sm"
            />
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-[#e9c177]/15">
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="btn-secondary px-6 py-3 font-label-caps text-xs cursor-pointer"
            >
              Back to Review
            </button>
            <button
              type="submit"
              className="btn-primary px-8 py-3.5 font-label-caps text-xs flex items-center gap-2 cursor-pointer"
            >
              <span>Continue to Settlement</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </form>
      )}

      {/* Step 3: Vault Settlement / Payment Details */}
      {currentStep === 3 && !orderConfirmed && (
        <form
          onSubmit={handleCompleteOrder}
          className="glass-elevated p-6 md:p-8 rounded-2xl border border-[#e9c177]/25 space-y-6"
        >
          <h3 className="font-headline-md text-2xl text-[#e6e1df] border-b border-[#e9c177]/15 pb-3">
            Vault Settlement & Payment
          </h3>

          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'card', label: 'Encrypted Card', icon: 'credit_card' },
              { id: 'upi', label: 'Instant UPI / QR', icon: 'qr_code_2' },
              { id: 'wire', label: 'Direct Vault Wire', icon: 'account_balance' },
            ].map((method) => (
              <button
                type="button"
                key={method.id}
                onClick={() => setFormData({ ...formData, paymentMethod: method.id })}
                className={`p-3 rounded-lg border text-center transition-all cursor-pointer ${
                  formData.paymentMethod === method.id
                    ? 'bg-[#2b2a28] border-[#ffb595] text-[#ffdea7]'
                    : 'glass-ambient border-[#e9c177]/15 text-[#dcc1b6]'
                }`}
              >
                <span className="material-symbols-outlined text-xl block mb-1">{method.icon}</span>
                <span className="font-label-caps text-[11px] block">{method.label}</span>
              </button>
            ))}
          </div>

          {formData.paymentMethod === 'card' ? (
            <div className="space-y-4">
              <div>
                <label className="font-label-caps text-xs text-[#dcc1b6] block mb-1">Card Number</label>
                <input
                  type="text"
                  name="cardNumber"
                  required
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  className="w-full input-base p-3 text-sm font-data-mono tracking-wider"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-label-caps text-xs text-[#dcc1b6] block mb-1">Expiration</label>
                  <input
                    type="text"
                    name="cardExp"
                    required
                    value={formData.cardExp}
                    onChange={handleInputChange}
                    className="w-full input-base p-3 text-sm font-data-mono"
                  />
                </div>
                <div>
                  <label className="font-label-caps text-xs text-[#dcc1b6] block mb-1">Security Code</label>
                  <input
                    type="password"
                    name="cardCvv"
                    required
                    value={formData.cardCvv}
                    onChange={handleInputChange}
                    className="w-full input-base p-3 text-sm font-data-mono"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-ambient p-6 rounded-lg text-center space-y-2 border border-[#e9c177]/15">
              <span className="material-symbols-outlined text-3xl text-[#ffb595]">lock</span>
              <p className="font-body-md text-sm text-[#e6e1df]">
                Secure 256-Bit Vault Protocol will authorize payment of ₹{total.toLocaleString('en-IN')} upon confirmation.
              </p>
            </div>
          )}

          <div className="ember-thread" />

          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="btn-secondary px-6 py-3 font-label-caps text-xs cursor-pointer"
            >
              Back to Shipping
            </button>
            <button
              type="submit"
              className="btn-primary px-8 py-3.5 font-label-caps text-xs font-bold tracking-wider cursor-pointer pulse-ember"
            >
              Confirm & Authorize Allocation (₹{total.toLocaleString('en-IN')})
            </button>
          </div>
        </form>
      )}

      {/* Step 4: Allocation Confirmation Certificate */}
      {orderConfirmed && (
        <div className="glass-elevated p-8 md:p-12 rounded-2xl border border-[#e9c177]/40 shadow-2xl space-y-8 relative overflow-hidden">
          {/* Certificate Header Banner */}
          <div className="text-center space-y-2">
            <span className="font-label-caps text-xs text-[#e9c177] tracking-widest uppercase block">
              CERTIFICATE OF HERITAGE ALLOCATION
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-[#ffdea7]">
              Provenance Registry No. {certificateId}
            </h2>
            <p className="font-body-italic text-[#dcc1b6] text-base">
              "Entered into the permanent register of Anitha's Traditional Foods."
            </p>
          </div>

          <div className="ember-thread" />

          {/* Allocation Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#1d1b1a]/60 p-6 rounded-xl border border-[#e9c177]/20">
            <div>
              <span className="font-label-caps text-xs text-[#a38c82] block mb-1">ALLOCATED PATRON</span>
              <p className="font-headline-sm text-base text-[#e6e1df]">{formData.fullName}</p>
              <p className="font-body-md text-xs text-[#dcc1b6] mt-1">{formData.address}, {formData.city}, {formData.state} - {formData.postalCode}</p>
            </div>
            <div>
              <span className="font-label-caps text-xs text-[#a38c82] block mb-1">COURIER PROTOCOL</span>
              <p className="font-data-mono text-sm text-[#ffb595]">Temperature-Stabilized Express</p>
              <p className="font-body-md text-xs text-[#dcc1b6] mt-1">Expected dispatch within 24 hours from Madurai Vault.</p>
            </div>
          </div>

          {/* Sealed Batch Guarantee */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 glass-surface rounded-xl border border-[#e9c177]/20">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-3xl text-[#ffb595]">verified</span>
              <div>
                <span className="font-label-caps text-xs text-[#ffdea7] block">GENUINE GEOGRAPHICAL INDICATION</span>
                <span className="text-xs text-[#dcc1b6]">Authentic single-origin harvest. Sealed with beeswax stamp.</span>
              </div>
            </div>
            <button
              onClick={() => window.print()}
              className="btn-secondary px-4 py-2 font-label-caps text-xs inline-flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">print</span>
              <span>Print Certificate</span>
            </button>
          </div>

          {/* Actions */}
          <div className="text-center pt-4">
            <button
              onClick={() => onNavigate('heritage')}
              className="btn-primary px-8 py-3.5 font-label-caps text-xs cursor-pointer"
            >
              Return to Heritage Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
