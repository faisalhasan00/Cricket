import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Tag, Sparkles } from 'lucide-react';
import { PROMO_CODES } from '../data/products';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}) {
  if (!isOpen) return null;

  const [promoInput, setPromoInput] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [appliedCode, setAppliedCode] = useState('');

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = subtotal * discountRate;
  const freeShippingThreshold = 4999;
  const shippingCost = subtotal >= freeShippingThreshold || cartItems.length === 0 ? 0 : 250;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setDiscountRate(PROMO_CODES[code]);
      setAppliedCode(code);
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code. Try "CRICKET20" for 20% off!');
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(4px)',
      zIndex: 100,
      display: 'flex',
      justify: 'flex-end'
    }}>
      <div className="animate-slide-right" style={{
        background: '#FFFFFF',
        width: '100%',
        maxWidth: '460px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-10px 0 30px rgba(0,0,0,0.15)',
        position: 'relative'
      }}>
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          justify: 'space-between',
          background: '#F8FAFC'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ShoppingBag size={20} color="#D4AF37" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A' }}>
              Your Gear Cart ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})
            </h3>
          </div>

          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}>
            <X size={20} color="#64748B" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div style={{ padding: '0.85rem 1.5rem', background: '#FFFBEB', borderBottom: '1px solid #FDE68A' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#92400E', marginBottom: '0.3rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>
              {subtotal >= freeShippingThreshold ? (
                '🎉 You unlocked Free Express Shipping!'
              ) : (
                `Add ₹${(freeShippingThreshold - subtotal).toLocaleString('en-IN')} more for Free Shipping`
              )}
            </span>
          </div>
          <div style={{ height: '6px', background: '#FEF3C7', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${freeShippingProgress}%`,
              background: '#D4AF37',
              transition: 'width 0.4s ease'
            }} />
          </div>
        </div>

        {/* Cart Item List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#64748B' }}>
              <ShoppingBag size={48} color="#CBD5E1" style={{ marginBottom: '1rem' }} />
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>
                Your cart is empty
              </h4>
              <p style={{ fontSize: '0.85rem' }}>
                Explore our Grade 1+ English Willow bats and pro equipment.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cartItems.map((item) => (
                <div key={item.id} style={{
                  display: 'flex',
                  gap: '1rem',
                  padding: '0.85rem',
                  borderRadius: '12px',
                  border: '1px solid #E2E8F0',
                  background: '#FFFFFF'
                }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '70px',
                      height: '70px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      background: '#F8FAFC'
                    }}
                  />

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A', lineHeight: 1.3 }}>
                        {item.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8', padding: '0.1rem' }}>
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {item.selectedWeight && (
                      <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: '0.2rem' }}>
                        Weight: {item.selectedWeight}
                      </div>
                    )}

                    {item.includeKnocking && (
                      <div style={{ fontSize: '0.7rem', color: '#059669', fontWeight: 700, marginTop: '0.1rem' }}>
                        ✓ Machine Knocked & Oiled
                      </div>
                    )}

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justify: 'space-between',
                      marginTop: '0.5rem'
                    }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0F172A' }}>
                        ₹{item.price.toLocaleString('en-IN')}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #CBD5E1', borderRadius: '6px' }}>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          style={{ width: '26px', height: '26px', background: '#F8FAFC', fontWeight: 700 }}>
                          -
                        </button>
                        <span style={{ padding: '0 0.5rem', fontSize: '0.8rem', fontWeight: 700 }}>{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          style={{ width: '26px', height: '26px', background: '#F8FAFC', fontWeight: 700 }}>
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div style={{
            padding: '1.25rem 1.5rem',
            borderTop: '1px solid #E2E8F0',
            background: '#F8FAFC'
          }}>
            {/* Promo Code Entry */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="Promo code (e.g. CRICKET20)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '0.5rem 0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.8rem'
                  }}
                />
                <button
                  onClick={handleApplyPromo}
                  style={{
                    background: '#0F172A',
                    color: '#FFF',
                    padding: '0.5rem 0.9rem',
                    borderRadius: '8px',
                    fontSize: '0.8rem',
                    fontWeight: 700
                  }}>
                  Apply
                </button>
              </div>
              {appliedCode && (
                <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 700, marginTop: '0.25rem' }}>
                  ✓ Promo "{appliedCode}" applied! ({(discountRate * 100)}% discount)
                </div>
              )}
              {promoError && (
                <div style={{ fontSize: '0.72rem', color: '#DC2626', marginTop: '0.25rem' }}>
                  {promoError}
                </div>
              )}
            </div>

            {/* Calculations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.85rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748B' }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669', fontWeight: 600 }}>
                  <span>Discount ({(discountRate * 100)}%)</span>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748B' }}>
                <span>Shipping</span>
                <span>{shippingCost === 0 ? 'FREE' : `₹${shippingCost.toLocaleString('en-IN')}`}</span>
              </div>
              <div style={{
                display: 'flex',
                justify: 'space-between',
                fontSize: '1.1rem',
                fontWeight: 800,
                color: '#0F172A',
                paddingTop: '0.5rem',
                borderTop: '1px solid #E2E8F0'
              }}>
                <span>Grand Total</span>
                <span style={{ color: '#0F172A' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onCheckout({ subtotal, discountAmount, shippingCost, grandTotal, appliedCode });
              }}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                color: '#FFFFFF',
                border: '1px solid #D4AF37',
                padding: '0.9rem',
                borderRadius: '12px',
                fontWeight: 800,
                fontSize: '0.95rem',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                gap: '0.6rem',
                boxShadow: '0 8px 20px rgba(15, 23, 42, 0.2)'
              }}>
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} color="#D4AF37" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
