import React, { useState } from 'react';
import { Laptop, Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { ScreenType } from '../types';

interface TopNavBarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  cartCount: number;
  onOpenCheckout: () => void;
  onSearch: (query: string) => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  currentScreen,
  onNavigate,
  cartCount,
  onOpenCheckout,
  onSearch,
}) => {
  const [searchVal, setSearchVal] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchVal);
    onNavigate('Ultrabooks'); // redirect to product catalog to search lists!
  };

  const menuItems: { label: string; screen: ScreenType }[] = [
    { label: 'Home', screen: 'Home' },
    { label: 'Gaming', screen: 'Gaming' },
    { label: 'Business', screen: 'Business' },
    { label: 'Student', screen: 'Student' },
    { label: 'Ultrabooks', screen: 'Ultrabooks' },
  ];

  return (
    <nav className="w-full sticky top-0 z-50 bg-[#0A0A0A] border-b border-white/10 shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-12 py-6">
        {/* Brand Group */}
        <div 
          onClick={() => onNavigate('Home')} 
          className="flex flex-col cursor-pointer group leading-none"
        >
          <span className="font-sans text-2xl md:text-[28px] font-black tracking-tighter leading-none text-white group-hover:text-[#FF3B00] transition-colors">
            TECH<br/>CORE
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.4em] mt-1.5 text-white/40">
            Studio Edition v.04
          </span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-2">
          {menuItems.map((item) => {
            const isActive = currentScreen === item.screen;
            return (
              <button
                key={item.screen}
                onClick={() => {
                  onNavigate(item.screen);
                  setMobileMenuOpen(false);
                }}
                className={`font-mono text-[11px] uppercase tracking-[0.2em] font-medium px-4 py-2 transition-all duration-200 ${
                  isActive
                    ? 'text-[#FF3B00] font-bold border-b border-[#FF3B00]'
                    : 'text-white/60 hover:text-[#FF3B00] hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Trailing Actions */}
        <div className="flex items-center gap-4">
          {/* Search box for desktop */}
          <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/30 w-3.5 h-3.5" />
            <input
              type="text"
              placeholder="Search specifications..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="pl-9 pr-4 py-2.5 border border-white/10 rounded-none bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-[#FF3B00] focus:border-transparent font-sans text-xs w-44 lg:w-56 transition-all focus:w-60"
            />
          </form>

          {/* Cart Trigger */}
          <button
            onClick={onOpenCheckout}
            className="p-2.5 text-white/70 hover:text-[#FF3B00] hover:bg-white/5 rounded-full transition-colors relative"
            aria-label="Shopping Cart"
          >
            <ShoppingCart className="w-[18px] h-[18px]" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF3B00] rounded-full animate-pulse" />
            )}
          </button>

          {/* User Button */}
          <button className="p-2.5 text-white/70 hover:text-[#FF3B00] hover:bg-white/5 rounded-full transition-colors hidden md:block">
            <User className="w-[18px] h-[18px]" />
          </button>

          {/* Mobile Menu Action */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white/70 hover:text-[#FF3B00] md:hidden rounded-sm hover:bg-white/5"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[100%] left-0 w-full bg-[#0A0A0A] border-b border-white/10 shadow-lg px-6 py-5 flex flex-col gap-4 z-40 transition-all duration-300">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/30 w-4 h-4" />
            <input
              type="text"
              placeholder="Search specifications..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-white/10 rounded-none bg-white/5 text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#FF3B00]"
            />
          </form>

          <div className="flex flex-col gap-1">
            {menuItems.map((item) => (
              <button
                key={item.screen}
                onClick={() => {
                  onNavigate(item.screen);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left font-mono text-xs uppercase tracking-[0.2em] py-3 px-3 rounded-none transition-all ${
                  currentScreen === item.screen
                    ? 'text-[#FF3B00] bg-white/5 font-semibold border-l-2 border-[#FF3B00]'
                    : 'text-white/60 hover:text-[#FF3B00] hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
