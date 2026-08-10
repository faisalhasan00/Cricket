import React from 'react';
import { Award, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function ReviewsSection() {
  const REVIEWS = [
    {
      name: 'Rohan Mehta',
      role: 'First-Grade Club Captain, Sydney',
      title: 'Sensational Ping & Incredible Balance!',
      comment: 'Ordered the Sovereign Grade 1+ English Willow with the 15,000 knocking service. Bat arrived in 4 days, pre-oiled with 11 straight clean grains. Scored a 94 off 62 balls on debut!'
    },
    {
      name: 'Aarav Sharma',
      role: 'Ranji Trophy Player, Delhi',
      title: 'Pittards Leather Gloves are Unmatched',
      comment: 'The matrix pro gloves provide world-class palm feel and flexibility. Zero finger sting even against 140+ kph bowling in match nets.'
    },
    {
      name: 'David Miller',
      role: 'County Player, UK',
      title: 'Best International Shipping Experience',
      comment: 'Order shipped to the UK in 5 business days via DHL Air. Packaging was supreme in padded wooden bat casing. Authentic laser hologram verified!'
    }
  ];

  return (
    <div style={{
      background: '#F8FAFC',
      padding: '4rem 0',
      borderTop: '1px solid #E2E8F0',
      borderBottom: '1px solid #E2E8F0'
    }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: '#FFFBEB',
            border: '1px solid #FDE68A',
            color: '#92400E',
            padding: '0.3rem 0.8rem',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '0.5rem'
          }}>
            <Award size={14} color="#D4AF37" />
            <span>PLAYER TESTIMONIALS</span>
          </div>

          <h2 className="heading-display" style={{ fontSize: '2.6rem', fontWeight: 700, color: '#0F172A' }}>
            VERIFIED CHAMPION REVIEWS
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {REVIEWS.map((r, idx) => (
            <div key={idx} style={{
              background: '#FFFFFF',
              borderRadius: '16px',
              padding: '1.75rem',
              border: '1px solid #E2E8F0',
              boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
              display: 'flex',
              flexDirection: 'column',
              justify: 'space-between'
            }}>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                  "{r.title}"
                </h4>
                <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {r.comment}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderTop: '1px solid #F1F5F9', paddingTop: '1rem' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: '#0F172A',
                  color: '#D4AF37',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center',
                  fontSize: '0.9rem'
                }}>
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0F172A', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span>{r.name}</span>
                    <CheckCircle2 size={14} color="#10B981" />
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748B' }}>
                    {r.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
