import React, { useState, useEffect } from 'react';
import { PageRoute, Product, CartItem } from './types';
import { PRODUCTS } from './data/products';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { AccountModal } from './components/AccountModal';
import { HomePage } from './views/HomePage';
import { CollectionPage } from './views/CollectionPage';
import { ProvenancePage } from './views/ProvenancePage';
import { ArtisanPage } from './views/ArtisanPage';
import { ProductDetailPage } from './views/ProductDetailPage';
import { CheckoutPage } from './views/CheckoutPage';

export function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('heritage');
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState<boolean>(false);
  const [accountModalOpen, setAccountModalOpen] = useState<boolean>(false);

  // Cart state initialized with 1 reserve item for realistic dark luxury feel
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: PRODUCTS[0], // Byadgi Reserve Chili Powder
      selectedWeight: '250g',
      price: 850,
      quantity: 1,
    },
  ]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentRoute]);

  const handleNavigate = (route: PageRoute) => {
    setCurrentRoute(route);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleAddToCart = (
    product: Product,
    selectedWeight: string,
    price: number,
    quantity: number
  ) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product.id === product.id && item.selectedWeight === selectedWeight
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevItems, { product, selectedWeight, price, quantity }];
      }
    });
  };

  const handleQuickAcquire = (product: Product) => {
    const defaultWeight = product.weightOptions[0];
    handleAddToCart(product, defaultWeight.weight, defaultWeight.price, 1);
    setCartDrawerOpen(true);
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    setCartItems((prev) => {
      const updated = [...prev];
      if (newQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index].quantity = newQty;
      }
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#141312] text-[#e6e1df] font-sans selection:bg-[#b85c2e] selection:text-[#ffffff]">
      {/* Global Navigation Header */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        cartCount={totalCartCount}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenAccount={() => setAccountModalOpen(true)}
      />

      {/* Main View Router */}
      <main className="flex-grow w-full">
        {currentRoute === 'heritage' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            products={PRODUCTS}
          />
        )}

        {currentRoute === 'collection' && (
          <CollectionPage
            products={PRODUCTS}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
            onQuickAcquire={handleQuickAcquire}
          />
        )}

        {currentRoute === 'provenance' && (
          <ProvenancePage onNavigate={handleNavigate} />
        )}

        {currentRoute === 'artisan' && (
          <ArtisanPage
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            products={PRODUCTS}
          />
        )}

        {currentRoute === 'product-detail' && (
          <ProductDetailPage
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
          />
        )}

        {currentRoute === 'checkout' && (
          <CheckoutPage
            items={cartItems}
            onClearCart={handleClearCart}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onNavigate={handleNavigate}
      />

      {/* Account / Patron Modal */}
      <AccountModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
      />
    </div>
  );
}

export default App;
