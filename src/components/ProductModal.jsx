import React, { useState } from 'react';
import { X, Heart, ShoppingBag, ShieldCheck, Hammer, Sparkles, Check, Truck, ArrowRight } from 'lucide-react';

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted
}) {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedWeight, setSelectedWeight] = useState(product.specs?.weight || '2.8 lbs (Light Pickup)');
  const [includeKnocking, setIncludeKnocking] = useState(true);
  const [laserText, setLaserText] = useState('');

  const knockingFee = 0; // Free service
  const totalPrice = (product.price + knockingFee) * quantity;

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
      padding: '1rem'
    }}>
      <div className="responsive-modal animate-fade-in" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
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

        {/* Product Image Section */}
        <div style={{
          background: 'linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 100%)',
          padding: '2.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justify: 'center',
          position: 'relative'
        }}>
          <img
            src={product.image}
            alt={product.name}
            style={{
              maxHeight: '340px',
              maxWidth: '100%',
              objectFit: 'contain',
              filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.12))'
            }}
          />
        </div>

        {/* Product Options & Details */}
        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>
              {product.brand} • {product.category.toUpperCase()}
            </div>

            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.2, marginBottom: '0.75rem' }}>
              {product.name}
            </h2>

            {/* Price Header */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0F172A' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <span style={{ fontSize: '0.95rem', color: '#94A3B8', textDecoration: 'line-through' }}>
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.5, marginBottom: '1.25rem' }}>
              {product.description}
            </p>

            {/* Technical Specs List */}
            {product.specs && (
              <div style={{
                background: '#F8FAFC',
                borderRadius: '12px',
                padding: '1rem',
                border: '1px solid #E2E8F0',
                marginBottom: '1.25rem',
                fontSize: '0.78rem'
              }}>
                <div style={{ fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  TECHNICAL SPECIFICATIONS
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem', color: '#64748B' }}>
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key}>
                      <strong style={{ color: '#0F172A' }}>{key.toUpperCase()}:</strong> {val}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions & Quantity */}
          <div>
            {/* Quantity Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0F172A' }}>Quantity:</div>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #CBD5E1', borderRadius: '8px', overflow: 'hidden' }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ width: '32px', height: '32px', background: '#F8FAFC', border: 'none', fontWeight: 700 }}>
                  -
                </button>
                <span style={{ padding: '0 0.85rem', fontSize: '0.85rem', fontWeight: 700 }}>{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ width: '32px', height: '32px', background: '#F8FAFC', border: 'none', fontWeight: 700 }}>
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart & Wishlist */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                onClick={handleAdd}
                style={{
                  flex: 1,
                  background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                  color: '#FFFFFF',
                  border: '1px solid #D4AF37',
                  padding: '0.85rem',
                  borderRadius: '12px',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center',
                  gap: '0.6rem',
                  boxShadow: '0 4px 15px rgba(15, 23, 42, 0.2)'
                }}>
                <ShoppingBag size={18} color="#D4AF37" />
                <span>Add To Cart • ₹{totalPrice.toLocaleString('en-IN')}</span>
              </button>

              <button
                onClick={() => onToggleWishlist(product.id)}
                style={{
                  background: '#F8FAFC',
                  border: '1px solid #CBD5E1',
                  borderRadius: '12px',
                  width: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center'
                }}>
                <Heart size={20} color={isWishlisted ? '#DC2626' : '#64748B'} fill={isWishlisted ? '#DC2626' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
