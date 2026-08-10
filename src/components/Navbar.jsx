import React from 'react';
import { ShoppingBag, Heart, Search, Award, Compass, HelpCircle, Sliders } from 'lucide-react';

export default function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  setSearchQuery,
  onOpenWizard,
  onOpenCareGuide,
  onOpenCustomizer
}) {
  return (
    <header className="glass-header" style={{ position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justify: 'space-between',
        height: '75px',
        gap: '1.5rem'
      }}>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
          <div style={{
            width: '42px',
            height: '42px',
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.15)',
            border: '1px solid #D4AF37'
          }}>
            <Award size={24} color="#D4AF37" />
          </div>
          <div>
            <div className="heading-display" style={{
              fontSize: '1.8rem',
              lineHeight: 0.9,
              fontWeight: 700,
              color: '#0F172A',
              letterSpacing: '0.05em'
            }}>
              APEX <span style={{ color: '#D4AF37' }}>CRICKET</span>
            </div>
            <div style={{
              fontSize: '0.65rem',
              fontWeight: 600,
              color: '#64748B',
              letterSpacing: '0.15em',
              textTransform: 'uppercase'
            }}>
              Master Crafted Equipment
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div style={{ flex: 1, maxWidth: '380px', position: 'relative' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#F1F5F9',
            borderRadius: '9999px',
            padding: '0.5rem 1rem',
            border: '1px solid #E2E8F0',
            transition: 'all 0.2s ease'
          }}>
            <Search size={18} color="#64748B" style={{ marginRight: '0.5rem' }} />
            <input
              type="text"
              placeholder="Search bats, English willow, Pittards gloves..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                fontSize: '0.875rem',
                color: '#0F172A'
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '0.8rem',
                  color: '#64748B',
                  cursor: 'pointer',
                  fontWeight: 700
                }}>
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Actions & Utilities */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Custom Bat Configurator Button (Inspired by ZS Cricket) */}
          <button
            onClick={onOpenCustomizer}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
              color: '#D4AF37',
              border: '1px solid #D4AF37',
              padding: '0.5rem 0.85rem',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.8rem',
              boxShadow: '0 4px 10px rgba(15,23,42,0.15)'
            }}>
            <Sliders size={16} color="#D4AF37" />
            <span>Custom Bat Configurator</span>
          </button>

          {/* Bat Finder Wizard Button */}
          <button
            onClick={onOpenWizard}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: '#FFFBEB',
              color: '#92400E',
              border: '1px solid #FDE68A',
              padding: '0.5rem 0.85rem',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.8rem'
            }}>
            <Compass size={16} color="#D4AF37" />
            <span>Bat Finder</span>
          </button>

          {/* Wishlist */}
          <button
            onClick={onOpenWishlist}
            aria-label="Wishlist"
            style={{
              position: 'relative',
              background: '#F8FAFC',
              border: '1px solid #E2E8F0',
              padding: '0.6rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justify: 'center'
            }}>
            <Heart size={20} color={wishlistCount > 0 ? '#DC2626' : '#475569'} fill={wishlistCount > 0 ? '#DC2626' : 'none'} />
            {wishlistCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: '#DC2626',
                color: '#FFF',
                fontSize: '0.65rem',
                fontWeight: 800,
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justify: 'center'
              }}>
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Drawer Toggle */}
          <button
            onClick={onOpenCart}
            style={{
              background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
              color: '#FFFFFF',
              border: '1px solid #D4AF37',
              padding: '0.55rem 1.1rem',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.15)',
              position: 'relative'
            }}>
            <ShoppingBag size={18} color="#D4AF37" />
            <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>Cart</span>
            <span style={{
              background: '#D4AF37',
              color: '#0F172A',
              fontWeight: 800,
              fontSize: '0.75rem',
              padding: '0.1rem 0.45rem',
              borderRadius: '9999px'
            }}>
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
