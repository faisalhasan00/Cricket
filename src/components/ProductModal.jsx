import React, { useState } from 'react';
import { X, Star, ShieldCheck, Check, Hammer, Award, ShoppingBag, Sparkles, Heart } from 'lucide-react';

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted
}) {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [includeKnocking, setIncludeKnocking] = useState(true);
  const [laserText, setLaserText] = useState('');
  const [selectedWeight, setSelectedWeight] = useState('2.8 lbs (Light Pickup)');

  const handleAdd = () => {
    onAddToCart({
      ...product,
      selectedWeight,
      includeKnocking,
      laserText
    }, quantity);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(8px)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justify: 'center',
      padding: '1.5rem'
    }}>
      <div className="animate-fade-in" style={{
        background: '#FFFFFF',
        borderRadius: '24px',
        maxWidth: '900px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: '#F1F5F9',
            border: 'none',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            zIndex: 10
          }}>
          <X size={20} color="#64748B" />
        </button>

        {/* Left Side: Product Image & Badges */}
        <div style={{
          background: '#F8FAFC',
          padding: '2.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justify: 'center',
          position: 'relative'
        }}>
          {product.badge && (
            <div style={{
              position: 'absolute',
              top: '1.25rem',
              left: '1.25rem',
              background: '#0F172A',
              color: '#D4AF37',
              padding: '0.35rem 0.8rem',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 800,
              border: '1px solid #D4AF37'
            }}>
              {product.badge}
            </div>
          )}

          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              maxHeight: '380px',
              objectFit: 'contain',
              borderRadius: '16px'
            }}
          />

          <div style={{
            marginTop: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            background: '#FFFFFF',
            padding: '0.75rem 1.25rem',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.04)'
          }}>
            <ShieldCheck size={20} color="#059669" />
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#1E293B' }}>
              Hand-Checked by Senior Craftsman Before Dispatch
            </span>
          </div>
        </div>

        {/* Right Side: Product Details & Specs */}
        <div style={{ padding: '2.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {product.brand}
            </span>
            <span style={{ color: '#CBD5E1' }}>•</span>
            <span style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600 }}>
              SKU: {product.id.toUpperCase()}
            </span>
          </div>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.25, marginBottom: '0.75rem' }}>
            {product.name}
          </h2>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', color: '#F59E0B' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
              ))}
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>{product.rating}</span>
            <span style={{ fontSize: '0.85rem', color: '#64748B' }}>({product.reviewsCount} verified cricketer reviews)</span>
          </div>

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <span style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: '1rem', color: '#94A3B8', textDecoration: 'line-through' }}>
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
            <span style={{ background: '#ECFDF5', color: '#047857', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700 }}>
              In Stock & Ready To Dispatch
            </span>
          </div>

          <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.5rem' }}>
            {product.description}
          </p>

          {/* Detailed Specs Table */}
          {product.specs && (
            <div style={{
              background: '#F8FAFC',
              borderRadius: '12px',
              padding: '1rem',
              marginBottom: '1.5rem',
              border: '1px solid #F1F5F9'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={15} color="#D4AF37" />
                <span>TECHNICAL CRAFTSMAN SPECIFICATIONS</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.78rem' }}>
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ color: '#64748B', fontSize: '0.7rem', textTransform: 'capitalize' }}>
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                    <strong style={{ color: '#0F172A' }}>{val}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Custom Add-Ons */}
          {product.category.includes('willow') && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {/* Weight Selector */}
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0F172A', display: 'block', marginBottom: '0.35rem' }}>
                  Select Bat Weight Preference:
                </label>
                <select
                  value={selectedWeight}
                  onChange={(e) => setSelectedWeight(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.8rem',
                    borderRadius: '8px',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.85rem',
                    background: '#FFFFFF'
                  }}>
                  <option value="2.7 lbs (Super Light Pickup)">2.7 lbs (Super Light Pickup)</option>
                  <option value="2.8 lbs (Light Pickup - Most Popular)">2.8 lbs (Light Pickup - Most Popular)</option>
                  <option value="2.9 lbs (Medium Balanced Pickup)">2.9 lbs (Medium Balanced Pickup)</option>
                  <option value="2.10 lbs (Heavy Power Pickup)">2.10 lbs (Heavy Power Pickup)</option>
                </select>
              </div>

              {/* Machine Knocking Service Toggle */}
              <div style={{
                background: includeKnocking ? '#FFFBEB' : '#F8FAFC',
                border: `1.5px solid ${includeKnocking ? '#FDE68A' : '#E2E8F0'}`,
                padding: '0.85rem',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
                cursor: 'pointer'
              }}
              onClick={() => setIncludeKnocking(!includeKnocking)}>
                <input
                  type="checkbox"
                  checked={includeKnocking}
                  onChange={() => {}}
                  style={{ marginTop: '0.25rem', accentColor: '#D4AF37' }}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Hammer size={15} color="#D4AF37" />
                    <span>Free 15,000 Machine Knocking & Linseed Oiling Service</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.2rem' }}>
                    Ready to play out of the box. Includes anti-scuff face sheet & rubber toe guard protection.
                  </div>
                </div>
              </div>

              {/* Laser Engraving Input */}
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0F172A', display: 'block', marginBottom: '0.35rem' }}>
                  Custom Laser Name Engraving (Optional):
                </label>
                <input
                  type="text"
                  placeholder="e.g. FAISAL - #10"
                  maxLength={20}
                  value={laserText}
                  onChange={(e) => setLaserText(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.8rem',
                    borderRadius: '8px',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.85rem'
                  }}
                />
              </div>
            </div>
          )}

          {/* Quantity & Add to Cart Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid #CBD5E1',
              borderRadius: '8px',
              overflow: 'hidden'
            }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{ width: '36px', height: '36px', background: '#F8FAFC', fontSize: '1rem', fontWeight: 700 }}>
                -
              </button>
              <span style={{ padding: '0 1rem', fontSize: '0.9rem', fontWeight: 700 }}>{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={{ width: '36px', height: '36px', background: '#F8FAFC', fontSize: '1rem', fontWeight: 700 }}>
                +
              </button>
            </div>

            <button
              onClick={handleAdd}
              style={{
                flex: 1,
                background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                color: '#FFFFFF',
                border: '1px solid #D4AF37',
                padding: '0.8rem 1.5rem',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.95rem',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                gap: '0.6rem',
                boxShadow: '0 6px 16px rgba(15, 23, 42, 0.2)'
              }}>
              <ShoppingBag size={18} color="#D4AF37" />
              <span>Add to Cart (₹{(product.price * quantity).toLocaleString('en-IN')})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
