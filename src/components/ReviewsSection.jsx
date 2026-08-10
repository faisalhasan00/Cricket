import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';

export default function ReviewsSection() {
  const REVIEWS = [
    {
      name: 'Marcus Vance',
      role: 'First-Grade Club Captain, Sydney',
      rating: 5,
      title: 'Sensational Ping & Incredible Balance!',
      comment: 'Ordered the Apex Sovereign Grade 1+ English Willow with the 15,000 knocking service. Bat arrived in 4 days, pre-oiled with 11 straight clean grains. Scored a 94 off 62 balls on debut!'
    },
    {
      name: 'Aarav Sharma',
      role: 'Academy Opening Batsman, London',
      rating: 5,
      title: 'True Grade 1 Willow - Best Purchase Ever',
      comment: 'The Pittards leather gloves are so soft and breathable. The bat pickup feels like 2.7 lbs even though it has 40mm thick edges. Will never buy from anywhere else.'
    },
    {
      name: 'Liam O’Connor',
      role: 'Premier League All-Rounder, Melbourne',
      rating: 5,
      title: 'Top-Notch Packaging & Genuine Hologram',
      comment: 'Checked the serial hologram on the spine and verified Grade 1+ UK cleft. Outstanding customer service and machine knocking was spot on.'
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
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3rem auto' }}>
          <div style={{
            fontSize: '0.75rem',
            fontWeight: 800,
            color: '#D4AF37',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '0.5rem'
          }}>
            TRUSTED BY PROFESSIONAL CRICKETERS WORLDWIDE
          </div>
          <h2 className="heading-display" style={{ fontSize: '2.4rem', fontWeight: 700, color: '#0F172A' }}>
            VERIFIED CHAMPION TESTIMONIALS
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.75rem'
        }}>
          {REVIEWS.map((r, i) => (
            <div key={i} style={{
              background: '#FFFFFF',
              borderRadius: '20px',
              padding: '1.75rem',
              boxShadow: '0 4px 20px rgba(15, 23, 42, 0.04)',
              border: '1px solid #E2E8F0',
              display: 'flex',
              flexDirection: 'column',
              justify: 'space-between'
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', color: '#F59E0B' }}>
                    {[...Array(r.rating)].map((_, idx) => (
                      <Star key={idx} size={16} fill="#F59E0B" color="#F59E0B" />
                    ))}
                  </div>
                  <Quote size={24} color="#CBD5E1" />
                </div>

                <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>
                  {r.title}
                </h4>

                <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  "{r.comment}"
                </p>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                paddingTop: '1rem',
                borderTop: '1px solid #F1F5F9'
              }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: '#0F172A',
                  color: '#D4AF37',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center'
                }}>
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span>{r.name}</span>
                    <CheckCircle size={14} color="#059669" />
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748B' }}>{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
