import React, { useState } from 'react';
import { UserMode, CartItem, CoffeeBean } from './types';
import { SPECIALTY_BEANS } from './data/coffeeData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BeanInventory } from './components/BeanInventory';
import { B2BCommercial } from './components/B2BCommercial';
import { GiftBuilder } from './components/GiftBuilder';
import { CoffeeQuiz } from './components/CoffeeQuiz';
import { LogisticsBar } from './components/LogisticsBar';
import { CustomerReviews } from './components/CustomerReviews';
import { BeanComparisonModal } from './components/BeanComparisonModal';
import { CartDrawer } from './components/CartDrawer';
import { WholesaleModal } from './components/WholesaleModal';
import { Footer } from './components/Footer';

export default function App() {
  // Default view is B2C Retail Coffee Shop
  const [mode, setMode] = useState<UserMode>('B2C');

  // Shopping Cart state
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'initial-sample',
      title: 'Red Dot House Blend (250g Whole Bean)',
      subtitle: 'Kallang Roastery Signature - $18.00',
      unitPrice: 18.00,
      quantity: 1,
      unitLabel: '250g Whole Bean',
      type: 'BEAN',
      mode: 'B2C',
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80'
    }
  ]);

  // Bean comparison state (up to 3 beans)
  const [comparedBeanIds, setComparedBeanIds] = useState<string[]>(['rd-red-dot-house', 'rd-ethiopia-aricha']);
  const [isComparisonModalOpen, setIsComparisonModalOpen] = useState<boolean>(false);

  // Modal visibility states
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isWholesaleModalOpen, setIsWholesaleModalOpen] = useState<boolean>(false);

  // Toggle bean in comparison list
  const handleToggleCompareBean = (id: string) => {
    setComparedBeanIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        if (prev.length >= 3) {
          // Replace first or limit to 3
          return [...prev.slice(1), id];
        }
        return [...prev, id];
      }
    });
  };

  const handleRemoveCompareBean = (id: string) => {
    setComparedBeanIds(prev => prev.filter(item => item !== id));
  };

  // Get compared bean objects
  const comparedBeans = SPECIALTY_BEANS.filter(b => comparedBeanIds.includes(b.id));

  // Cart operations
  const addToCart = (newItem: CartItem) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.id === newItem.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += newItem.quantity;
        return updated;
      }
      return [...prev, newItem];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev
        .map(item => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A1E1B] flex flex-col font-sans selection:bg-[#C85A32] selection:text-white">
      {/* TOP NAVIGATION HEADER WITH DUAL B2B/B2C MODE SWITCHER */}
      <Header
        mode={mode}
        setMode={setMode}
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        setIsWholesaleModalOpen={setIsWholesaleModalOpen}
      />

      {/* MAIN CONTENT AREA */}
      <main className="flex-1">
        {/* HERO SECTION */}
        <HeroSection
          mode={mode}
          setMode={setMode}
          setIsWholesaleModalOpen={setIsWholesaleModalOpen}
        />

        {/* BEAN INVENTORY & FLAVOR MATRIX WITH BEAN COMPARISON */}
        <BeanInventory
          mode={mode}
          addToCart={addToCart}
          setIsWholesaleModalOpen={setIsWholesaleModalOpen}
          comparedBeanIds={comparedBeanIds}
          onToggleCompareBean={handleToggleCompareBean}
          onOpenComparisonModal={() => setIsComparisonModalOpen(true)}
        />

        {/* MODE B (B2B): COMMERCIAL ESPRESSO MACHINE LEASING & PRIVATE LABELING */}
        {mode === 'B2B' && (
          <B2BCommercial
            addToCart={addToCart}
            setIsWholesaleModalOpen={setIsWholesaleModalOpen}
          />
        )}

        {/* MODE A (B2C): CUSTOM GIFT SET BUILDER & TASTE QUIZ */}
        {mode === 'B2C' && (
          <>
            <GiftBuilder
              addToCart={addToCart}
            />

            <CoffeeQuiz
              addToCart={addToCart}
            />
          </>
        )}

        {/* VERIFIED CUSTOMER REVIEWS & CAFE STORIES */}
        <CustomerReviews mode={mode} />

        {/* SINGAPORE COLD CHAIN LOGISTICS & SFA HYGIENE MATRIX */}
        <LogisticsBar />
      </main>

      {/* FOOTER */}
      <Footer
        setIsWholesaleModalOpen={setIsWholesaleModalOpen}
      />

      {/* DRAWERS & MODALS */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
        clearCart={clearCart}
        mode={mode}
      />

      <WholesaleModal
        isOpen={isWholesaleModalOpen}
        onClose={() => setIsWholesaleModalOpen(false)}
      />

      <BeanComparisonModal
        isOpen={isComparisonModalOpen}
        onClose={() => setIsComparisonModalOpen(false)}
        comparedBeans={comparedBeans}
        onRemoveBean={handleRemoveCompareBean}
        addToCart={addToCart}
        mode={mode}
      />
    </div>
  );
}
