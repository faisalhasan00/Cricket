import React, { useState } from 'react';
import { Award, Mail, ArrowRight, ShieldCheck, Globe, Share2, MessageCircle, Send } from 'lucide-react';

export default function Footer({ onOpenCareGuide }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer style={{
      background: '#0F172A',
      color: '#F8FAFC',
      padding: '4rem 0 2rem 0',
      borderTop: '1px solid #D4AF37'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          {/* Col 1: Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                background: '#D4AF37',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justify: 'center'
              }}>
                <Award size={20} color="#0F172A" />
              </div>
              <span className="heading-display" style={{ fontSize: '1.6rem', fontWeight: 700, color: '#FFF' }}>
                APEX <span style={{ color: '#D4AF37' }}>CRICKET</span>
              </span>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#94A3B8', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              Master-crafted cricket bats, Pittards leather protective gear, and professional match equipment forged for international standards.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', color: '#94A3B8' }}>
              <Globe size={18} style={{ cursor: 'pointer' }} />
              <Share2 size={18} style={{ cursor: 'pointer' }} />
              <MessageCircle size={18} style={{ cursor: 'pointer' }} />
              <Send size={18} style={{ cursor: 'pointer' }} />
            </div>
          </div>

          {/* Col 2: Quick Shop Links */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFF', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Equipment Collections
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.82rem', color: '#94A3B8' }}>
              <li style={{ cursor: 'pointer', hover: { color: '#FFF' } }}>Grade 1+ English Willow Bats</li>
              <li style={{ cursor: 'pointer' }}>Seasoned Kashmir Willow Bats</li>
              <li style={{ cursor: 'pointer' }}>Pittards Leather Batting Gloves</li>
              <li style={{ cursor: 'pointer' }}>Titanium Grille Helmets</li>
              <li style={{ cursor: 'pointer' }}>4-Piece Alum Match Balls</li>
              <li style={{ cursor: 'pointer' }}>Wheelie Pro Kitbags</li>
            </ul>
          </div>

          {/* Col 3: Customer Care & Services */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFF', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Services & Guides
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.82rem', color: '#94A3B8' }}>
              <li onClick={onOpenCareGuide} style={{ cursor: 'pointer', color: '#D4AF37', fontWeight: 700 }}>
                📖 Bat Oiling & Knocking Guide
              </li>
              <li style={{ cursor: 'pointer' }}>Machine Knocking Service</li>
              <li style={{ cursor: 'pointer' }}>Custom Laser Engraving</li>
              <li style={{ cursor: 'pointer' }}>Serial Hologram Verification</li>
              <li style={{ cursor: 'pointer' }}>1-Year Handle Warranty</li>
              <li style={{ cursor: 'pointer' }}>Worldwide Express Delivery</li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFF', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Club & Player VIP List
            </h4>
            <p style={{ fontSize: '0.82rem', color: '#94A3B8', marginBottom: '1rem', lineHeight: 1.5 }}>
              Subscribe to get exclusive early drops of unbleached Grade 1+ clefts & 15% off your first bat order.
            </p>

            {subscribed ? (
              <div style={{ background: '#059669', color: '#FFF', padding: '0.6rem 0.8rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700 }}>
                ✓ Subscribed! Check your inbox for code VIP15.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="email"
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '0.55rem 0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #334155',
                    background: '#1E293B',
                    color: '#FFF',
                    fontSize: '0.8rem'
                  }}
                />
                <button
                  type="submit"
                  style={{
                    background: '#D4AF37',
                    color: '#0F172A',
                    padding: '0.55rem 0.85rem',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '0.8rem'
                  }}>
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          paddingTop: '1.75rem',
          borderTop: '1px solid #1E293B',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.78rem',
          color: '#64748B'
        }}>
          <div>
            © 2026 APEX CRICKET CRAFTSMEN. Inspired by SS Ton, SG, MRF, Gray-Nicolls, Kookaburra & DSC.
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
