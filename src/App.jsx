import React, { useState, useMemo } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShowroomBatWall from './components/ShowroomBatWall';
import TrustBadges from './components/TrustBadges';
import ProductFilter from './components/ProductFilter';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import BatFinderWizard from './components/BatFinderWizard';
import BatCustomizerModal from './components/BatCustomizerModal';
import InstagramFeed from './components/InstagramFeed';
import FaqSection from './components/FaqSection';
import ReviewsSection from './components/ReviewsSection';
import BatCareGuideModal from './components/BatCareGuideModal';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Toast from './components/Toast';

import { PRODUCTS } from './data/products';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(50000);

  // Modals & Drawers
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCareGuideOpen, setIsCareGuideOpen] = useState(false);
  const [checkoutSummary, setCheckoutSummary] = useState({ subtotal: 0, discountAmount: 0, shippingCost: 0, grandTotal: 0 });
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Cart Actions
  const handleAddToCart = (product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity }];
    });
    showToast(`Added "${product.name}" to cart!`);
  };

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
    } else {
      setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQty } : item));
    }
  };

  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // Wishlist Actions
  const handleToggleWishlist = (id) => {
    setWishlist(prev => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Removed item from wishlist');
        return prev.filter(item => item !== id);
      } else {
        showToast('Added item to saved wishlist ❤');
        return [...prev, id];
      }
    });
  };

  const handleCheckoutInit = (summary) => {
    setCheckoutSummary(summary);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Filtering & Sorting Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price <= maxPrice;
      const matchesSearch = !searchQuery || (
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return matchesCategory && matchesPrice && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
    });
  }, [selectedCategory, maxPrice, searchQuery, sortBy]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AnnouncementBar />

      <Navbar
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setSelectedCategory('all')}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenWizard={() => setIsWizardOpen(true)}
        onOpenCareGuide={() => setIsCareGuideOpen(true)}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
      />

      <Hero
        onExploreClick={scrollToCatalog}
        onKnockingClick={() => setIsCareGuideOpen(true)}
      />

      <TrustBadges />

      <ShowroomBatWall onExploreClick={scrollToCatalog} />

      {/* Main Product Catalog Section */}
      <main id="catalog-section" style={{ flex: 1, padding: '3.5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#D4AF37', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              MASTER-CRAFTED CRICKET EQUIPMENT
            </span>
            <h2 className="heading-display" style={{ fontSize: '2.8rem', fontWeight: 700, color: '#0F172A', marginTop: '0.25rem' }}>
              PRO CHAMPIONSHIP STORE CATALOG
            </h2>
          </div>

          <ProductFilter
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            sortBy={sortBy}
            setSortBy={setSortBy}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            totalResults={filteredProducts.length}
          />

          {filteredProducts.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '4rem 1rem',
              background: '#FFFFFF',
              borderRadius: '20px',
              border: '1px solid #E2E8F0'
            }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>
                No products match your filter criteria
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '1.25rem' }}>
                Try resetting price slider or clearing your search term.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setMaxPrice(50000);
                }}
                style={{
                  background: '#0F172A',
                  color: '#FFF',
                  padding: '0.6rem 1.25rem',
                  borderRadius: '8px',
                  fontWeight: 700,
                  fontSize: '0.85rem'
                }}>
                Reset All Filters
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '1.75rem'
            }}>
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onToggleWishlist={handleToggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                  isInCart={cartItems.some(i => i.id === product.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <ReviewsSection />

      <InstagramFeed />

      <FaqSection />

      <Footer onOpenCareGuide={() => setIsCareGuideOpen(true)} />

      {/* Floating Elements */}
      <WhatsAppButton />

      {/* Modals & Drawers */}
      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
      />

      <BatCustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckoutInit}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        summary={checkoutSummary}
        cartItems={cartItems}
        onClearCart={() => setCartItems([])}
      />

      <BatFinderWizard
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        onApplyRecommendation={(category) => {
          setSelectedCategory(category);
          showToast('Applied bat recommendations to catalog view!');
        }}
      />

      <BatCareGuideModal
        isOpen={isCareGuideOpen}
        onClose={() => setIsCareGuideOpen(false)}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
