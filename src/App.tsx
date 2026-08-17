import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { GallerySection } from './components/GallerySection';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationContactSection } from './components/LocationContactSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AdminConfigModal } from './components/AdminConfigModal';

export function App() {
  const [isAdminConfigOpen, setIsAdminConfigOpen] = useState(false);

  return (
    <CartProvider>
      <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col selection:bg-red-600 selection:text-white">
        
        {/* Navigation Bar */}
        <Header onOpenAdminConfig={() => setIsAdminConfigOpen(true)} />

        {/* Main Content Sections */}
        <main className="flex-grow">
          {/* Hero Section */}
          <Hero />

          {/* Destaques da Casa */}
          <Highlights />

          {/* Seção "Nossos Lanches" com Fotos Reais e Descrições */}
          <GallerySection />

          {/* Cardápio Completo com Filtros de Categorias e Busca */}
          <MenuSection />

          {/* Sobre Nós / Diferenciais da Carne & Pão */}
          <AboutSection />

          {/* Avaliações dos Clientes */}
          <TestimonialsSection />

          {/* Localização & Contato */}
          <LocationContactSection />
        </main>

        {/* Footer */}
        <Footer onOpenAdminConfig={() => setIsAdminConfigOpen(true)} />

        {/* Product Customization / Addon Modal */}
        <ProductModal />

        {/* Slide-out Cart & Checkout Drawer */}
        <CartDrawer />

        {/* Floating WhatsApp Action Button */}
        <FloatingWhatsApp />

        {/* Restaurant Owner Configuration Modal */}
        <AdminConfigModal
          isOpen={isAdminConfigOpen}
          onClose={() => setIsAdminConfigOpen(false)}
        />
      </div>
    </CartProvider>
  );
}

export default App;
