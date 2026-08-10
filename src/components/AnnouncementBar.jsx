import React from 'react';
import { ShieldCheck, Truck, PhoneCall, Sparkles } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div style={{
      background: 'linear-gradient(90deg, #0F172A 0%, #1E293B 100%)',
      color: '#F8FAFC',
      fontSize: '0.78rem',
      padding: '0.45rem 0',
      borderBottom: '1px solid rgba(255,255,255,0.1)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.4rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
          <Sparkles size={13} color="#D4AF37" />
          <span>OFFICIAL 2026 PLAYER EDITION COLLECTION</span>
          <span style={{
            background: '#D4AF37',
            color: '#0F172A',
            padding: '0.1rem 0.35rem',
            borderRadius: '4px',
            fontSize: '0.65rem',
            fontWeight: 800
          }}>GRADE 1+</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', fontSize: '0.72rem', color: '#94A3B8' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Truck size={13} color="#D4AF37" />
            <span>Free Shipping Over ₹4,999</span>
          </div>
          <div className="mobile-hide" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <ShieldCheck size={13} color="#10B981" />
            <span>100% Genuine Willow Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
}
