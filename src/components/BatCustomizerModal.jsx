import React, { useState } from 'react';
import { X, Sparkles, Check, ShieldCheck, ShoppingBag, Palette, Sliders, Award } from 'lucide-react';
import batHero from '../assets/bat_hero.png';

export default function BatCustomizerModal({ isOpen, onClose, onAddToCart }) {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);
  const [willowGrade, setWillowGrade] = useState('Grade 1+ English Willow (₹39,999)');
  const [stickerTheme, setStickerTheme] = useState('Laser Gold & Black Chrome');
  const [weight, setWeight] = useState('2.8 lbs (Light Pickup)');
  const [handleType, setHandleType] = useState('Semi-Oval 12-Piece Singapore Cane');
  const [engraving, setEngraving] = useState('');
  const [toeGuard, setToeGuard] = useState('Black Rubber Toe Guard');

  const basePrice = willowGrade.includes('Grade 1+') ? 39999 : 24999;
  const knockingFee = 0; // Free
  const totalPrice = basePrice;

  const STICKER_OPTIONS = [
    { name: 'Laser Gold & Black Chrome', color: '#D4AF37' },
    { name: 'Matte Stealth Carbon', color: '#1E293B' },
    { name: 'Flame Red & Silver Foil', color: '#DC2626' },
    { name: 'Electric Emerald Green', color: '#059669' },
    { name: 'Royal Cyan Blue', color: '#0284C7' }
  ];

  const handleComplete = () => {
    onAddToCart({
      id: 'custom-bat-' + Date.now(),
      name: `Custom Configured ${willowGrade.split(' (')[0]} Bat`,
      category: 'english-willow',
      brand: 'Crown Custom Series',
      price: totalPrice,
      originalPrice: totalPrice + 5000,
      image: batHero,
      badge: 'CUSTOM BUILD',
      selectedWeight: weight,
      includeKnocking: true,
      laserText: engraving,
      specs: {
        willow: willowGrade.split(' (')[0],
        stickerTheme,
        handle: handleType,
        toeGuard
      }
    }, 1);
    onClose();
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
        maxWidth: '850px',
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
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            zIndex: 10
          }}>
          <X size={18} color="#64748B" />
        </button>

        {/* Left Side: Dynamic Preview Box */}
        <div style={{
          background: 'linear-gradient(180deg, #0F172A 0%, #1E293B 100%)',
          color: '#FFFFFF',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justify: 'space-between',
          borderRadius: '24px 0 0 24px'
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'rgba(212, 175, 55, 0.2)',
              border: '1px solid #D4AF37',
              color: '#FDE68A',
              padding: '0.25rem 0.75rem',
              borderRadius: '9999px',
              fontSize: '0.7rem',
              fontWeight: 800,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '0.75rem'
            }}>
              <Sparkles size={12} color="#D4AF37" />
              <span>ZS CRICKET INSPIRED CUSTOMIZER</span>
            </div>

            <h3 className="heading-display" style={{ fontSize: '1.8rem', color: '#FFF', lineHeight: 1 }}>
              BUILD YOUR CUSTOM BAT
            </h3>
          </div>

          {/* Bat Visual */}
          <div style={{ position: 'relative', margin: '1.5rem 0', width: '100%', textAlign: 'center' }}>
            <img
              src={batHero}
              alt="Custom Bat Preview"
              style={{
                maxHeight: '260px',
                objectFit: 'contain',
                borderRadius: '12px'
              }}
            />
            {engraving && (
              <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(0,0,0,0.85)',
                color: '#D4AF37',
                padding: '0.2rem 0.6rem',
                borderRadius: '4px',
                fontSize: '0.7rem',
                fontFamily: 'monospace',
                fontWeight: 700,
                border: '1px solid #D4AF37'
              }}>
                LASER: "{engraving.toUpperCase()}"
              </div>
            )}
          </div>

          {/* Configuration Summary Badge */}
          <div style={{
            background: 'rgba(255,255,255,0.08)',
            padding: '0.85rem',
            borderRadius: '12px',
            width: '100%',
            fontSize: '0.78rem'
          }}>
            <div style={{ color: '#D4AF37', fontWeight: 800, marginBottom: '0.3rem' }}>
              CONFIGURATION SUMMARY
            </div>
            <div>• Theme: <strong>{stickerTheme}</strong></div>
            <div>• Weight: <strong>{weight}</strong></div>
            <div>• Handle: <strong>{handleType}</strong></div>
          </div>
        </div>

        {/* Right Side: Options Form */}
        <div style={{ padding: '2rem' }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.25rem' }}>
            Select Your Specs & Sticker Theme
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* 1. Willow Cleft Grade */}
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0F172A', display: 'block', marginBottom: '0.4rem' }}>
                1. Select Timber Cleft Grade:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {[
                  'Grade 1+ English Willow (₹39,999)',
                  'Grade 1 English Willow (₹24,999)'
                ].map((g, idx) => (
                  <button
                    key={idx}
                    onClick={() => setWillowGrade(g)}
                    style={{
                      padding: '0.65rem',
                      borderRadius: '8px',
                      border: `2px solid ${willowGrade === g ? '#D4AF37' : '#E2E8F0'}`,
                      background: willowGrade === g ? '#FFFBEB' : '#F8FAFC',
                      color: '#0F172A',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}>
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Sticker Theme Palette */}
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0F172A', display: 'block', marginBottom: '0.4rem' }}>
                2. Select Sticker Color Theme:
              </label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {STICKER_OPTIONS.map((st) => (
                  <button
                    key={st.name}
                    onClick={() => setStickerTheme(st.name)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.45rem 0.75rem',
                      borderRadius: '8px',
                      border: `2px solid ${stickerTheme === st.name ? '#D4AF37' : '#E2E8F0'}`,
                      background: stickerTheme === st.name ? '#FFFBEB' : '#F8FAFC',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}>
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: st.color }} />
                    <span>{st.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Weight Profile */}
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0F172A', display: 'block', marginBottom: '0.4rem' }}>
                3. Custom Weight Target:
              </label>
              <select
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.82rem', background: '#FFF' }}>
                <option value="2.7 lbs (Super Light Pickup - 1140g)">2.7 lbs (Super Light Pickup - 1140g)</option>
                <option value="2.8 lbs (Light Pickup - 1160g)">2.8 lbs (Light Pickup - 1160g)</option>
                <option value="2.9 lbs (Medium Balanced - 1180g)">2.9 lbs (Medium Balanced - 1180g)</option>
                <option value="2.10 lbs (Heavy Power - 1200g)">2.10 lbs (Heavy Power - 1200g)</option>
              </select>
            </div>

            {/* 4. Laser Engraving */}
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0F172A', display: 'block', marginBottom: '0.4rem' }}>
                4. Custom Spine Laser Name Engraving:
              </label>
              <input
                type="text"
                placeholder="e.g. FAISAL - #10"
                value={engraving}
                maxLength={20}
                onChange={(e) => setEngraving(e.target.value)}
                style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.82rem' }}
              />
            </div>

            {/* Final Price & Submit */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justify: 'space-between',
              marginTop: '1rem',
              paddingTop: '1rem',
              borderTop: '1px solid #E2E8F0'
            }}>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#64748B' }}>Total Build Cost:</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0F172A' }}>
                  ₹{totalPrice.toLocaleString('en-IN')}
                </div>
              </div>

              <button
                onClick={handleComplete}
                style={{
                  background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                  color: '#FFF',
                  border: '1px solid #D4AF37',
                  padding: '0.75rem 1.4rem',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                <ShoppingBag size={16} color="#D4AF37" />
                <span>Add Custom Bat To Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
