import React from 'react';
import { X, Droplet, Hammer, Shield, Sun, AlertTriangle } from 'lucide-react';

export default function BatCareGuideModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(6px)',
      zIndex: 110,
      display: 'flex',
      alignItems: 'center',
      justify: 'center',
      padding: '1.5rem'
    }}>
      <div className="animate-fade-in" style={{
        background: '#FFFFFF',
        borderRadius: '24px',
        maxWidth: '650px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '2rem',
        boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
        position: 'relative'
      }}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: '#F1F5F9',
            border: 'none',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justify: 'center'
          }}>
          <X size={18} color="#64748B" />
        </button>

        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.25rem' }}>
          Master Craftsman Bat Care & Knocking Guide
        </h3>
        <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '1.5rem' }}>
          How to maximize the ping, lifespan, and performance of your Grade 1 English Willow bat.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Tip 1: Raw Linseed Oiling */}
          <div style={{ display: 'flex', gap: '1rem', background: '#F8FAFC', padding: '1rem', borderRadius: '12px' }}>
            <Droplet size={24} color="#D4AF37" style={{ flexShrink: 0 }} />
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.2rem' }}>
                1. Light Raw Linseed Oiling
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.5 }}>
                Apply 1 teaspoon of raw linseed oil evenly to the face, edges, and toe using a soft cloth. Leave horizontally for 24 hours. Never oil the splice or handle binding.
              </p>
            </div>
          </div>

          {/* Tip 2: Knocking In */}
          <div style={{ display: 'flex', gap: '1rem', background: '#F8FAFC', padding: '1rem', borderRadius: '12px' }}>
            <Hammer size={24} color="#059669" style={{ flexShrink: 0 }} />
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.2rem' }}>
                2. Hardwood Mallet Knocking-In
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.5 }}>
                Spend 4-6 hours progressively striking the face and rounded edges with a wooden cricket mallet. Test in throwdowns with old leather balls before facing fast match bowling.
              </p>
            </div>
          </div>

          {/* Tip 3: Anti-Scuff Sheet */}
          <div style={{ display: 'flex', gap: '1rem', background: '#F8FAFC', padding: '1rem', borderRadius: '12px' }}>
            <Shield size={24} color="#1E40AF" style={{ flexShrink: 0 }} />
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.2rem' }}>
                3. Clear Face Protection & Toe Guard
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.5 }}>
                Applying a clear anti-scuff sheet prevents surface seam marks and guards against moisture absorption on damp morning pitches.
              </p>
            </div>
          </div>

          {/* Warning */}
          <div style={{ display: 'flex', gap: '0.75rem', background: '#FEF2F2', border: '1px solid #FCA5A5', padding: '1rem', borderRadius: '12px' }}>
            <AlertTriangle size={20} color="#DC2626" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.78rem', color: '#991B1B', lineHeight: 1.5 }}>
              <strong>Caution:</strong> Do not store your English Willow bat in hot car trunks or direct sunlight, as excessive heat dries out the natural moisture of the cleft and leads to premature toe cracking.
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
          <button
            onClick={onClose}
            style={{
              background: '#0F172A',
              color: '#FFF',
              padding: '0.6rem 1.4rem',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.85rem'
            }}>
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
}
