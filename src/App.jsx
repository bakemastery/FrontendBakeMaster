import React, { useState, useEffect } from 'react';
import { Edit3 } from 'lucide-react';

// Import Data
import { initialConfig } from './data/initialConfig';
import { Helmet, HelmetProvider } from 'react-helmet-async';

// Import Shared & Layout
import { ConfigDrawer } from './components/shared/ConfigDrawer';
import { InquiryModal } from './components/shared/InquiryModal';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';

// Import Views
import { B2BView } from './components/b2b/B2BView';
import { D2CView } from './components/d2c/D2CView';
import { CartDrawer } from './components/d2c/CartDrawer';



const App = () => {
  // Global States
  const [config, setConfig] = useState(initialConfig);
  const [appMode, setAppMode] = useState('b2b'); 
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  
  // Drawer & Modal States
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [tempJson, setTempJson] = useState(JSON.stringify(initialConfig, null, 2));
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  // Derived State
  const activeCategoryData = activeCategoryId 
    ? config.content.categories.find(c => c.id === activeCategoryId) 
    : null;
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  // Effects
  useEffect(() => {
    if (appMode !== 'b2b') return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % config.content.heroCarousel.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [config.content.heroCarousel.length, appMode]);

  useEffect(() => {
    const root = document.documentElement;
    const { colors } = config.theme;
    Object.keys(colors).forEach(key => root.style.setProperty(`--color-${key}`, colors[key]));
  }, [config]);

  // Handlers
  const handleUpdateConfig = () => {
    try {
      setConfig(JSON.parse(tempJson));
      setIsEditorOpen(false);
    } catch (e) { console.error("Invalid JSON"); }
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) return { ...item, qty: Math.max(0, item.qty + delta) };
      return item;
    }).filter(item => item.qty > 0));
  };

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-textMain)', fontFamily: config.theme.fontFamily }}>
      
      {/* Global Modals & Drawers */}
      <ConfigDrawer isEditorOpen={isEditorOpen} setIsEditorOpen={setIsEditorOpen} tempJson={tempJson} setTempJson={setTempJson} handleUpdateConfig={handleUpdateConfig} />
      <CartDrawer isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} cart={cart} updateCartQty={updateCartQty} cartTotal={cartTotal} />
      <InquiryModal showInquiryModal={showInquiryModal} setShowInquiryModal={setShowInquiryModal} config={config} />

      {/* Main Navigation */}
      <Navigation config={config} appMode={appMode} setAppMode={setAppMode} setActiveCategoryId={setActiveCategoryId} setIsCartOpen={setIsCartOpen} cartItemCount={cartItemCount} setIsEditorOpen={setIsEditorOpen} />

      {/* Render Active View */}
      {appMode === 'b2b' ? (
        <B2BView config={config} activeCategoryData={activeCategoryData} setActiveCategoryId={setActiveCategoryId} setShowInquiryModal={setShowInquiryModal} setAppMode={setAppMode} carouselIndex={carouselIndex} />
      ) : (
        <D2CView config={config} addToCart={addToCart} />
      )}

      {/* Footer */}
      <Footer config={config} />


    </div>
  );
};
export default App
