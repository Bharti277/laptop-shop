import { useState } from 'react';
import { ScreenType, CartItem, Product, FilterState } from './types';
import { TopNavBar } from './components/TopNavBar';
import { HomeScreen } from './components/HomeScreen';
import { CatalogScreen } from './components/CatalogScreen';
import { DetailScreen } from './components/DetailScreen';
import { CheckoutScreen } from './components/CheckoutScreen';
import { PRODUCTS } from './data';
import { ShoppingBag } from 'lucide-react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('Home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);

  // Shared responsive catalog filters
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    processors: [],
    rams: [],
    searchQuery: '',
    sortBy: 'Recommended',
  });

  // Handler for custom filters preselected from Home Hero selector
  const handleApplyHomeFilters = (homeFilters: { processor?: string; ram?: string }) => {
    const rawBrands: string[] = [];
    const rawProcs: string[] = [];
    const rawRams: string[] = [];

    if (homeFilters.processor === 'intel-i9') {
      rawProcs.push('Core i9 / Ryzen 9');
    } else if (homeFilters.processor === 'intel-i7') {
      rawProcs.push('Core i7 / Ryzen 7');
    } else if (homeFilters.processor === 'intel-i5') {
      rawProcs.push('Core i5 / Ryzen 5');
    }

    if (homeFilters.ram) {
      if (homeFilters.ram === '16GB') rawRams.push('16GB');
      else if (homeFilters.ram === '32GB') rawRams.push('32GB');
      else if (homeFilters.ram === '64GB') rawRams.push('64GB');
    }

    setFilters({
      brands: rawBrands,
      processors: rawProcs,
      rams: rawRams,
      searchQuery: '',
      sortBy: 'Recommended',
    });
  };

  // Navigations route map coordinator
  const handleNavigation = (screen: ScreenType | string) => {
    if (screen === 'Gaming') {
      // Direct jump to "Titan X-Series Pro" detail specs (Screenshot 3)
      const titan = PRODUCTS.find((p) => p.id === 'titan-xseries-pro') || PRODUCTS[0];
      setSelectedProduct(titan);
      setCurrentScreen('Detail');
    } else if (screen === 'Business') {
      setFilters({
        brands: ['NovaTech'],
        processors: [],
        rams: [],
        searchQuery: '',
        sortBy: 'Recommended',
      });
      setCurrentScreen('Ultrabooks');
    } else if (screen === 'Student') {
      setFilters({
        brands: [],
        processors: [],
        rams: [],
        searchQuery: '',
        sortBy: 'Recommended',
      });
      setCurrentScreen('Ultrabooks');
    } else {
      setCurrentScreen(screen as ScreenType);
    }
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentScreen('Detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // State calculations for header cart badges
  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Cart operations
  const handleAddToCart = (product: Product, ram: string, storage: string, price: number) => {
    const uniqueId = `${product.id}-${ram}-${storage}`;
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((item) => item.id === uniqueId);
      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [
          ...prevCart,
          {
            id: uniqueId,
            product,
            quantity: 1,
            selectedRam: ram,
            selectedStorage: storage,
            addedPrice: price,
          },
        ];
      }
    });

    // Provide immediate user encouragement triggers without alert popups
    setCurrentScreen('Checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Dynamic Search query from Nav
  const handleNavSearch = (query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#F0F0F0] text-[15px] font-sans antialiased overflow-x-hidden selection:bg-[#FF3B00]/30 relative">
      {/* Background radial studio-grade glowing element */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-[#1A1A1A] rounded-full blur-[120px] opacity-40 z-0 pointer-events-none"></div>
      
      {/* Visual Tech Carbon / Pixelated Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-0"></div>

      {/* Universal Sticky Top Bar */}
      <TopNavBar
        currentScreen={currentScreen}
        onNavigate={handleNavigation}
        cartCount={totalCartCount}
        onOpenCheckout={() => handleNavigation('Checkout')}
        onSearch={handleNavSearch}
      />

      {/* Primary Transition views container */}
      <main className="flex-grow flex flex-col z-10">
        {currentScreen === 'Home' && (
          <HomeScreen
            onNavigate={handleNavigation}
            onApplyFilters={handleApplyHomeFilters}
          />
        )}

        {currentScreen === 'Ultrabooks' && (
          <CatalogScreen
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            filters={filters}
            setFilters={setFilters}
          />
        )}

        {currentScreen === 'Detail' && (
          <DetailScreen
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigation}
          />
        )}

        {currentScreen === 'Checkout' && (
          <CheckoutScreen
            cartItems={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onNavigate={handleNavigation}
          />
        )}
      </main>

      {/* High Contrast Professional Footer */}
      <footer className="w-full mt-4 bg-[#0A0A0A] border-t border-white/10 text-[#F0F0F0] z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-12 py-12 flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="flex flex-col gap-3 max-w-sm">
            <span className="font-display font-black text-2xl text-[#FF3B00] tracking-tighter uppercase italic">
              TechCore Systems
            </span>
            <p className="font-sans text-xs text-white/50 leading-relaxed">
              Engineering superior, hand-calibrated computing solutions for demanding developers, creative professionals, and computer science enthusiasts alike.
            </p>
            <div className="flex items-center space-x-3 mt-1.5">
              <div className="w-2 h-2 bg-[#FF3B00] rounded-full animate-pulse"></div>
              <span className="text-[10px] uppercase tracking-widest text-[#F0F0F0]/50 font-mono">Nordic Studio Active</span>
            </div>
            <p className="font-mono text-[11px] text-[#F0F0F0]/30 mt-2">
              © 2026 TechCore Systems. Studio Edition v.04. All rights reserved.
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-6">
            <div className="flex flex-wrap gap-x-6 gap-y-3 font-sans text-xs text-[#F0F0F0]/60 justify-start md:justify-end">
              <a href="#" className="hover:text-[#FF3B00] hover:underline transition-all duration-150">Support</a>
              <a href="#" className="hover:text-[#FF3B00] hover:underline transition-all duration-150">Shipping Info</a>
              <a href="#" className="hover:text-[#FF3B00] hover:underline transition-all duration-150">Warranty</a>
              <a href="#" className="hover:text-[#FF3B00] hover:underline transition-all duration-150">Returns</a>
              <a href="#" className="hover:text-[#FF3B00] hover:underline transition-all duration-150">Privacy Policy</a>
              <a href="#" className="hover:text-[#FF3B00] hover:underline transition-all duration-150">Terms of Service</a>
            </div>
            
            <div className="flex space-x-3">
              <div className="w-8 h-8 rounded-sm bg-white/5 flex items-center justify-center hover:bg-white/20 hover:text-[#FF3B00] transition-colors cursor-pointer text-[10px] font-mono">IG</div>
              <div className="w-8 h-8 rounded-sm bg-white/5 flex items-center justify-center hover:bg-white/20 hover:text-[#FF3B00] transition-colors cursor-pointer text-[10px] font-mono">TW</div>
              <div className="w-8 h-8 rounded-sm bg-white/5 flex items-center justify-center hover:bg-white/20 hover:text-[#FF3B00] transition-colors cursor-pointer text-[10px] font-mono">BE</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
