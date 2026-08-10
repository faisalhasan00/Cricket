import React from 'react';
import { Star, Eye, ShoppingBag, Heart, Check } from 'lucide-react';

export default function ProductCard({
  product,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  isInCart
}) {
  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div style={{
      background: '#FFFFFF',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
      border: '1px solid #E2E8F0',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      transition: 'transform 0.25s ease, box-shadow 0.25s ease'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-6px)';
      e.currentTarget.style.boxShadow = '0 16px 32px rgba(15, 23, 42, 0.1)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 14px rgba(15, 23, 42, 0.05)';
    }}>
      {/* Top Image Box */}
      <div style={{
        position: 'relative',
        height: '260px',
        background: '#F8FAFC',
        overflow: 'hidden',
        cursor: 'pointer'
      }}
      onClick={() => onQuickView(product)}>
        {/* Discount / Category Badge */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.35rem',
          zIndex: 2
        }}>
          {product.badge && (
            <span className="badge-gold">
              {product.badge}
            </span>
          )}
          {discountPct > 0 && (
            <span style={{
              background: '#DC2626',
              color: '#FFF',
              fontSize: '0.65rem',
              fontWeight: 800,
              padding: '0.2rem 0.5rem',
              borderRadius: '9999px',
              width: 'fit-content'
            }}>
              SAVE {discountPct}%
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(255, 255, 255, 0.9)',
            border: 'none',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            zIndex: 2,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            cursor: 'pointer'
          }}>
          <Heart
            size={18}
            color={isWishlisted ? '#DC2626' : '#64748B'}
            fill={isWishlisted ? '#DC2626' : 'none'}
          />
        </button>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s ease'
          }}
        />

        {/* Quick View Overlay Button */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(15, 23, 42, 0.85)',
          color: '#FFFFFF',
          padding: '0.45rem 1rem',
          borderRadius: '9999px',
          fontSize: '0.75rem',
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          backdropFilter: 'blur(4px)'
        }}>
          <Eye size={14} color="#D4AF37" />
          <span>Quick Spec View</span>
        </div>
      </div>

      {/* Card Details */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.4rem' }}>
            <div style={{ display: 'flex', color: '#F59E0B' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={13} fill="#F59E0B" color="#F59E0B" />
              ))}
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0F172A' }}>{product.rating}</span>
            <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>({product.reviewsCount})</span>
          </div>

          {/* Title */}
          <h3
            onClick={() => onQuickView(product)}
            style={{
              fontSize: '0.98rem',
              fontWeight: 700,
              color: '#0F172A',
              marginBottom: '0.5rem',
              lineHeight: 1.3,
              cursor: 'pointer'
            }}>
            {product.name}
          </h3>

          {/* Spec summary snippet */}
          {product.specs?.willow && (
            <div style={{
              fontSize: '0.75rem',
              color: '#64748B',
              marginBottom: '0.75rem',
              background: '#F8FAFC',
              padding: '0.35rem 0.6rem',
              borderRadius: '6px',
              border: '1px solid #F1F5F9'
            }}>
              <strong>{product.specs.willow}</strong> • {product.specs.grains}
            </div>
          )}
        </div>

        {/* Price & Add to Cart Action */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justify: 'space-between',
          marginTop: '0.75rem',
          paddingTop: '0.75rem',
          borderTop: '1px solid #F1F5F9'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span style={{ fontSize: '0.8rem', color: '#94A3B8', textDecoration: 'line-through' }}>
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <div style={{ fontSize: '0.68rem', color: '#059669', fontWeight: 700 }}>
              Free Knocking Included
            </div>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            style={{
              background: isInCart ? '#059669' : 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
              color: '#FFFFFF',
              border: isInCart ? 'none' : '1px solid #D4AF37',
              padding: '0.6rem 0.9rem',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 4px 10px rgba(15, 23, 42, 0.12)'
            }}>
            {isInCart ? (
              <>
                <Check size={16} color="#FFF" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag size={16} color="#D4AF37" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
