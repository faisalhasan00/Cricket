import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqSection() {
  const FAQS = [
    {
      q: 'What is the exact difference between Grade 1+ and Grade 1 English Willow?',
      a: 'Grade 1+ English Willow clefts are hand-selected from the top 1% of unbleached UK timber. They feature 9 to 12+ perfectly straight, even grains with zero blemishes. Grade 1 clefts feature 7 to 9 straight grains and deliver international level performance at a slightly lower price point.'
    },
    {
      q: 'Is the 15,000 Machine Knocking-In service completely free?',
      a: 'Yes! Every English and Kashmir Willow bat purchased at Apex Cricket includes our complimentary 15,000 precision machine knocking-in service, raw linseed oiling, clear face protection sheet, and rubber toe guard application before dispatch.'
    },
    {
      q: 'Can I specify custom bat weight, handle shape, or custom laser name engraving?',
      a: 'Absolutely! You can use our interactive "Build Your Custom Bat" Configurator or specify your exact weight preference (2.7 lbs to 2.10 lbs), handle profile (Round vs Semi-Oval), and custom laser text on the bat spine.'
    },
    {
      q: 'How do you package and ship bats to ensure zero shipping damage?',
      a: 'All equipment is packed in shockproof padded wooden bat sleeves and heavy-duty double-walled corrugated boxes with transit insurance. We ship via express air courier (DHL / FedEx / BlueDart) with real-time tracking.'
    },
    {
      q: 'What warranty is included with Apex Cricket equipment?',
      a: 'We offer a 1-Year Comprehensive Warranty covering cane handle split or handle binding loosening under normal match conditions, plus a 100% Genuine Willow Authenticity Guarantee backed by our laser-hologram serial verification.'
    }
  ];

  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div style={{
      background: '#F8FAFC',
      padding: '4rem 0',
      borderTop: '1px solid #E2E8F0',
      borderBottom: '1px solid #E2E8F0'
    }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: '#FFFBEB',
            border: '1px solid #FDE68A',
            color: '#92400E',
            padding: '0.3rem 0.8rem',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '0.5rem'
          }}>
            <HelpCircle size={14} color="#D4AF37" />
            <span>EVERYTHING YOU NEED TO KNOW</span>
          </div>

          <h2 className="heading-display" style={{ fontSize: '2.6rem', fontWeight: 700, color: '#0F172A' }}>
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '14px',
                  border: `1px solid ${isOpen ? '#D4AF37' : '#E2E8F0'}`,
                  boxShadow: isOpen ? '0 4px 15px rgba(212, 175, 55, 0.1)' : '0 2px 6px rgba(0,0,0,0.02)',
                  overflow: 'hidden',
                  transition: 'all 0.25s ease'
                }}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  style={{
                    width: '100%',
                    padding: '1.25rem',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    color: '#0F172A',
                    display: 'flex',
                    justify: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    color={isOpen ? '#D4AF37' : '#64748B'}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease'
                    }}
                  />
                </button>

                {isOpen && (
                  <div style={{
                    padding: '0 1.25rem 1.25rem 1.25rem',
                    fontSize: '0.85rem',
                    color: '#475569',
                    lineHeight: 1.6,
                    borderTop: '1px solid #F1F5F9',
                    paddingTop: '0.85rem'
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
