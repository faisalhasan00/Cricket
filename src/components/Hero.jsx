import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';
import slider1 from '../assets/hero_slider1.png';
import slider2 from '../assets/hero_slider2.png';
import slider3 from '../assets/hero_slider3.png';

export default function Hero({ onExploreClick, onKnockingClick }) {
  const SLIDES = [
    {
      id: 1,
      image: slider1,
      tag: 'NEW 2026 PLAYER EDITION',
      title: 'PUT OUR NEWEST GEAR TO WORK.',
      subtitle: 'HAND-CRAFTED GRADE 1+ ENGLISH WILLOW & PRO MATCH PROTECTION',
      btnText: 'SHOP NOW'
    },
    {
      id: 2,
      image: slider2,
      tag: 'MASTER SHOWROOM SERIES',
      title: 'THE CHAMPIONS SHOWROOM COLLECTION.',
      subtitle: 'EXPLORE OUR ILLUMINATED DISPLAY WILLOW CLEFTS',
      btnText: 'EXPLORE SHOWROOM'
    },
    {
      id: 3,
      image: slider3,
      tag: 'MATCH DAY DOMINANCE',
      title: 'BUILT FOR EXPLOSIVE DOMINANCE.',
      subtitle: 'UNMATCHED PING & BALANCE FOR TURF MATCHES',
      btnText: 'VIEW MATCH BATS'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto scroll effect
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered, SLIDES.length]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? SLIDES.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % SLIDES.length);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '520px',
        overflow: 'hidden',
        background: '#0B132B'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Slides */}
      {SLIDES.map((slide, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={slide.id}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: isActive ? 1 : 0,
              transition: 'opacity 0.8s ease-in-out, transform 0.8s ease-in-out',
              transform: isActive ? 'scale(1)' : 'scale(1.04)',
              pointerEvents: isActive ? 'auto' : 'none'
            }}
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                filter: 'brightness(0.78)'
              }}
            />

            {/* Dark Gradient Overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, rgba(15, 23, 42, 0.75) 0%, rgba(15, 23, 42, 0.3) 50%, rgba(15, 23, 42, 0.6) 100%)'
              }}
            />

            {/* Hero Overlay Content */}
            <div
              className="container"
              style={{
                position: 'relative',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justify: 'center',
                color: '#FFFFFF',
                zIndex: 10,
                padding: '0 2rem'
              }}
            >
              <div style={{ maxWidth: '680px' }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'rgba(212, 175, 55, 0.2)',
                  border: '1px solid #D4AF37',
                  color: '#FDE68A',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                  backdropFilter: 'blur(4px)'
                }}>
                  <Sparkles size={13} color="#D4AF37" />
                  <span>{slide.tag}</span>
                </div>

                <h1
                  className="heading-display"
                  style={{
                    fontSize: '3.5rem',
                    fontWeight: 700,
                    lineHeight: 0.95,
                    color: '#FFFFFF',
                    letterSpacing: '0.04em',
                    marginBottom: '0.85rem',
                    textShadow: '0 4px 20px rgba(0,0,0,0.5)'
                  }}
                >
                  {slide.title}
                </h1>

                <p
                  style={{
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    color: '#E2E8F0',
                    letterSpacing: '0.08em',
                    marginBottom: '2rem',
                    textTransform: 'uppercase',
                    opacity: 0.9
                  }}
                >
                  {slide.subtitle}
                </p>

                {/* Minimalist Border Button (Exactly matching reference screenshot) */}
                <button
                  onClick={onExploreClick}
                  style={{
                    background: 'transparent',
                    color: '#FFFFFF',
                    border: '2px solid #FFFFFF',
                    padding: '0.75rem 2rem',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    backdropFilter: 'blur(4px)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#FFFFFF';
                    e.currentTarget.style.color = '#0F172A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                >
                  {slide.btnText}
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        aria-label="Previous Slide"
        style={{
          position: 'absolute',
          left: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'rgba(15, 23, 42, 0.5)',
          color: '#FFF',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justify: 'center',
          cursor: 'pointer',
          zIndex: 20,
          backdropFilter: 'blur(4px)'
        }}
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={handleNext}
        aria-label="Next Slide"
        style={{
          position: 'absolute',
          right: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'rgba(15, 23, 42, 0.5)',
          color: '#FFF',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justify: 'center',
          cursor: 'pointer',
          zIndex: 20,
          backdropFilter: 'blur(4px)'
        }}
      >
        <ChevronRight size={24} />
      </button>

      {/* Dot Indicators */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '0.6rem',
          zIndex: 20
        }}
      >
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            style={{
              width: idx === currentIndex ? '32px' : '10px',
              height: '10px',
              borderRadius: '5px',
              background: idx === currentIndex ? '#D4AF37' : 'rgba(255, 255, 255, 0.4)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          />
        ))}
      </div>
    </div>
  );
}
