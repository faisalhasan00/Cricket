import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, Award, Compass, HelpCircle, Sliders, Menu, X } from 'lucide-react';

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="glass-header" style={{ position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justify: 'space-between',
        minHeight: '70px',
        paddingTop: '0.5rem',
        paddingBottom: '0.5rem',
        gap: '1rem'
      }}>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}>
          <div style={{
            width: '38px',
            height: '38px',
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.15)',
            border: '1px solid #D4AF37'
          }}>
            <Award size={22} color="#D4AF37" />
          </div>
          <div>
            <div className="heading-display" style={{
              fontSize: '1.6rem',
              lineHeight: 0.9,
              fontWeight: 700,
              color: '#0F172A',
              letterSpacing: '0.05em'
            }}>
              APEX <span style={{ color: '#D4AF37' }}>CRICKET</span>
            </div>
            <div style={{
              fontSize: '0.6rem',
              fontWeight: 600,
              color: '#64748B',
              letterSpacing: '0.12em',
              textTransform: 'uppercase'
            }}>
              Master Crafted Equipment
            </div>
          </div>
        </div>

        {/* Desktop Search Bar */}
        <div className="mobile-hide" style={{ flex: 1, maxWidth: '360px', position: 'relative' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#F1F5F9',
            borderRadius: '9999px',
            padding: '0.45rem 0.9rem',
            border: '1px solid #E2E8F0'
          }}>
            <Search size={16} color="#64748B" style={{ marginRight: '0.4rem' }} />
            <input
              type="text"
              placeholder="Search bats, gloves, pads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                fontSize: '0.82rem',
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

        {/* Desktop Actions */}
        <div className="mobile-hide" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {/* Custom Bat Configurator Button */}
          <button
            onClick={onOpenCustomizer}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
              color: '#D4AF37',
              border: '1px solid #D4AF37',
              padding: '0.45rem 0.8rem',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.78rem',
              boxShadow: '0 4px 10px rgba(15,23,42,0.15)'
            }}>
            <Sliders size={15} color="#D4AF37" />
            <span>Custom Configurator</span>
          </button>

          {/* Bat Finder Wizard Button */}
          <button
            onClick={onOpenWizard}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: '#FFFBEB',
              color: '#92400E',
              border: '1px solid #FDE68A',
              padding: '0.45rem 0.8rem',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.78rem'
            }}>
            <Compass size={15} color="#D4AF37" />
            <span>Bat Finder</span>
          </button>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            aria-label="Wishlist"
            style={{
              position: 'relative',
              background: '#F8FAFC',
              border: '1px solid #E2E8F0',
              padding: '0.5rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justify: 'center'
            }}>
            <Heart size={18} color={wishlistCount > 0 ? '#DC2626' : '#475569'} fill={wishlistCount > 0 ? '#DC2626' : 'none'} />
            {wishlistCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: '#DC2626',
                color: '#FFF',
                fontSize: '0.6rem',
                fontWeight: 800,
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justify: 'center'
              }}>
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            style={{
              background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
              color: '#FFFFFF',
              border: '1px solid #D4AF37',
              padding: '0.5rem 1rem',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.15)'
            }}>
            <ShoppingBag size={17} color="#D4AF37" />
            <span style={{ fontWeight: 600, fontSize: '0.82rem' }}>Cart</span>
            <span style={{
              background: '#D4AF37',
              color: '#0F172A',
              fontWeight: 800,
              fontSize: '0.72rem',
              padding: '0.1rem 0.4rem',
              borderRadius: '9999px'
            }}>
              {cartCount}
            </span>
          </button>
        </div>

        {/* Mobile Header Buttons (Cart + Far Right Hamburger Button) */}
        <div style={{ display: 'none' }} className="mobile-show-flex">
          <style>{`
            @media (max-width: 768px) {
              .mobile-show-flex { display: flex !important; align-items: center; gap: 0.6rem; margin-left: auto; }
            }
          `}</style>
          
          <button
            onClick={onOpenCart}
            style={{
              background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
              color: '#FFFFFF',
              border: '1px solid #D4AF37',
              padding: '0.45rem 0.85rem',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}>
            <ShoppingBag size={16} color="#D4AF37" />
            <span style={{
              background: '#D4AF37',
              color: '#0F172A',
              fontWeight: 800,
              fontSize: '0.7rem',
              padding: '0.1rem 0.35rem',
              borderRadius: '9999px'
            }}>
              {cartCount}
            </span>
          </button>

          {/* Far Right Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            style={{
              background: '#0F172A',
              border: '1px solid #D4AF37',
              padding: '0.5rem',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justify: 'center',
              boxShadow: '0 2px 8px rgba(15,23,42,0.2)'
            }}>
            {mobileMenuOpen ? <X size={20} color="#D4AF37" /> : <Menu size={20} color="#D4AF37" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation Menu */}
      {mobileMenuOpen && (
        <div className="animate-fade-in" style={{
          background: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '1rem 1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
        }}>
          {/* Mobile Search */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#F1F5F9',
            borderRadius: '8px',
            padding: '0.5rem 0.85rem',
            border: '1px solid #E2E8F0'
          }}>
            <Search size={16} color="#64748B" style={{ marginRight: '0.4rem' }} />
            <input
              type="text"
              placeholder="Search bats, gloves, pads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                fontSize: '0.85rem',
                color: '#0F172A'
              }}
            />
          </div>

          <button
            onClick={() => { setMobileMenuOpen(false); onOpenCustomizer(); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justify: 'center',
              gap: '0.5rem',
              background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
              color: '#D4AF37',
              border: '1px solid #D4AF37',
              padding: '0.7rem',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.85rem'
            }}>
            <Sliders size={16} color="#D4AF37" />
            <span>Custom Bat Configurator</span>
          </button>

          <button
            onClick={() => { setMobileMenuOpen(false); onOpenWizard(); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justify: 'center',
              gap: '0.5rem',
              background: '#FFFBEB',
              color: '#92400E',
              border: '1px solid #FDE68A',
              padding: '0.7rem',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.85rem'
            }}>
            <Compass size={16} color="#D4AF37" />
            <span>Bat Finder Wizard</span>
          </button>

          <button
            onClick={() => { setMobileMenuOpen(false); onOpenCareGuide(); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justify: 'center',
              gap: '0.5rem',
              background: '#F8FAFC',
              color: '#475569',
              border: '1px solid #E2E8F0',
              padding: '0.7rem',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.85rem'
            }}>
            <HelpCircle size={16} color="#64748B" />
            <span>Bat Care & Knocking Guide</span>
          </button>
        </div>
      )}
    </header>
  );
}
