import React from 'react';
import { ShieldCheck, Truck, PhoneCall, Sparkles } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div style={{
      background: 'linear-gradient(90deg, #0F172A 0%, #1E293B 100%)',
      color: '#F8FAFC',
      fontSize: '0.8rem',
      padding: '0.5rem 0',
      borderBottom: '1px solid rgba(255,255,255,0.1)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
          <Sparkles size={14} color="#D4AF37" />
          <span>OFFICIAL 2026 PLAYER EDITION COLLECTION IS LIVE</span>
          <span style={{
            background: '#D4AF37',
            color: '#0F172A',
            padding: '0.1rem 0.4rem',
            borderRadius: '4px',
            fontSize: '0.7rem',
            fontWeight: 700
          }}>GRADE 1+ CERTIFIED</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontSize: '0.75rem', color: '#94A3B8' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Truck size={13} color="#D4AF37" />
            <span>Free Express Shipping Across India & Worldwide Over ₹4,999</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <ShieldCheck size={13} color="#10B981" />
            <span>100% Genuine Willow Guarantee</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <PhoneCall size={13} color="#94A3B8" />
            <span>Club Order Hotline: +1 (800) 555-APEX</span>
          </div>
        </div>
      </div>
    </div>
  );
}
