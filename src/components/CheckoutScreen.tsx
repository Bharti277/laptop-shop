import React, { useState, useMemo } from 'react';
import { Lock, ShoppingCart, Minus, Plus, Search, HelpCircle, CheckCircle2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { CartItem, Product } from '../types';
import { ACCESSORY_COVERS } from '../data';

interface CheckoutScreenProps {
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  onNavigate: (screen: any) => void;
}

export const CheckoutScreen: React.FC<CheckoutScreenProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate,
}) => {
  // Shipping input state controls
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateCode, setStateCode] = useState('CA');
  const [zipCode, setZipCode] = useState('');

  // Payment choice states
  const [paymentOption, setPaymentOption] = useState<'card' | 'paypal'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Promo code discounts
  const [promoInput, setPromoInput] = useState('');
  const [activeDiscount, setActiveDiscount] = useState<number>(0); // fraction
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Transaction state tracking
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [completedOrderDetails, setCompletedOrderDetails] = useState<any>(null);

  // Form errors
  const [formErrors, setFormErrors] = useState<string>('');

  // Calculate prices dynamically
  const financials = useMemo(() => {
    const subtotal = cartItems.reduce((acc, item) => acc + item.addedPrice * item.quantity, 0);
    const discountAmount = subtotal * activeDiscount;
    const shippingPrice = subtotal > 0 ? 25.00 : 0.00;
    const estimatedTax = (subtotal - discountAmount) * 0.0825; // 8.25% Tax rate
    const total = Math.max(0, subtotal - discountAmount + shippingPrice + estimatedTax);

    return {
      subtotal,
      discountAmount,
      shippingPrice,
      estimatedTax,
      total,
    };
  }, [cartItems, activeDiscount]);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = promoInput.trim().toUpperCase();
    if (normalized === 'TECH20') {
      setActiveDiscount(0.20);
      setPromoSuccess('Promo applied: 20% SAVED!');
      setPromoError('');
    } else if (normalized === 'FREE25') {
      setActiveDiscount(0.10); // 10% off
      setPromoSuccess('Promo applied: 10% SAVED!');
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code. Try TECH20');
      setPromoSuccess('');
    }
  };

  const handleCompletePurchase = () => {
    // Validations
    if (cartItems.length === 0) {
      setFormErrors('Your cart is currently empty. Add computing devices first.');
      return;
    }
    if (!email || !firstName || !lastName || !streetAddress || !city || !zipCode) {
      setFormErrors('Please fill out all shipping details parameters.');
      return;
    }
    if (paymentOption === 'card' && (!cardNumber || !cardExpiry || !cardCvv)) {
      setFormErrors('Please provide secure credit card digits parameters.');
      return;
    }

    setFormErrors('');
    
    // Create random order receipt metrics
    const orderId = `TC-${Math.floor(100000 + Math.random() * 900000)}`;
    setCompletedOrderDetails({
      orderId,
      email,
      recipient: `${firstName} ${lastName}`,
      address: `${streetAddress}, ${city}, ${stateCode} ${zipCode}`,
      items: [...cartItems],
      totalSpent: financials.total,
    });

    setOrderCompleted(true);
  };

  const handleFinishAndReturn = () => {
    onClearCart();
    setOrderCompleted(false);
    onNavigate('Home');
  };

  // If order complete is triggered successfully
  if (orderCompleted && completedOrderDetails) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 flex flex-col items-center text-center animate-fade-in bg-[#0A0A0A] text-white">
        <div className="w-16 h-16 bg-white/5 text-[#FF3B00] border border-white/10 rounded-none flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8 stroke-[2]" />
        </div>
        
        <h1 className="font-sans text-3xl font-black text-white uppercase tracking-tighter mb-2">
          Order Completed
        </h1>
        <p className="font-mono text-[10px] tracking-widest uppercase text-[#FF3B00] mb-6 select-all">
          Order Reference ID: {completedOrderDetails.orderId}
        </p>

        <div className="w-full bg-[#121212] border border-white/10 rounded-none p-6 mb-8 text-left text-xs flex flex-col gap-4">
          <div className="pb-3 border-b border-white/5 flex justify-between font-semibold font-mono uppercase tracking-wider text-white/40 text-[10px]">
            <span>Customer Details</span>
            <span className="font-normal">Contact info</span>
          </div>
          <div>
            <p className="text-white/40 text-[9px] uppercase font-mono tracking-wider font-semibold">Deliver to:</p>
            <p className="font-extrabold text-white text-[14px] mt-0.5 uppercase italic">{completedOrderDetails.recipient}</p>
            <p className="text-white/60 mt-0.5 font-sans font-light">{completedOrderDetails.address}</p>
            <p className="text-white/40 font-mono text-[10px] mt-1">{completedOrderDetails.email}</p>
          </div>

          <div className="pt-3 border-t border-white/5">
            <p className="text-white/40 text-[9px] uppercase font-mono tracking-wider font-semibold mb-2">Hardware items bundle:</p>
            <div className="flex flex-col gap-2">
              {completedOrderDetails.items.map((item: any, id: number) => (
                <div key={id} className="flex justify-between items-center text-xs">
                  <span className="font-medium text-white/80 truncate max-w-[200px] md:max-w-xs transition-colors hover:text-[#FF3B00]">
                    {item.product.name} ({item.selectedRam} / {item.selectedStorage})
                  </span>
                  <span className="font-mono text-white/50 font-semibold text-[11px]">
                    Qty: {item.quantity} × ${item.addedPrice.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/5 flex justify-between items-center bg-neutral-950 p-3.5 border border-white/10 rounded-none">
            <span className="font-mono font-bold text-white/40 uppercase tracking-widest text-[10px]">Total Charged Amount</span>
            <span className="font-mono text-base font-bold text-[#FF3B00]">
              ${completedOrderDetails.totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        <p className="font-sans text-xs font-light text-white/40 max-w-sm mb-8 leading-relaxed">
          A confirmation receipt with firmware installation directions, express tracking info, and premium warranty rules has been sent to your email.
        </p>

        <button
          onClick={handleFinishAndReturn}
          className="px-8 py-3.5 bg-[#FF3B00] text-black font-mono text-xs font-bold uppercase tracking-widest rounded-none hover:bg-white hover:text-black hover:shadow-none transition-all flex items-center gap-2 cursor-pointer active:scale-98"
        >
          <ShoppingBag className="w-4 h-4" />
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full px-4 md:px-12 py-10 flex flex-col bg-[#0A0A0A] text-white">
      
      {/* Transaction flow header */}
      <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/10 pb-4 gap-4">
        <div>
          <button
            onClick={() => onNavigate('Ultrabooks')}
            className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/50 hover:text-[#FF3B00] mb-1.5 cursor-pointer bg-none border-none outline-none leading-none transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Catalog
          </button>
          <h1 className="font-sans text-2xl sm:text-3xl font-black text-white uppercase tracking-tighter">
            Secure Checkout
          </h1>
        </div>
        
        <div className="flex items-center gap-2 text-[#FF3B00] font-mono text-[10px] tracking-widest font-bold bg-white/5 px-3 py-1.5 rounded-none border border-white/10">
          <Lock className="w-3.5 h-3.5" />
          <span>256-BIT ENCRYPTION</span>
        </div>
      </div>

      {formErrors && (
        <div className="mb-6 p-4 bg-red-500/10 text-red-500 rounded-none text-xs border border-red-500/20 font-mono">
          {formErrors}
        </div>
      )}

      {/* Main split grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Shipping and secure payment */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
          
          {/* STEP 1: Shipping Details option form */}
          <section className="bg-[#121212] border border-white/10 rounded-none p-6 md:p-8 shadow-2xl">
            <h2 className="font-sans text-base uppercase tracking-wider font-extrabold text-white mb-6 flex items-center gap-3">
              <span className="bg-white/5 border border-white/15 w-8 h-8 rounded-none flex items-center justify-center text-[#FF3B00] font-bold font-mono text-xs select-none">
                1
              </span>
              Shipping Details
            </h2>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="md:col-span-2">
                <label className="block font-mono text-[9px] font-bold uppercase tracking-widest text-white/40 mb-1 leading-none">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="user@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-white/10 rounded-none shadow-xs focus:ring-1 focus:ring-[#FF3B00] focus:outline-none focus:border-[#FF3B00] text-xs text-white placeholder-white/20 font-mono"
                />
              </div>

              <div>
                <label className="block font-mono text-[9px] font-bold uppercase tracking-widest text-white/40 mb-1 leading-none">
                  First Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="John"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-white/10 rounded-none shadow-xs focus:ring-1 focus:ring-[#FF3B00] focus:outline-none focus:border-[#FF3B00] text-xs text-white placeholder-white/20"
                />
              </div>

              <div>
                <label className="block font-mono text-[9px] font-bold uppercase tracking-widest text-white/40 mb-1 leading-none">
                  Last Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Doe"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-white/10 rounded-none shadow-xs focus:ring-1 focus:ring-[#FF3B00] focus:outline-none focus:border-[#FF3B00] text-xs text-white placeholder-white/20"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-mono text-[9px] font-bold uppercase tracking-widest text-white/40 mb-1 leading-none">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="123 Tech Lane"
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-white/10 rounded-none shadow-xs focus:ring-1 focus:ring-[#FF3B00] focus:outline-none focus:border-[#FF3B00] text-xs text-white placeholder-white/20 ml-0 mr-0"
                />
              </div>

              <div>
                <label className="block font-mono text-[9px] font-bold uppercase tracking-widest text-white/40 mb-1 leading-none">
                  City
                </label>
                <input
                  type="text"
                  required
                  placeholder="San Francisco"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-white/10 rounded-none shadow-xs focus:ring-1 focus:ring-[#FF3B00] focus:outline-none focus:border-[#FF3B00] text-xs text-white placeholder-white/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[9px] font-bold uppercase tracking-widest text-white/40 mb-1 leading-none">
                    State
                  </label>
                  <select
                    value={stateCode}
                    onChange={(e) => setStateCode(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-white/10 rounded-none shadow-xs focus:ring-1 focus:ring-[#FF3B00] focus:outline-none focus:border-[#FF3B00] text-xs text-white select-none cursor-pointer font-mono"
                  >
                    <option>CA</option>
                    <option>NY</option>
                    <option>TX</option>
                    <option>WA</option>
                    <option>OR</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-[9px] font-bold uppercase tracking-widest text-white/40 mb-1 leading-none">
                    ZIP Code
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="94105"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-white/10 rounded-none shadow-xs focus:ring-1 focus:ring-[#FF3B00] focus:outline-none focus:border-[#FF3B00] text-xs text-white placeholder-white/20 font-mono"
                  />
                </div>
              </div>
            </form>
          </section>

          {/* STEP 2: Secure Payment option details */}
          <section className="bg-[#121212] border border-white/10 rounded-none p-6 md:p-8 shadow-2xl">
            <h2 className="font-sans text-base uppercase tracking-wider font-extrabold text-white mb-6 flex items-center gap-3">
              <span className="bg-white/5 border border-white/15 w-8 h-8 rounded-none flex items-center justify-center text-[#FF3B00] font-bold font-mono text-xs select-none">
                2
              </span>
              Payment Method
            </h2>

            <div className="space-y-4">
              
              {/* Box 1: Credit Card Detail Section */}
              <div className={`border rounded-none p-4 transition-all relative ${
                paymentOption === 'card' 
                  ? 'border-2 border-[#FF3B00] bg-white/5 shadow-md'
                  : 'border-white/10 bg-neutral-900 opacity-60 hover:opacity-100'
              }`}>
                <div className="flex items-center justify-between mb-4 cursor-pointer" onClick={() => setPaymentOption('card')}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment-method-choices"
                      checked={paymentOption === 'card'}
                      onChange={() => setPaymentOption('card')}
                      className="text-[#FF3B00] focus:ring-0 h-4.5 w-4.5 border-white/20 bg-neutral-900 appearance-none checked:bg-[#FF3B00] rounded-full cursor-pointer"
                    />
                    <span className="font-sans text-[14px] font-bold text-white uppercase tracking-tight select-none">
                      Credit Card
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-white/50 font-bold uppercase tracking-widest bg-white/5 border border-white/10 px-2.5 py-1 rounded-none">
                    VISA / MC / AMEX
                  </span>
                </div>

                {paymentOption === 'card' && (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-white/5 animate-fade-in">
                    <div className="md:col-span-4">
                      <label className="block font-mono text-[9px] font-bold uppercase tracking-widest text-white/40 mb-1 leading-none">
                        Card Number
                      </label>
                      <input
                        type="text"
                        placeholder="0000 0000 0000 0000"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-3 py-2 bg-[#0A0A0A] border border-white/15 rounded-none shadow-xs focus:ring-1 focus:ring-[#FF3B00] focus:outline-none text-xs text-white font-mono placeholder-white/10"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block font-mono text-[9px] font-bold uppercase tracking-widest text-white/40 mb-1 leading-none">
                        Name on Card
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full px-3 py-2 bg-[#0A0A0A] border border-white/15 rounded-none shadow-xs focus:ring-1 focus:ring-[#FF3B00] focus:outline-none text-xs text-white font-sans placeholder-white/10"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] font-bold uppercase tracking-widest text-white/40 mb-1 leading-none">
                        Expiry (MM/YY)
                      </label>
                      <input
                        type="text"
                        placeholder="12/25"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-3 py-2 bg-[#0A0A0A] border border-white/15 rounded-none shadow-xs focus:ring-1 focus:ring-[#FF3B00] focus:outline-none text-xs text-white font-mono placeholder-white/10"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] font-bold uppercase tracking-widest text-white/40 mb-1 leading-none">
                        CVV
                      </label>
                      <input
                        type="password"
                        placeholder="123"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        maxLength={4}
                        className="w-full px-3 py-2 bg-[#0A0A0A] border border-white/15 rounded-none shadow-xs focus:ring-1 focus:ring-[#FF3B00] focus:outline-none text-xs text-white font-mono placeholder-white/10"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Box 2: PayPal Selector Option */}
              <div className={`border rounded-none p-4 transition-all relative cursor-pointer ${
                paymentOption === 'paypal' 
                  ? 'border-2 border-[#FF3B00] bg-white/5 shadow-md'
                  : 'border-white/10 bg-neutral-900 opacity-60 hover:opacity-100'
              }`} onClick={() => setPaymentOption('paypal')}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment-method-choices"
                      checked={paymentOption === 'paypal'}
                      onChange={() => setPaymentOption('paypal')}
                      className="text-[#FF3B00] focus:ring-0 h-4.5 w-4.5 border-white/20 bg-neutral-900 appearance-none checked:bg-[#FF3B00] rounded-full cursor-pointer"
                    />
                    <span className="font-sans text-[14px] font-bold text-white uppercase tracking-tight select-none">
                      PayPal
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-[#FF3B00] font-extrabold uppercase bg-white/5 border border-white/10 px-2 py-0.5 rounded-none italic">
                    Paypal Express
                  </span>
                </div>
              </div>

            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: Order summary details list */}         <div className="lg:col-span-5 xl:col-span-4 sticky top-28">
          <section className="bg-[#121212] border border-white/10 rounded-none p-6 shadow-2xl flex flex-col text-white">
            <h2 className="font-sans text-base uppercase tracking-wider font-extrabold text-white mb-6 border-b border-white/5 pb-4">
              Order Summary
            </h2>

            {/* List of dynamic laptops / accessories */}
            <div className="space-y-5 mb-5 max-h-[280px] overflow-y-auto pr-1">
              {cartItems.length > 0 ? (
                cartItems.map((item) => {
                  return (
                    <div key={item.id} className="flex gap-3.5 group pb-4 border-b border-white/5 last:border-b-0 last:pb-0 items-start">
                      <div className="w-16 h-16 bg-[#000000] border border-white/5 rounded-none flex-shrink-0 flex items-center justify-center relative overflow-hidden">
                        <img
                          src={ACCESSORY_COVERS[item.product.id] || item.product.image}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain p-1 w-14 h-14 mix-blend-lighten transform group-hover:scale-102 transition-transform duration-300"
                        />
                      </div>
                      
                      <div className="flex-grow flex flex-col justify-between min-h-[64px]">
                        <div>
                          <h3 className="font-sans text-xs font-bold text-white uppercase italic leading-tight">
                            {item.product.name}
                          </h3>
                          <div className="font-mono text-[9px] text-white/40 font-semibold mt-0.5 uppercase tracking-wide">
                            {item.selectedRam} / {item.selectedStorage}
                          </div>
                        </div>

                        {/* Qty selectors */}
                        <div className="flex items-end justify-between mt-2.5">
                          <div className="flex items-center bg-neutral-950 border border-white/10 rounded-none w-fit">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  onUpdateQuantity(item.id, item.quantity - 1);
                                } else {
                                  onRemoveItem(item.id);
                                }
                              }}
                              className="w-5.5 h-5.5 flex items-center justify-center text-white/40 hover:text-[#FF3B00] transition-colors cursor-pointer"
                              aria-label="Decrease Quantity"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="font-mono text-[11px] font-bold w-6 text-center text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="w-5.5 h-5.5 flex items-center justify-center text-white/40 hover:text-[#FF3B00] transition-colors cursor-pointer"
                              aria-label="Increase Quantity"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>
                          
                          <div className="font-mono text-xs font-bold text-white">
                            ${(item.addedPrice * item.quantity).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8 text-white/30">
                  <ShoppingCart className="w-8 h-8 mx-auto mb-2 opacity-50 text-white/40" />
                  <p className="text-xs font-mono uppercase tracking-wider">Your shopping cart is empty</p>
                </div>
              )}
            </div>

            {/* Dynamic Promo code action input */}
            <form onSubmit={handleApplyPromo} className="flex gap-2 mb-5 border-y border-white/5 py-4">
              <input
                type="text"
                placeholder="Promo Code"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                className="flex-grow bg-neutral-950 border border-white/10 rounded-none shadow-xs font-mono text-xs font-bold uppercase py-1.5 px-3 focus:outline-none focus:ring-1 focus:ring-[#FF3B00] text-white placeholder-white/20"
              />
              <button
                type="submit"
                className="bg-neutral-900 border border-white/10 text-white font-mono text-[10px] font-bold px-3.5 py-1.5 rounded-none hover:bg-white hover:text-black hover:border-transparent transition-all uppercase leading-none cursor-pointer"
              >
                APPLY
              </button>
            </form>

            {promoError && (
              <p className="text-[10px] text-red-500 font-mono mb-3 leading-none">{promoError}</p>
            )}
            {promoSuccess && (
              <p className="text-[10px] text-[#FF3B00] font-mono mb-3 leading-none">{promoSuccess}</p>
            )}

            {/* Financial Details Row Map */}
            <div className="space-y-3 font-sans text-xs text-white/50 mb-5 border-b border-white/5 pb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-white/80 font-semibold">
                  ${financials.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              
              {activeDiscount > 0 && (
                <div className="flex justify-between text-[#FF3B00] font-semibold">
                  <span>Discount ({activeDiscount * 100}%)</span>
                  <span className="font-mono">
                    -${financials.discountAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping (Express Flat Rate)</span>
                <span className="font-mono text-white/80 font-semibold">
                  ${financials.shippingPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Estimated Tax (8.25%)</span>
                <span className="font-mono text-white/80 font-semibold">
                  ${financials.estimatedTax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* Calculations total sum */}
            <div className="flex justify-between items-center mb-6">
              <span className="font-mono font-bold text-white/40 uppercase tracking-widest text-[10px]">TOTAL AMOUNT</span>
              <span className="font-mono text-base font-bold text-white">
                ${financials.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            {/* Purchase action primary CTA */}
            <button
              onClick={handleCompletePurchase}
              className="w-full bg-[#FF3B00] text-black font-mono text-xs font-bold py-3.5 rounded-none uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(255,59,0,0.35)] hover:bg-white hover:text-black hover:shadow-none cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              Complete Purchase
            </button>

            <div className="mt-4 flex justify-center items-center gap-1.5 text-white/20 font-mono text-[9px] uppercase tracking-widest font-bold">
              <span>Verified encrypted gateway</span>
              <span className="w-1.5 h-1.5 bg-[#FF3B00] inline-block animate-pulse"></span>
            </div>
          </section>
        </div>

      </div>

    </div>
  );
};
