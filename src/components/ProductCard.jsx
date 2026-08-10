import React from 'react';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';

export default function ProductCard({
  product,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  isInCart
}) {
  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div
      className="animate-fade-in"
      style={{
        background: '#FFFFFF',
        borderRadius: '16px',
        border: '1px solid #E2E8F0',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.03)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(15, 23, 42, 0.1)';
        e.currentTarget.style.borderColor = '#CBD5E1';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.03)';
        e.currentTarget.style.borderColor = '#E2E8F0';
      }}
    >
      {/* Badges Overlay */}
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '12px',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.35rem',
        alignItems: 'flex-start'
      }}>
        {product.badge && (
          <span style={{
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
            color: '#FFFFFF',
            border: '1px solid #DC2626',
            fontSize: '0.65rem',
            fontWeight: 800,
            padding: '0.2rem 0.55rem',
            borderRadius: '6px',
            letterSpacing: '0.05em'
          }}>
            {product.badge}
          </span>
        )}
        {discountPercent > 0 && (
          <span style={{
            background: '#DC2626',
            color: '#FFFFFF',
            fontSize: '0.65rem',
            fontWeight: 800,
            padding: '0.2rem 0.5rem',
            borderRadius: '6px'
          }}>
            -{discountPercent}% OFF
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product.id);
        }}
        aria-label="Wishlist button"
        style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          zIndex: 10,
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(4px)',
          border: 'none',
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justify: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}
      >
        <Heart
          size={18}
          color={isWishlisted ? '#DC2626' : '#64748B'}
          fill={isWishlisted ? '#DC2626' : 'none'}
        />
      </button>

      {/* Product Image Container */}
      <div
        onClick={() => onQuickView(product)}
        style={{
          height: '240px',
          background: 'linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 100%)',
          padding: '1.25rem',
          display: 'flex',
          alignItems: 'center',
          justify: 'center',
          cursor: 'pointer',
          position: 'relative'
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            maxHeight: '100%',
            maxWidth: '100%',
            objectFit: 'contain',
            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.1))',
            transition: 'transform 0.3s ease'
          }}
        />

        {/* Quick View Button on Hover Overlay */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          style={{
            position: 'absolute',
            bottom: '12px',
            background: 'rgba(15, 23, 42, 0.85)',
            color: '#FFFFFF',
            border: 'none',
            padding: '0.4rem 0.85rem',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
          }}
        >
          <Eye size={14} color="#EF4444" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Card Info Content */}
      <div style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
            {product.brand}
          </div>

          <h3
            onClick={() => onQuickView(product)}
            style={{
              fontSize: '0.92rem',
              fontWeight: 700,
              color: '#0F172A',
              lineHeight: 1.3,
              marginBottom: '0.6rem',
              cursor: 'pointer'
            }}
          >
            {product.name}
          </h3>
        </div>

        {/* Price & Add to Cart */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #F1F5F9' }}>
          <div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </div>
            {product.originalPrice > product.price && (
              <div style={{ fontSize: '0.75rem', color: '#94A3B8', textDecoration: 'line-through' }}>
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </div>
            )}
          </div>

          <button
            onClick={() => onAddToCart(product)}
            style={{
              background: isInCart ? '#10B981' : 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
              color: '#FFFFFF',
              border: isInCart ? '1px solid #10B981' : '1px solid #DC2626',
              padding: '0.55rem 0.85rem',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.78rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            {isInCart ? <Check size={14} /> : <ShoppingBag size={14} color="#EF4444" />}
            <span>{isInCart ? 'Added' : 'Add'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
