import React from 'react';
import { Camera, Heart, MessageCircle, Sparkles } from 'lucide-react';
import batHero from '../assets/bat_hero.png';
import batPro from '../assets/bat_pro.png';
import glovesImg from '../assets/gloves.png';
import padsImg from '../assets/pads.png';

export default function InstagramFeed() {
  const POSTS = [
    { image: batHero, likes: '3.4k', handle: '@vk_cricket_club', caption: 'Scored 112* with the new Sovereign Player Edition! Best ping in the league 🔥 #OwnTheGame' },
    { image: glovesImg, likes: '2.1k', handle: '@aus_premier_league', caption: 'Pittards leather gloves feel like butter. Unmatched grip! 🏏' },
    { image: padsImg, likes: '4.8k', handle: '@uk_county_stars', caption: 'Lightest leg guards in the market. Zero weight penalties on quick singles!' },
    { image: batPro, likes: '5.2k', handle: '@mumbai_cricket_academy', caption: 'Grade 1 English Willow cleft with 11 straight clean grains!' }
  ];

  return (
    <div style={{
      background: '#FFFFFF',
      padding: '4rem 0',
      borderTop: '1px solid #E2E8F0'
    }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 2.5rem auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: '#EFF6FF',
            border: '1px solid #BFDBFE',
            color: '#1E40AF',
            padding: '0.3rem 0.8rem',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '0.5rem'
          }}>
            <Camera size={14} color="#1E40AF" />
            <span>COMMUNITY SHOWCASE • #OWNTHEGAME</span>
          </div>

          <h2 className="heading-display" style={{ fontSize: '2.6rem', fontWeight: 700, color: '#0F172A' }}>
            TAG US @PROCRICKETSTORE ON INSTAGRAM
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem'
        }}>
          {POSTS.map((post, idx) => (
            <div key={idx} style={{
              background: '#F8FAFC',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid #E2E8F0',
              boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
              position: 'relative'
            }}>
              <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src={post.image}
                  alt={post.handle}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: 'rgba(0,0,0,0.65)',
                  color: '#FFF',
                  padding: '0.2rem 0.5rem',
                  borderRadius: '9999px',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.2rem'
                }}>
                  <Heart size={12} fill="#DC2626" color="#DC2626" />
                  <span>{post.likes}</span>
                </div>
              </div>

              <div style={{ padding: '1rem' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.3rem' }}>
                  {post.handle}
                </div>
                <p style={{ fontSize: '0.78rem', color: '#64748B', lineHeight: 1.4 }}>
                  {post.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
