import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Bienvenidos } from './components/Bienvenidos';
import { ProductosDestacados } from './components/ProductosDestacados';
import { Ventajas } from './components/Ventajas';
import { Testimonios } from './components/Testimonios';
import { GaleriaView } from './components/GaleriaView';
import { MenuCatalogView } from './components/MenuCatalogView';
import { ContactoView } from './components/ContactoView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

import { Product, CartItem } from './types';
import { productsData } from './data/products';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('inicio');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('marchs_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Initialize AOS if loaded
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).AOS) {
      (window as any).AOS.init({
        duration: 800,
        once: true,
        easing: 'ease-out-cubic',
      });
    }
  }, [activeTab]);

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem('marchs_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Error saving cart', e);
    }
  }, [cartItems]);

  // Cart operations
  const handleAddToCartSimple = (product: Product) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
    setIsCartOpen(true);
  };

  const handleAddToCartCustom = (
    product: Product,
    quantity: number,
    cardText: string,
    recipientName: string,
    addChocolates: boolean,
    addBalloon: boolean
  ) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity,
          personalizedCardText: cardText || updated[existingIdx].personalizedCardText,
          recipientName: recipientName || updated[existingIdx].recipientName,
          addChocolates: addChocolates || updated[existingIdx].addChocolates,
          addBalloon: addBalloon || updated[existingIdx].addBalloon,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            quantity,
            personalizedCardText: cardText,
            recipientName,
            addChocolates,
            addBalloon,
          },
        ];
      }
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Helper when clicking on Gallery items to order
  const handleSelectItemFromGallery = (itemTitle: string) => {
    const foundProduct = productsData.find((p) =>
      p.name.toLowerCase().includes(itemTitle.toLowerCase())
    ) || productsData[0];

    setSelectedProductForModal(foundProduct);
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-gris-claro selection-rosa">
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartItems={cartItems}
        setIsCartOpen={setIsCartOpen}
      />

      {/* Main Content Router */}
      <main className="flex-fill">
        {activeTab === 'inicio' && (
          <>
            <Hero onExploreCatalog={() => setActiveTab('menu')} />
            <Bienvenidos />
            <ProductosDestacados onSelectCategory={(cat) => setActiveTab(cat)} />
            <Ventajas />
            <Testimonios />
          </>
        )}

        {activeTab === 'galeria' && (
          <GaleriaView onSelectItemForOrder={handleSelectItemFromGallery} />
        )}

        {(activeTab === 'menu' ||
          activeTab === 'peluchitos' ||
          activeTab === 'flores' ||
          activeTab === 'detalles') && (
          <MenuCatalogView
            initialCategory={activeTab === 'menu' ? 'todos' : activeTab}
            onOpenProductModal={(p) => setSelectedProductForModal(p)}
            onAddToCart={handleAddToCartSimple}
          />
        )}

        {activeTab === 'contacto' && <ContactoView />}
      </main>

      {/* Footer */}
      <Footer onNavigate={(tab) => {
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProductForModal}
        onClose={() => setSelectedProductForModal(null)}
        onAddToCartCustom={handleAddToCartCustom}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
