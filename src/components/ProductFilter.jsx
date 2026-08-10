import React from 'react';
import { CATEGORIES } from '../data/products';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export default function ProductFilter({
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy,
  maxPrice,
  setMaxPrice,
  totalResults
}) {
  return (
    <div style={{
      background: '#FFFFFF',
      borderRadius: '16px',
      padding: '1.25rem',
      marginBottom: '2rem',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.03)',
      border: '1px solid #E2E8F0'
    }}>
      {/* Category Tabs Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justify: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        {/* Scrollable Category Pills on Mobile */}
        <div className="scrollable-categories">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  background: isActive ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)' : '#F8FAFC',
                  color: isActive ? '#FFFFFF' : '#475569',
                  border: isActive ? '1px solid #DC2626' : '1px solid #E2E8F0',
                  padding: '0.45rem 0.95rem',
                  borderRadius: '9999px',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.82rem',
                  flexShrink: 0,
                  boxShadow: isActive ? '0 4px 12px rgba(15, 23, 42, 0.15)' : 'none'
                }}>
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Product Count & Sort controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ fontSize: '0.82rem', color: '#64748B', fontWeight: 600 }}>
            Showing <strong style={{ color: '#0F172A' }}>{totalResults}</strong> items
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', background: '#F8FAFC', padding: '0.35rem 0.65rem', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            <ArrowUpDown size={14} color="#64748B" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                fontSize: '0.8rem',
                color: '#0F172A',
                fontWeight: 600,
                cursor: 'pointer'
              }}>
              <option value="featured">Featured & Bestsellers</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Price Slider Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        paddingTop: '0.75rem',
        borderTop: '1px solid #F1F5F9',
        fontSize: '0.8rem',
        color: '#64748B',
        flexWrap: 'wrap'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600, color: '#0F172A' }}>
          <SlidersHorizontal size={14} color="#DC2626" />
          <span>Max Price: ₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>

        <input
          type="range"
          min="4000"
          max="50000"
          step="1000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          style={{
            flex: 1,
            minWidth: '160px',
            accentColor: '#DC2626',
            cursor: 'pointer'
          }}
        />

        {maxPrice < 50000 && (
          <button
            onClick={() => setMaxPrice(50000)}
            style={{ background: 'none', border: 'none', color: '#DC2626', fontSize: '0.75rem', fontWeight: 700 }}>
            Reset Price
          </button>
        )}
      </div>
    </div>
  );
}
