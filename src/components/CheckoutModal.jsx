import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, CreditCard, Lock, Award, PackageCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CheckoutModal({
  isOpen,
  onClose,
  summary,
  cartItems,
  onClearCart
}) {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: 'Faisal Ahmad',
    email: 'faisal@example.com',
    phone: '+91 98765 43210',
    address: '100 Cricket Stadium Way, Suite 400',
    city: 'Mumbai',
    country: 'India',
    zip: '400001',
    cardNum: '•••• •••• •••• 4242',
    expiry: '12/28',
    cvv: '999'
  });

  const [orderId, setOrderId] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCompleteOrder = () => {
    const generatedId = 'APEX-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedId);
    setStep(3);

    // Fire celebration confetti
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (e) {}

    onClearCart();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(8px)',
      zIndex: 110,
      display: 'flex',
      alignItems: 'center',
      justify: 'center',
      padding: '1.5rem'
    }}>
      <div className="animate-fade-in" style={{
        background: '#FFFFFF',
        borderRadius: '24px',
        maxWidth: '700px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
        position: 'relative',
        padding: '2rem'
      }}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: '#F1F5F9',
            border: 'none',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justify: 'center'
          }}>
          <X size={18} color="#64748B" />
        </button>

        {/* Steps Indicator */}
        {step < 3 && (
          <div style={{ marginBottom: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <Lock size={16} color="#D4AF37" />
              <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Encrypted 256-Bit Express Checkout
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div style={{ flex: 1, height: '4px', background: step >= 1 ? '#D4AF37' : '#E2E8F0', borderRadius: '2px' }} />
              <div style={{ flex: 1, height: '4px', background: step >= 2 ? '#D4AF37' : '#E2E8F0', borderRadius: '2px' }} />
            </div>
          </div>
        )}

        {/* Step 1: Shipping Details */}
        {step === 1 && (
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>
              1. Delivery & Knocking Shipping Address
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.3rem' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.85rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.3rem' }}>
                  Email Address (For Order Tracking)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.85rem' }}
                />
              </div>

              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.3rem' }}>
                  Street Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.85rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.3rem' }}>
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.85rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.3rem' }}>
                  Country
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.85rem', background: '#FFF' }}>
                  <option value="India">India</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Australia">Australia</option>
                  <option value="United Arab Emirates">United Arab Emirates</option>
                  <option value="United States">United States</option>
                  <option value="New Zealand">New Zealand</option>
                </select>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setStep(2)}
                style={{
                  background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                  color: '#FFF',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '10px',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  border: '1px solid #D4AF37'
                }}>
                Continue to Payment →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Payment Method */}
        {step === 2 && (
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>
              2. Payment Method & Order Summary
            </h3>

            <div style={{
              background: '#F8FAFC',
              padding: '1rem',
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              marginBottom: '1.25rem'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.4rem' }}>
                Order Summary (₹{summary.grandTotal.toLocaleString('en-IN')})
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
                Items: {cartItems.length} • Free Knocking Included • Shipping: {summary.shippingCost === 0 ? 'FREE' : `₹${summary.shippingCost}`}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem' }}>
              <div style={{ padding: '0.85rem', border: '2px solid #D4AF37', borderRadius: '10px', background: '#FFFBEB', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CreditCard size={20} color="#D4AF37" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>UPI / NetBanking / Cards (Visa, Mastercard, RuPay)</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Instant clearance & dispatch setup</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginBottom: '1.5rem' }}>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.2rem' }}>
                  Card Number / UPI ID
                </label>
                <input
                  type="text"
                  name="cardNum"
                  value={formData.cardNum}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.85rem' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.2rem' }}>
                  Expiry Date
                </label>
                <input
                  type="text"
                  name="expiry"
                  value={formData.expiry}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.85rem' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.2rem' }}>
                  CVV Code
                </label>
                <input
                  type="password"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.85rem' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                onClick={() => setStep(1)}
                style={{ background: 'none', border: 'none', color: '#64748B', fontWeight: 600 }}>
                ← Edit Address
              </button>

              <button
                onClick={handleCompleteOrder}
                style={{
                  background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                  color: '#FFF',
                  padding: '0.85rem 1.8rem',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  border: 'none',
                  boxShadow: '0 8px 20px rgba(5, 150, 105, 0.25)'
                }}>
                Pay ₹{summary.grandTotal.toLocaleString('en-IN')} & Place Order 🎉
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Order Confirmation */}
        {step === 3 && (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: '#ECFDF5',
              border: '2px solid #10B981',
              display: 'flex',
              alignItems: 'center',
              justify: 'center',
              margin: '0 auto 1.25rem auto'
            }}>
              <CheckCircle size={36} color="#059669" />
            </div>

            <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
              Order Confirmed!
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#64748B', marginBottom: '1.5rem' }}>
              Thank you, <strong>{formData.fullName}</strong>. Your custom gear order has been registered for machine knocking & dispatch.
            </p>

            <div style={{
              background: '#F8FAFC',
              borderRadius: '16px',
              padding: '1.25rem',
              border: '1px solid #E2E8F0',
              textAlign: 'left',
              marginBottom: '1.5rem',
              fontSize: '0.85rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.5rem' }}>
                <span style={{ color: '#64748B' }}>Order Reference ID:</span>
                <strong style={{ color: '#0F172A', fontFamily: 'monospace', fontSize: '0.95rem' }}>{orderId}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: '#64748B' }}>Shipping To:</span>
                <span style={{ fontWeight: 600, color: '#0F172A' }}>{formData.address}, {formData.city}, {formData.country}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Estimated Delivery:</span>
                <span style={{ fontWeight: 700, color: '#059669' }}>2 - 4 Business Days (Express Air Shipping)</span>
              </div>
            </div>

            <button
              onClick={onClose}
              style={{
                background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                color: '#FFF',
                padding: '0.8rem 2rem',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.9rem',
                border: '1px solid #D4AF37'
              }}>
              Return to Storefront
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
