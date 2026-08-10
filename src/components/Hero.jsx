import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import slider1 from '../assets/hero_slider1.png';
import slider2 from '../assets/hero_slider2.png';
import slider3 from '../assets/hero_slider3.png';

export default function Hero({ onExploreClick }) {
  const SLIDES = [
    {
      id: 1,
      image: slider1,
      tag: 'NEW COLLECTION',
      title: 'PUT OUR NEWEST GEAR TO WORK.',
      btnText: 'SHOP NOW'
    },
    {
      id: 2,
      image: slider2,
      tag: 'PRO SHOWROOM',
      title: 'THE CHAMPIONS VAULT.',
      btnText: 'EXPLORE'
    },
    {
      id: 3,
      image: slider3,
      tag: 'MATCH DAY',
      title: 'BUILT FOR DOMINANCE.',
      btnText: 'VIEW BATS'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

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
        height: '480px',
        overflow: 'hidden',
        background: '#0B132B'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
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

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, rgba(15, 23, 42, 0.75) 0%, rgba(15, 23, 42, 0.25) 60%, rgba(15, 23, 42, 0.5) 100%)'
              }}
            />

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
              <div style={{ maxWidth: '640px' }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'rgba(220, 38, 38, 0.25)',
                  border: '1px solid #DC2626',
                  color: '#FFFFFF',
                  padding: '0.2rem 0.65rem',
                  borderRadius: '9999px',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  marginBottom: '0.85rem',
                  textTransform: 'uppercase'
                }}>
                  <span>{slide.tag}</span>
                </div>

                <h1
                  className="heading-display"
                  style={{
                    fontSize: '3.4rem',
                    fontWeight: 700,
                    lineHeight: 0.95,
                    color: '#FFFFFF',
                    letterSpacing: '0.04em',
                    marginBottom: '1.75rem',
                    textShadow: '0 4px 20px rgba(0,0,0,0.5)'
                  }}
                >
                  {slide.title}
                </h1>

                {/* Sleek Minimalist Border Button */}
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
                    transition: 'all 0.25s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#DC2626';
                    e.currentTarget.style.borderColor = '#DC2626';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = '#FFFFFF';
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
          background: 'rgba(15, 23, 42, 0.4)',
          color: '#FFF',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justify: 'center',
          cursor: 'pointer',
          zIndex: 20
        }}
      >
        <ChevronLeft size={22} />
      </button>

      <button
        onClick={handleNext}
        aria-label="Next Slide"
        style={{
          position: 'absolute',
          right: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'rgba(15, 23, 42, 0.4)',
          color: '#FFF',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justify: 'center',
          cursor: 'pointer',
          zIndex: 20
        }}
      >
        <ChevronRight size={22} />
      </button>

      {/* Dot Indicators */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '0.5rem',
          zIndex: 20
        }}
      >
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            style={{
              width: idx === currentIndex ? '28px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: idx === currentIndex ? '#DC2626' : 'rgba(255, 255, 255, 0.4)',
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
