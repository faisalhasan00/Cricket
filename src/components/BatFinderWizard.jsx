import React, { useState } from 'react';
import { Compass, CheckCircle2, ArrowRight, RefreshCw, X } from 'lucide-react';

export default function BatFinderWizard({ isOpen, onClose, onApplyRecommendation }) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    style: '',
    weight: '',
    pitch: ''
  });

  if (!isOpen) return null;

  const handleSelect = (key, val) => {
    setAnswers(prev => ({ ...prev, [key]: val }));
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleFinish = () => {
    // Generate filtered recommendation
    let category = 'english-willow';
    if (answers.style === 'Power Hitter') {
      category = 'english-willow';
    }
    onApplyRecommendation(category);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(6px)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justify: 'center',
      padding: '1.5rem'
    }}>
      <div className="animate-fade-in" style={{
        background: '#FFFFFF',
        borderRadius: '20px',
        maxWidth: '560px',
        width: '100%',
        padding: '2rem',
        boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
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
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justify: 'center'
          }}>
          <X size={18} color="#64748B" />
        </button>

        {/* Wizard Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: '#FFFBEB',
            border: '1px solid #FDE68A',
            display: 'flex',
            alignItems: 'center',
            justify: 'center'
          }}>
            <Compass size={22} color="#D4AF37" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>
              Custom Bat Selection Wizard
            </h3>
            <p style={{ fontSize: '0.8rem', color: '#64748B' }}>
              Step {step} of 3 • Personalized Willow Recommendation
            </p>
          </div>
        </div>

        {/* Step Progress Bar */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '1.75rem'
        }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{
              flex: 1,
              height: '4px',
              borderRadius: '2px',
              background: i <= step ? '#D4AF37' : '#E2E8F0',
              transition: 'background 0.3s ease'
            }} />
          ))}
        </div>

        {/* Question 1: Playing Style */}
        {step === 1 && (
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A', marginBottom: '1rem' }}>
              1. What is your primary batting style?
            </h4>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {[
                { title: 'Power Hitter / Hard Hitter', desc: 'Desire maximum spine height (65mm+), massive lower sweet spot for clearing boundaries.' },
                { title: 'Stroke Player / Classic Timing', desc: 'Balanced pickup, mid sweet spot for cover drives, cuts, and 360-degree shot placement.' },
                { title: 'All-Rounder / Top Order', desc: 'Featherlight pickup balance, 39mm clean edges, versatile performance.' }
              ].map((opt, idx) => (
                <div
                  key={idx}
                  onClick={() => handleSelect('style', opt.title)}
                  style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    border: `2px solid ${answers.style === opt.title ? '#D4AF37' : '#E2E8F0'}`,
                    background: answers.style === opt.title ? '#FFFBEB' : '#F8FAFC',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0F172A', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{opt.title}</span>
                    {answers.style === opt.title && <CheckCircle2 size={18} color="#D4AF37" />}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '0.25rem' }}>{opt.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Question 2: Weight Preference */}
        {step === 2 && (
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A', marginBottom: '1rem' }}>
              2. What weight profile do you prefer?
            </h4>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {[
                { title: 'Lightweight (2.7 lbs - 2.8 lbs / 1120g - 1160g)', desc: 'Ideal for fast wrist work, quick reaction times against 135+ kph pace.' },
                { title: 'Medium Weight (2.9 lbs - 2.10 lbs / 1170g - 1200g)', desc: 'Standard international weight for optimum power-to-weight punch.' },
                { title: 'Heavy Weight (2.11 lbs+ / 1220g+)', desc: 'Maximum wood density behind every shot for brute force boundary clearing.' }
              ].map((opt, idx) => (
                <div
                  key={idx}
                  onClick={() => handleSelect('weight', opt.title)}
                  style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    border: `2px solid ${answers.weight === opt.title ? '#D4AF37' : '#E2E8F0'}`,
                    background: answers.weight === opt.title ? '#FFFBEB' : '#F8FAFC',
                    cursor: 'pointer'
                  }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0F172A', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{opt.title}</span>
                    {answers.weight === opt.title && <CheckCircle2 size={18} color="#D4AF37" />}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '0.25rem' }}>{opt.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Question 3: Pitch Type */}
        {step === 3 && (
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A', marginBottom: '1rem' }}>
              3. What pitch conditions do you play on most?
            </h4>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {[
                { title: 'Subcontinent / Turf & Flat Pitches', desc: 'Recommends Mid-to-Low sweet spot for true bounce & low ball pickup.' },
                { title: 'Fast & Bouncy Pitches (UK / Aus / SA)', desc: 'Recommends Mid-to-High sweet spot for horizontal bat shot control.' },
                { title: 'Mixed Club & Net Practice Pitches', desc: 'Recommends Mid sweet spot with full profile for all-around play.' }
              ].map((opt, idx) => (
                <div
                  key={idx}
                  onClick={() => handleSelect('pitch', opt.title)}
                  style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    border: `2px solid ${answers.pitch === opt.title ? '#D4AF37' : '#E2E8F0'}`,
                    background: answers.pitch === opt.title ? '#FFFBEB' : '#F8FAFC',
                    cursor: 'pointer'
                  }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0F172A', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{opt.title}</span>
                    {answers.pitch === opt.title && <CheckCircle2 size={18} color="#D4AF37" />}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '0.25rem' }}>{opt.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Buttons */}
        <div style={{
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          marginTop: '2rem',
          paddingTop: '1rem',
          borderTop: '1px solid #E2E8F0'
        }}>
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              style={{
                background: 'transparent',
                color: '#64748B',
                fontWeight: 600,
                fontSize: '0.85rem'
              }}>
              ← Back
            </button>
          ) : <div />}

          {step < 3 ? (
            <button
              onClick={handleNext}
              disabled={step === 1 ? !answers.style : step === 2 ? !answers.weight : false}
              style={{
                background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                color: '#FFFFFF',
                padding: '0.7rem 1.4rem',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                opacity: (step === 1 && !answers.style) || (step === 2 && !answers.weight) ? 0.5 : 1
              }}>
              <span>Next Question</span>
              <ArrowRight size={16} color="#D4AF37" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              disabled={!answers.pitch}
              style={{
                background: '#D4AF37',
                color: '#0F172A',
                padding: '0.7rem 1.4rem',
                borderRadius: '10px',
                fontWeight: 800,
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: '0 4px 12px rgba(212, 175, 55, 0.3)',
                opacity: !answers.pitch ? 0.5 : 1
              }}>
              <span>View Recommended Bats</span>
              <CheckCircle2 size={16} color="#0F172A" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
