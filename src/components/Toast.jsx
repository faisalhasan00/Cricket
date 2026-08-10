import React from 'react';
import { CheckCircle2, ShoppingBag, Heart } from 'lucide-react';

export default function Toast({ message, type, onClose }) {
  if (!message) return null;

  return (
    <div className="animate-fade-in" style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      background: '#0F172A',
      color: '#FFFFFF',
      padding: '0.85rem 1.25rem',
      borderRadius: '12px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
      border: '1px solid #D4AF37',
      zIndex: 120,
      display: 'flex',
      alignItems: 'center',
      gap: '0.65rem',
      fontSize: '0.85rem',
      fontWeight: 600
    }}>
      <CheckCircle2 size={18} color="#D4AF37" />
      <span>{message}</span>
    </div>
  );
}
