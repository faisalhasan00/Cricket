import React from 'react';
import { Hammer, Award, Truck, ShieldCheck } from 'lucide-react';

export default function TrustBadges() {
  const BADGES = [
    {
      icon: Hammer,
      title: 'Free Machine Knocking-In',
      desc: '15,000 Precision machine knocks & raw linseed oil treatment with toe protection included.'
    },
    {
      icon: Award,
      title: 'Grade 1+ Authenticity Guarantee',
      desc: 'Every bat carries a laser-hologram serial code verifying timber origin from Nottingham & Meerut mills.'
    },
    {
      icon: Truck,
      title: 'Express Doorstep Delivery',
      desc: 'Insured shockproof transit packaging with real-time tracking across USA, UK, India, Aus & UAE.'
    },
    {
      icon: ShieldCheck,
      title: '1-Year Handle Warranty',
      desc: 'Comprehensive warranty covering cane handle split or binding loosening under match conditions.'
    }
  ];

  return (
    <div style={{
      background: '#FFFFFF',
      padding: '2.5rem 0',
      borderBottom: '1px solid #E2E8F0'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.75rem'
        }}>
          {BADGES.map((b, i) => {
            const Icon = b.icon;
            return (
              <div key={i} style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
                padding: '0.75rem'
              }}>
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  background: '#FFFBEB',
                  border: '1px solid #FDE68A',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center',
                  flexShrink: 0
                }}>
                  <Icon size={22} color="#D4AF37" />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.2rem' }}>
                    {b.title}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: '#64748B', lineHeight: 1.4 }}>
                    {b.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
