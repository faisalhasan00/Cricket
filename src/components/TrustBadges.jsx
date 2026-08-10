import React from 'react';
import { Hammer, Award, Truck, ShieldCheck } from 'lucide-react';

export default function TrustBadges() {
  const BADGES = [
    { icon: Hammer, title: 'Free Machine Knocking' },
    { icon: Award, title: 'Grade 1+ Authenticity' },
    { icon: Truck, title: 'Express Doorstep Delivery' },
    { icon: ShieldCheck, title: '1-Year Handle Warranty' }
  ];

  return (
    <div style={{
      background: '#FFFFFF',
      padding: '1.5rem 0',
      borderBottom: '1px solid #E2E8F0'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          alignItems: 'center'
        }}>
          {BADGES.map((b, i) => {
            const Icon = b.icon;
            return (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                gap: '0.6rem',
                padding: '0.4rem 0.75rem',
                background: '#F8FAFC',
                borderRadius: '10px',
                border: '1px solid #F1F5F9'
              }}>
                <Icon size={18} color="#D4AF37" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>
                  {b.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
