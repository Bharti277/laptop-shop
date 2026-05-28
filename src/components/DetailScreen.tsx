import React, { useState, useMemo } from 'react';
import { ChevronRight, CheckCircle, ShoppingCart, Cpu, Keyboard, Layers, Award } from 'lucide-react';
import { Product } from '../types';

interface DetailScreenProps {
  product: Product;
  onAddToCart: (product: Product, selectedRam: string, selectedStorage: string, price: number) => void;
  onNavigate: (screen: string) => void;
}

export const DetailScreen: React.FC<DetailScreenProps> = ({
  product,
  onAddToCart,
  onNavigate,
}) => {
  // Configurator choice states
  const [selectedRam, setSelectedRam] = useState<string>('32GB DDR5');
  const [selectedStorage, setSelectedStorage] = useState<string>('2TB NVMe Gen4');
  
  // Dynamic pricing calculations based on choices
  const basePrice = product.price;
  const ramSurcharge = selectedRam === '64GB DDR5 (+$200)' || selectedRam === '64GB DDR5' ? 200 : 0;
  const storageSurcharge = selectedStorage === '4TB NVMe Gen4 (+$350)' || selectedStorage === '4TB NVMe Gen4' ? 350 : 0;
  const computedTotal = basePrice + ramSurcharge + storageSurcharge;

  // Active gallery picture tracker
  const defaultGallery = useMemo(() => {
    return product.gallery && product.gallery.length > 0
      ? [product.image, ...product.gallery]
      : [product.image];
  }, [product]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Default lists of specs if missing
  const defaultSpecs = product.specs || {
    'Processor': 'Intel® Core™ i9-13980HX (24-Core, 36MB L3 Cache, up to 5.6GHz)',
    'Graphics': 'NVIDIA® GeForce RTX™ 4090 16GB GDDR6 (175W TGP)',
    'Display': '16" QHD+ (2560 x 1600) 240Hz, 3ms, 100% DCI-P3, G-SYNC',
    'Memory': '64GB (2x32GB) DDR5 5600MHz (Selected)',
    'Storage': '2TB PCIe 4.0 NVMe M.2 SSD (Selected)',
    'Battery & Power': '99.9Whr Battery, 330W GaN Adapter',
    'Dimensions & Weight': '354 x 264 x 22.6 mm, 2.6 kg (5.73 lbs)',
    'Ports': '2x Thunderbolt 4, 2x USB-A 3.2 Gen 2, HDMI 2.1, 2.5G LAN, Audio Jack'
  };

  const handleAddToCart = () => {
    const cleanRam = selectedRam.replace(' (+$200)', '');
    const cleanStorage = selectedStorage.replace(' (+$350)', '');
    onAddToCart(product, cleanRam, cleanStorage, computedTotal);
  };

  const currentCategory = product.category;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-10 flex flex-col gap-6 bg-[#0A0A0A]">
      
      {/* Dynamic Breadcrumbs */}
      <nav className="flex items-center gap-1.5 font-mono text-xs text-white/40 mb-2 select-none">
        <button onClick={() => onNavigate('Home')} className="hover:text-[#FF3B00] transition-colors cursor-pointer font-medium">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-white/20" />
        <button onClick={() => onNavigate('Ultrabooks')} className="hover:text-[#FF3B00] transition-colors cursor-pointer font-medium">
          {currentCategory}
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-white/20" />
        <span className="text-white font-bold truncate max-w-[150px] md:max-w-none">
          {product.name}
        </span>
      </nav>

      {/* Product Hero Configurator Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        
        {/* LEFT COMPONENT: Image Gallery Showcase */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-neutral-950 rounded-none border border-white/10 p-8 flex items-center justify-center aspect-video relative group overflow-hidden shadow-xl animate-fade-in-down">
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
            
            <img
              src={defaultGallery[activeImageIndex] || product.image}
              alt={`${product.name} showcase view`}
              className="w-full h-[320px] object-contain z-10 transition-transform duration-500 group-hover:scale-103 mix-blend-lighten"
            />
            
            {/* Badges on main overlay */}
            {product.badge && (
              <div className="absolute top-4 left-4 z-20 flex gap-2">
                <span className="bg-[#FF3B00] text-black font-mono text-[9px] font-black uppercase tracking-widest px-3 py-1">
                  {product.badge}
                </span>
              </div>
            )}
          </div>

          {/* Interactive Thumbnails List */}
          <div className="grid grid-cols-4 gap-3">
            {defaultGallery.map((imgUrl, index) => {
              const isSelected = activeImageIndex === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`bg-neutral-950 rounded-none overflow-hidden border aspect-video p-1.5 flex items-center justify-center transition-all ${
                    isSelected ? 'border-[#FF3B00] shadow-md' : 'border-white/10 hover:border-white/30 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} preview item ${index + 1}`}
                    className="w-full h-full object-contain mix-blend-lighten"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COMPONENT: Configurator Panel */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#FF3B00] uppercase block mb-1">Architecture Calibrated</span>
            <h1 className="font-display text-2xl sm:text-3xl md:text-3xl font-black text-white tracking-tighter leading-none mb-2 uppercase italic">
              {product.name}
            </h1>
            <p className="font-sans text-xs text-white/50 leading-relaxed font-light">
              16" Studio High-Precision Display, calibrated thermal architecture, custom engineering suite integrations.
            </p>
          </div>

          {/* Configs summary price card */}
          <div className="bg-[#121212] border border-white/15 rounded-none p-6 shadow-2xl relative">
            <div className="flex items-end justify-between mb-5 border-b border-white/5 pb-4">
              <div>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-white block">
                  ${computedTotal.toLocaleString()}.00
                </span>
                <span className="font-sans text-[11px] text-white/40 font-light mt-1 block">
                  Starting at $145/mo on 0% APR studio terms.
                </span>
              </div>
              
              <div className="flex items-center gap-1.5 text-[#FF3B00] bg-white/5 px-2.5 py-1.5 rounded-none border border-white/10">
                <div className="w-2 h-2 rounded-full bg-[#FF3B00] animate-pulse"></div>
                <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-white/85">
                  In Stock
                </span>
              </div>
            </div>

            {/* Spec Options Configs Panel */}
            <div className="space-y-4 mb-6">
              
              {/* RAM Selector */}
              <div>
                <label className="font-mono text-[10px] font-bold text-white/40 block mb-2 uppercase tracking-wide">
                  Memory (RAM)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedRam('32GB DDR5')}
                    className={`border rounded-none py-2.5 px-3 font-mono text-[11px] text-center transition-all cursor-pointer ${
                      selectedRam === '32GB DDR5'
                        ? 'border-[#FF3B00] bg-[#FF3B00] text-black font-bold'
                        : 'border-white/10 bg-neutral-900 text-white/70 hover:border-white/30'
                    }`}
                  >
                    32GB DDR5
                  </button>
                  <button
                    onClick={() => setSelectedRam('64GB DDR5 (+$200)')}
                    className={`border rounded-none py-2.5 px-3 font-mono text-[11px] text-center transition-all cursor-pointer ${
                      selectedRam === '64GB DDR5 (+$200)'
                        ? 'border-[#FF3B00] bg-[#FF3B00] text-black font-bold'
                        : 'border-white/10 bg-neutral-900 text-white/70 hover:border-white/30'
                    }`}
                  >
                    64GB DDR5 (+$200)
                  </button>
                </div>
              </div>

              {/* Storage Configs Selector */}
              <div>
                <label className="font-mono text-[10px] font-bold text-white/40 block mb-2 uppercase tracking-wide">
                  Storage Capacity
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedStorage('2TB NVMe Gen4')}
                    className={`border rounded-none py-2.5 px-3 font-mono text-[11px] text-center transition-all cursor-pointer ${
                      selectedStorage === '2TB NVMe Gen4'
                        ? 'border-[#FF3B00] bg-[#FF3B00] text-black font-bold'
                        : 'border-white/10 bg-neutral-900 text-white/70 hover:border-white/30'
                    }`}
                  >
                    2TB NVMe Gen4
                  </button>
                  <button
                    onClick={() => setSelectedStorage('4TB NVMe Gen4 (+$350)')}
                    className={`border rounded-none py-2.5 px-3 font-mono text-[11px] text-center transition-all cursor-pointer ${
                      selectedStorage === '4TB NVMe Gen4 (+$350)'
                        ? 'border-[#FF3B00] bg-[#FF3B00] text-black font-bold'
                        : 'border-white/10 bg-neutral-900 text-white/70 hover:border-white/30'
                    }`}
                  >
                    4TB NVMe Gen4 (+$350)
                  </button>
                </div>
              </div>

            </div>

            {/* Configs Actions Button Box */}
            <div className="flex flex-col gap-2.5">
              <button
                onClick={handleAddToCart}
                className="w-full bg-[#FF3B00] text-black font-mono text-xs font-bold py-3.5 rounded-none hover:bg-white hover:text-black shadow-[0_4px_20px_rgba(255,59,0,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart - ${computedTotal.toLocaleString()}.00
              </button>
              
              <button 
                onClick={() => onNavigate('Ultrabooks')}
                className="w-full bg-neutral-950 border border-white/15 text-white/80 font-mono text-xs uppercase tracking-wider py-2.5 rounded-none hover:bg-white hover:text-black transition-all text-center cursor-pointer"
              >
                Back to Catalog
              </button>
            </div>
          </div>

          {/* Key specs highlight summary pill list */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="flex items-center gap-2.5 bg-[#121212]/30 px-4 py-3 rounded-none border border-white/15 select-none">
              <Layers className="text-[#FF3B00] w-4.5 h-4.5 flex-shrink-0" />
              <span className="font-mono text-[10px] text-white/80 tracking-wide truncate leading-none">
                Vapor Chamber Frame
              </span>
            </div>
            
            <div className="flex items-center gap-2.5 bg-[#121212]/30 px-4 py-3 rounded-none border border-white/15 select-none">
              <Keyboard className="text-[#FF3B00] w-4.5 h-4.5 flex-shrink-0" />
              <span className="font-mono text-[10px] text-white/80 tracking-wide truncate leading-none">
                Mechanical RGB Cherry
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Technical Specifications Bento Grid Panel (Architectural Honesty) */}
      <section className="mt-6 pt-8 border-t border-white/10 bg-[#0A0A0A]">
        <h2 className="font-sans text-[24px] uppercase tracking-tighter text-white mb-5 font-black">
          Technical Specifications
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 text-xs">
          {/* Column 1 spec listings map */}
          <div className="flex flex-col">
            <div className="flex justify-between py-3.5 border-b border-white/5 items-baseline">
              <span className="font-sans text-white/40 w-1/3">Processor</span>
              <span className="font-mono text-[11px] text-white/80 font-medium w-2/3 text-right">
                {defaultSpecs['Processor']}
              </span>
            </div>
            
            <div className="flex justify-between py-3.5 border-b border-white/5 items-baseline">
              <span className="font-sans text-white/40 w-1/3">Graphics</span>
              <span className="font-mono text-[11px] text-white/80 font-medium w-2/3 text-right">
                {defaultSpecs['Graphics'] || 'NVIDIA GeForce RTX Studio Graphics'}
              </span>
            </div>
            
            <div className="flex justify-between py-3.5 border-b border-white/5 items-baseline">
              <span className="font-sans text-white/40 w-1/3">Display</span>
              <span className="font-mono text-[11px] text-white/80 font-medium w-2/3 text-right">
                {defaultSpecs['Display']}
              </span>
            </div>
            
            <div className="flex justify-between py-3.5 border-b border-white/5 items-baseline">
              <span className="font-sans text-white/40 w-1/3">Memory</span>
              <span className="text-[#FF3B00] font-mono text-[11px] font-semibold w-2/3 text-right">
                {selectedRam.replace(' (+$200)', '')} High-Speed Dual-Channel (Configured)
              </span>
            </div>
          </div>

          {/* Column 2 spec listings map */}
          <div className="flex flex-col">
            <div className="flex justify-between py-3.5 border-b border-white/5 items-baseline">
              <span className="font-sans text-white/40 w-1/3">Storage</span>
              <span className="text-[#FF3B00] font-mono text-[11px] font-semibold w-2/3 text-right">
                {selectedStorage.replace(' (+$350)', '')} NVMe PCle Gen4 M.2 SSD (Configured)
              </span>
            </div>
            
            <div className="flex justify-between py-3.5 border-b border-white/5 items-baseline">
              <span className="font-sans text-white/40 w-1/3">Battery &amp; Power</span>
              <span className="font-mono text-[11px] text-white/80 font-medium w-2/3 text-right">
                {defaultSpecs['Battery & Power'] || defaultSpecs['Battery_Power'] || '99.9Whr lithium-ion, 240W GaN Adaptor'}
              </span>
            </div>
            
            <div className="flex justify-between py-3.5 border-b border-white/5 items-baseline">
              <span className="font-sans text-white/40 w-1/3">Dimensions &amp; Weight</span>
              <span className="font-mono text-[11px] text-white/80 font-medium w-2/3 text-right">
                {defaultSpecs['Dimensions & Weight'] || defaultSpecs['Dimensions_Weight'] || '35.4 x 26.4 x 2.2 cm, 2.3 kg'}
              </span>
            </div>
            
            <div className="flex justify-between py-3.5 border-b border-white/5 items-baseline">
              <span className="font-sans text-white/40 w-1/3">Ports</span>
              <span className="font-mono text-[11px] text-white/80 font-medium w-2/3 text-right">
                {defaultSpecs['Ports'] || '2x Thunderbolt 4, 3x USB-C 3.2, 1x HDMI, Audio Combo'}
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
