import React from 'react';
import slider2 from '../assets/hero_slider2.png';
import { Sparkles, Award } from 'lucide-react';

export default function ShowroomBatWall({ onExploreClick }) {
  return (
    <div style={{
      background: '#0B132B',
      color: '#FFFFFF',
      padding: '4rem 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 2.5rem auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: 'rgba(212, 175, 55, 0.15)',
            border: '1px solid #D4AF37',
            color: '#FDE68A',
            padding: '0.3rem 0.8rem',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem'
          }}>
            <Award size={14} color="#D4AF37" />
            <span>EXCLUSIVELY HAND-CRAFTED SHOWROOM CLEFTS</span>
          </div>

          <h2 className="heading-display" style={{ fontSize: '2.8rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1 }}>
            THE ILLUMINATED BAT VAULT
          </h2>
        </div>

        {/* Widescreen Showroom Wall Card */}
        <div style={{
          position: 'relative',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
          border: '1px solid rgba(212, 175, 55, 0.3)'
        }}>
          <img
            src={slider2}
            alt="Illuminated Cricket Bat Showroom Wall"
            style={{
              width: '100%',
              maxHeight: '420px',
              objectFit: 'cover',
              display: 'block'
            }}
          />

          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(11, 19, 43, 0.2) 0%, rgba(11, 19, 43, 0.85) 100%)',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '2.5rem'
          }}>
            <div style={{
              display: 'flex',
              justify: 'space-between',
              alignItems: 'center',
              width: '100%',
              flexWrap: 'wrap',
              gap: '1.5rem'
            }}>
              <div>
                <h3 className="heading-display" style={{ fontSize: '2rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '0.25rem' }}>
                  CUSTOM ENGRAVED PLAYER PROFILES
                </h3>
                <p style={{ fontSize: '0.85rem', color: '#CBD5E1', maxWidth: '500px' }}>
                  Choose your exact cleft weight, grain density, edge thickness, and custom laser name engraving.
                </p>
              </div>

              <button
                onClick={onExploreClick}
                style={{
                  background: '#D4AF37',
                  color: '#0F172A',
                  padding: '0.8rem 1.8rem',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  border: 'none',
                  boxShadow: '0 8px 20px rgba(212, 175, 55, 0.35)',
                  cursor: 'pointer'
                }}>
                EXPLORE VAULT BATS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
