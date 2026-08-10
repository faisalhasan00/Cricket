import React from 'react';
import slider2 from '../assets/hero_slider2.png';
import { Award } from 'lucide-react';

export default function ShowroomBatWall({ onExploreClick }) {
  return (
    <div style={{
      background: '#0B132B',
      color: '#FFFFFF',
      padding: '3rem 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            background: 'rgba(212, 175, 55, 0.15)',
            border: '1px solid #D4AF37',
            color: '#FDE68A',
            padding: '0.25rem 0.75rem',
            borderRadius: '9999px',
            fontSize: '0.7rem',
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '0.5rem'
          }}>
            <Award size={13} color="#D4AF37" />
            <span>EXCLUSIVE SHOWROOM VAULT</span>
          </div>

          <h2 className="heading-display" style={{ fontSize: '2.6rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1 }}>
            THE ILLUMINATED BAT VAULT
          </h2>
        </div>

        {/* Widescreen Showroom Wall Card */}
        <div style={{
          position: 'relative',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
          border: '1px solid rgba(212, 175, 55, 0.3)'
        }}>
          <img
            src={slider2}
            alt="Illuminated Cricket Bat Showroom Wall"
            style={{
              width: '100%',
              maxHeight: '380px',
              objectFit: 'cover',
              display: 'block'
            }}
          />

          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(11, 19, 43, 0.1) 0%, rgba(11, 19, 43, 0.8) 100%)',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '2rem'
          }}>
            <div style={{
              display: 'flex',
              justify: 'space-between',
              alignItems: 'center',
              width: '100%',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div>
                <h3 className="heading-display" style={{ fontSize: '1.8rem', fontWeight: 700, color: '#FFFFFF' }}>
                  CUSTOM ENGRAVED PLAYER PROFILES
                </h3>
              </div>

              <button
                onClick={onExploreClick}
                style={{
                  background: '#D4AF37',
                  color: '#0F172A',
                  padding: '0.75rem 1.6rem',
                  borderRadius: '8px',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  border: 'none',
                  boxShadow: '0 6px 16px rgba(212, 175, 55, 0.35)',
                  cursor: 'pointer'
                }}>
                EXPLORE VAULT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
