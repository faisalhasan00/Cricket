import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      className="animate-slide-right"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        background: '#0F172A',
        color: '#FFFFFF',
        padding: '0.85rem 1.4rem',
        borderRadius: '12px',
        boxShadow: '0 10px 30px rgba(15, 23, 42, 0.25)',
        border: '1px solid #DC2626',
        display: 'flex',
        alignItems: 'center',
        gap: '0.65rem',
        zIndex: 200,
        fontWeight: 600,
        fontSize: '0.88rem'
      }}
    >
      <CheckCircle2 size={18} color="#EF4444" />
      <span>{message}</span>
    </div>
  );
}
