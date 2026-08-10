import React from 'react';
import { Award, ShieldCheck, Truck, PhoneCall, Mail, Heart, MessageCircle } from 'lucide-react';

export default function Footer({ onOpenCareGuide }) {
  return (
    <footer style={{
      background: '#0F172A',
      color: '#F8FAFC',
      paddingTop: '4rem',
      paddingBottom: '2rem',
      borderTop: '1px solid #DC2626'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                background: '#DC2626',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justify: 'center'
              }}>
                <Award size={20} color="#FFFFFF" />
              </div>
              <span className="heading-display" style={{ fontSize: '1.6rem', fontWeight: 700, color: '#FFF' }}>
                PRO <span style={{ color: '#DC2626' }}>CRICKET</span>
              </span>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#94A3B8', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              Master-crafted English & Kashmir Willow cricket equipment designed for international level performance, match durability, and explosive strokeplay.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#FFF', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              PRO STORE LINKS
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.82rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', color: '#94A3B8' }}>
              <li>Grade 1+ English Willow Bats</li>
              <li>Pittards Leather Gloves</li>
              <li>Titanium Safety Helmets</li>
              <li>Test Match Leather Balls</li>
              <li onClick={onOpenCareGuide} style={{ cursor: 'pointer', color: '#EF4444', fontWeight: 700 }}>
                Linseed Oiling & Care Guide ➔
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#FFF', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              CUSTOMER SUPPORT
            </h4>
            <div style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>📍 Workshop: Meerut & Jalandhar Cricket Hubs, India</div>
              <div>✈ Express Air Shipping Worldwide (DHL / FedEx)</div>
              <div>⚡ 15,000 Precision Machine Knocking-In Service</div>
              <div>🛡 1-Year Cane Handle Warranty Included</div>
            </div>
          </div>

          {/* VIP Newsletter */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#FFF', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              GET EXCLUSIVE DROPS
            </h4>
            <p style={{ fontSize: '0.8rem', color: '#94A3B8', marginBottom: '0.85rem' }}>
              Subscribe for early access to limited player-spec timber drops & seasonal discounts.
            </p>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <input
                type="email"
                placeholder="Enter email..."
                style={{
                  flex: 1,
                  padding: '0.5rem 0.85rem',
                  borderRadius: '6px',
                  border: '1px solid #334155',
                  background: '#1E293B',
                  color: '#FFF',
                  fontSize: '0.8rem'
                }}
              />
              <button style={{
                background: '#DC2626',
                color: '#FFF',
                padding: '0.5rem 0.85rem',
                borderRadius: '6px',
                fontWeight: 700,
                fontSize: '0.8rem'
              }}>
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div style={{
          borderTop: '1px solid #1E293B',
          paddingTop: '1.5rem',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.75rem',
          color: '#64748B'
        }}>
          <div>
            © 2026 PRO CRICKET CRAFTSMEN. Inspired by SS Ton, SG, MRF, Gray-Nicolls, Kookaburra & DSC.
          </div>
          <div style={{ display: 'flex', gap: '1rem', fontWeight: 600 }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Worldwide Shipping</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
