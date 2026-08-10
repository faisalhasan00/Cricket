import React from 'react';
import { ArrowRight, ShieldCheck, Flame, Award, CheckCircle } from 'lucide-react';
import batHero from '../assets/bat_hero.png';

export default function Hero({ onExploreClick, onKnockingClick }) {
  return (
    <div style={{
      background: 'linear-gradient(180deg, #F8FAFC 0%, #EDF2F7 100%)',
      padding: '3.5rem 0 4rem 0',
      borderBottom: '1px solid #E2E8F0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background glow */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '10%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, rgba(255,255,255,0) 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          alignItems: 'center'
        }}>
          {/* Left Column: Copy & CTAs */}
          <div style={{ zIndex: 2 }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: '#FFFBEB',
              border: '1px solid #FDE68A',
              padding: '0.35rem 0.85rem',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: '#92400E',
              marginBottom: '1.25rem'
            }}>
              <Flame size={14} color="#D4AF37" />
              <span>FLAGSHIP 2026 PLAYER SPEC SERIES</span>
            </div>

            <h1 className="heading-display" style={{
              fontSize: '3.6rem',
              lineHeight: 0.95,
              fontWeight: 700,
              color: '#0F172A',
              marginBottom: '1rem'
            }}>
              UNLEASH Explosive <br />
              <span style={{ color: '#D4AF37' }}>DOMINANCE ON THE PITCH</span>
            </h1>

            <p style={{
              fontSize: '1.05rem',
              color: '#475569',
              marginBottom: '2rem',
              maxWidth: '540px',
              lineHeight: 1.6
            }}>
              Master-crafted from hand-selected Grade 1+ English Willow clefts. Featuring ultra-clean straight grains, massive 40mm power edges, and an extended sweet spot engineered for international level ping.
            </p>

            {/* Key feature pills */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '2.5rem'
            }}>
              {[
                'Grade 1+ Certified Willow',
                'Free Machine Knocking Included',
                '9-12 Clean Straight Grains',
                'Featherlight Pickup Balance'
              ].map((text, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  padding: '0.4rem 0.75rem',
                  borderRadius: '6px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: '#1E293B',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.02)'
                }}>
                  <CheckCircle size={14} color="#059669" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={onExploreClick}
                style={{
                  background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                  color: '#FFFFFF',
                  padding: '0.9rem 1.8rem',
                  borderRadius: '10px',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  boxShadow: '0 10px 20px rgba(15, 23, 42, 0.2)',
                  border: '1px solid #D4AF37'
                }}>
                <span>Shop Bat Collection</span>
                <ArrowRight size={18} color="#D4AF37" />
              </button>

              <button
                onClick={onKnockingClick}
                style={{
                  background: '#FFFFFF',
                  color: '#0F172A',
                  border: '1px solid #CBD5E1',
                  padding: '0.9rem 1.5rem',
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
                }}>
                Custom Oiling & Knocking
              </button>
            </div>
          </div>

          {/* Right Column: Hero Visual Card */}
          <div style={{ position: 'relative', textAlign: 'center' }}>
            <div style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '1.5rem',
              boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08)',
              border: '1px solid #E2E8F0',
              position: 'relative'
            }}>
              {/* Product Badge */}
              <div style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                background: '#0F172A',
                color: '#D4AF37',
                padding: '0.4rem 0.9rem',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 800,
                letterSpacing: '0.05em',
                border: '1px solid #D4AF37',
                zIndex: 3
              }}>
                👑 APEX SOVEREIGN EDITION
              </div>

              <img
                src={batHero}
                alt="Apex Sovereign Grade 1+ English Willow Cricket Bat"
                style={{
                  width: '100%',
                  maxHeight: '440px',
                  objectFit: 'cover',
                  borderRadius: '16px',
                  display: 'block',
                  transition: 'transform 0.4s ease'
                }}
              />

              {/* Bottom Specs Bar */}
              <div style={{
                marginTop: '1.25rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.5rem',
                background: '#F8FAFC',
                padding: '0.75rem',
                borderRadius: '12px',
                border: '1px solid #F1F5F9'
              }}>
                <div>
                  <div style={{ fontSize: '0.65rem', color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Willow</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0F172A' }}>Grade 1+ UK</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.65rem', color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Edges</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0F172A' }}>40mm Full</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.65rem', color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Ping Test</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#059669' }}>9.9 / 10</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
