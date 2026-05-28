import React, { useState, useMemo } from 'react';
import { X, SlidersHorizontal, Check, ArrowRight, ShoppingCart } from 'lucide-react';
import { Product, FilterState } from '../types';
import { PRODUCTS } from '../data';

interface CatalogScreenProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, selectedRam: string, selectedStorage: string, price: number) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

export const CatalogScreen: React.FC<CatalogScreenProps> = ({
  onSelectProduct,
  onAddToCart,
  filters,
  setFilters,
}) => {
  // Page pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Track checked state directly from filters prop
  const handleBrandChange = (brand: string) => {
    setFilters((prev) => {
      const exists = prev.brands.includes(brand);
      const newBrands = exists
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand];
      return { ...prev, brands: newBrands };
    });
    setCurrentPage(1); // reset to page 1 on filter
  };

  const handleProcessorChange = (proc: string) => {
    setFilters((prev) => {
      const exists = prev.processors.includes(proc);
      const newProcs = exists
        ? prev.processors.filter((p) => p !== proc)
        : [...prev.processors, proc];
      return { ...prev, processors: newProcs };
    });
    setCurrentPage(1);
  };

  const handleRamToggle = (ramToggle: string) => {
    setFilters((prev) => {
      const exists = prev.rams.includes(ramToggle);
      const newRams = exists
        ? prev.rams.filter((r) => r !== ramToggle)
        : [...prev.rams, ramToggle];
      return { ...prev, rams: newRams };
    });
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setFilters({
      brands: [],
      processors: [],
      rams: [],
      searchQuery: '',
      sortBy: 'Recommended',
    });
    setCurrentPage(1);
  };

  // Remove individual filters
  const removeBrandChip = (brand: string) => {
    setFilters((prev) => ({
      ...prev,
      brands: prev.brands.filter((b) => b !== brand),
    }));
  };

  const removeProcessorChip = (proc: string) => {
    setFilters((prev) => ({
      ...prev,
      processors: prev.processors.filter((p) => p !== proc),
    }));
  };

  const removeRamChip = (ram: string) => {
    setFilters((prev) => ({
      ...prev,
      rams: prev.rams.filter((r) => r !== ram),
    }));
  };

  // Determine matching items
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      // Filter out accessory handles if any, catalog only shows actual computing items
      if (item.id === 'acoustic-shield-anc') return false;

      // Search Query comparison
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesCpu = item.cpu.toLowerCase().includes(query);
        const matchesGpu = item.gpu.toLowerCase().includes(query);
        if (!matchesName && !matchesCpu && !matchesGpu) {
          return false;
        }
      }

      // Brand Checkbox check
      if (filters.brands.length > 0 && !filters.brands.includes(item.brand)) {
        return false;
      }

      // Processor Type check
      if (filters.processors.length > 0) {
        let matches = false;
        // Map processor chips
        if (filters.processors.includes('Core i9 / Ryzen 9') && item.cpu.includes('Core i9')) {
          matches = true;
        }
        if (filters.processors.includes('Core i7 / Ryzen 7') && item.cpu.includes('Core i7')) {
          matches = true;
        }
        if (filters.processors.includes('Core i5 / Ryzen 5') && item.cpu.includes('Core i5')) {
          matches = true;
        }
        if (!matches) return false;
      }

      // RAM Type check
      if (filters.rams.length > 0) {
        let matches = false;
        if (filters.rams.includes('16GB') && item.ram.includes('16GB')) {
          matches = true;
        }
        if (filters.rams.includes('32GB') && item.ram.includes('32GB')) {
          matches = true;
        }
        if (filters.rams.includes('64GB') && item.ram.includes('64GB')) {
          matches = true;
        }
        if (!matches) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'Price: Low to High') {
        return a.price - b.price;
      }
      if (filters.sortBy === 'Price: High to Low') {
        return b.price - a.price;
      }
      if (filters.sortBy === 'Newest Arrivals') {
        // Boost items with "New"
        return (b.badge ? 1 : 0) - (a.badge ? 1 : 0);
      }
      // Recommended Default: Keep original data sorting sequence
      return 0;
    });
  }, [filters]);

  // Paginated items
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const hasActiveFilters = filters.brands.length > 0 || filters.processors.length > 0 || filters.rams.length > 0 || filters.searchQuery !== '';

  return (
    <div className="max-w-7xl mx-auto w-full px-4 md:px-12 py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start bg-[#0A0A0A]">
      
      {/* Left Sidebar Filters Panel */}
      <aside className="md:col-span-3 bg-[#121212] border border-white/10 rounded-none p-6 sticky top-28 h-fit shadow-2xl">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#FF3B00]" />
            Filters
          </h2>
          {hasActiveFilters && (
            <button 
              onClick={clearAllFilters}
              className="text-[11px] font-mono uppercase tracking-wider text-[#FF3B00] hover:underline"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Brand Checkboxes */}
        <div className="mb-6">
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-white/40 mb-3">Brand</h3>
          <div className="space-y-2.5">
            {['NovaTech', 'AeroBlade', 'ZenithSystems'].map((b) => {
              const isChecked = filters.brands.includes(b);
              return (
                <label key={b} className="flex items-center gap-2.5 cursor-pointer group text-xs text-white/70 select-none">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleBrandChange(b)}
                      className="peer h-4.5 w-4.5 rounded-none border border-white/20 text-[#FF3B00] bg-neutral-900 focus:ring-0 appearance-none transition-all cursor-pointer checked:bg-[#FF3B00] checked:border-transparent"
                    />
                    {isChecked && <Check className="absolute text-black w-3 h-3 left-0.5 top-0.5 pointer-events-none stroke-[3]" />}
                  </div>
                  <span className="text-white/60 group-hover:text-[#FF3B00] font-sans transition-colors">
                    {b}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Processor Checkboxes */}
        <div className="mb-6">
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-white/40 mb-3">Processor</h3>
          <div className="space-y-2.5">
            {['Core i9 / Ryzen 9', 'Core i7 / Ryzen 7', 'Core i5 / Ryzen 5'].map((p) => {
              const isChecked = filters.processors.includes(p);
              return (
                <label key={p} className="flex items-center gap-2.5 cursor-pointer group text-xs text-white/70 select-none">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleProcessorChange(p)}
                      className="peer h-4.5 w-4.5 rounded-none border border-white/20 text-[#FF3B00] bg-neutral-900 focus:ring-0 appearance-none transition-all cursor-pointer checked:bg-[#FF3B00] checked:border-transparent"
                    />
                    {isChecked && <Check className="absolute text-black w-3 h-3 left-0.5 top-0.5 pointer-events-none stroke-[3]" />}
                  </div>
                  <span className="text-white/60 group-hover:text-[#FF3B00] font-sans transition-colors">
                    {p}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* RAM Selector Chips */}
        <div className="mb-6">
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-white/40 mb-2.5">RAM TYPE</h3>
          <div className="flex flex-wrap gap-2">
            {['16GB', '32GB', '64GB'].map((ramOption) => {
              const isSelected = filters.rams.includes(ramOption);
              return (
                <button
                  key={ramOption}
                  onClick={() => handleRamToggle(ramOption)}
                  className={`px-3 py-1 font-mono text-[10px] uppercase font-semibold rounded-none transition-all border ${
                    isSelected
                      ? 'bg-[#FF3B00] border-[#FF3B00] text-black shadow-xs'
                      : 'border-white/10 bg-neutral-900 text-white/60 hover:border-[#FF3B00] hover:text-[#FF3B00]'
                  }`}
                >
                  {ramOption}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={clearAllFilters}
          className="w-full mt-2 py-2.5 bg-neutral-950 text-white/60 border border-white/15 rounded-none font-mono text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all cursor-pointer"
        >
          Clear Filters
        </button>
      </aside>

      {/* Main Catalog Area */}
      <section className="md:col-span-9 flex flex-col gap-6">
        
        {/* Active Filters Summary Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#121212] p-4 rounded-none border border-white/10 leading-none">
          <div className="flex flex-wrap gap-2 items-center min-h-[30px]">
            <span className="text-[10px] font-mono text-white/40 mr-2 uppercase tracking-slate uppercase">
              Active:
            </span>
            {!hasActiveFilters && (
              <span className="text-xs text-white/40 font-mono italic">No active filter rules</span>
            )}
            
            {/* Conditional brand tags */}
            {filters.brands.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 text-[#FF3B00] border border-white/10 rounded-none font-mono text-[10px]"
              >
                {b}
                <button 
                  onClick={() => removeBrandChip(b)}
                  className="hover:text-red-500 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}

            {/* Processor tags */}
            {filters.processors.map((p) => (
              <span
                key={p}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 text-[#FF3B00] border border-white/10 rounded-none font-mono text-[10px]"
              >
                {p}
                <button 
                  onClick={() => removeProcessorChip(p)}
                  className="hover:text-red-500 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}

            {/* RAM tags */}
            {filters.rams.map((r) => (
              <span
                key={r}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 text-[#FF3B00] border border-white/10 rounded-none font-mono text-[10px]"
              >
                {r}
                <button 
                  onClick={() => removeRamChip(r)}
                  className="hover:text-red-500 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}

            {/* Search query chip */}
            {filters.searchQuery && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/20 rounded-none font-mono text-[10px]">
                "{filters.searchQuery}"
                <button
                  onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                  className="hover:text-red-500 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
          </div>

          {/* Sort selection drop dropdown */}
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <label htmlFor="sort-dropdown" className="text-[10px] font-mono text-white/40 whitespace-nowrap uppercase tracking-wider">
              Sort by:
            </label>
            <select
              id="sort-dropdown"
              value={filters.sortBy}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, sortBy: e.target.value }));
                setCurrentPage(1);
              }}
              className="bg-neutral-900 border border-white/10 text-white text-xs font-mono rounded-none focus:ring-1 focus:ring-[#FF3B00] focus:outline-none py-1.5 pl-3 pr-8 shadow-xs cursor-pointer appearance-none"
            >
              <option>Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest Arrivals</option>
            </select>
          </div>
        </div>

        {/* Product Grid Area */}
        {paginatedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedProducts.map((p) => {
              const hasSale = p.badge === 'Sale' && p.originalPrice;
              return (
                <article
                  key={p.id}
                  className="group bg-[#121212]/30 rounded-none border border-white/10 overflow-hidden hover:border-[#FF3B00] hover:shadow-[0_0_30px_rgba(255,59,0,0.1)] transition-all duration-300 flex flex-col"
                >
                  {/* Photo with dynamic aspect-ratio */}
                  <div 
                    onClick={() => onSelectProduct(p)}
                    className="relative bg-neutral-950 aspect-[4/3] p-6 flex items-center justify-center overflow-hidden cursor-pointer"
                  >
                    {p.badge && (
                      <span className={`absolute top-3 left-3 px-2.5 py-1 text-[9px] font-mono font-bold uppercase tracking-widest shadow-xs ${
                        p.badge === 'New' || p.badge === 'New Release'
                          ? 'bg-[#FF3B00] text-black'
                          : 'bg-white/10 text-white'
                      }`}>
                        {p.badge}
                      </span>
                    )}
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="object-contain w-full h-[140px] mix-blend-lighten group-hover:scale-104 transition-transform duration-500"
                    />
                  </div>

                  {/* Body Info with Spec list metrics */}
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 
                      onClick={() => onSelectProduct(p)}
                      className="font-display text-base text-white font-semibold mb-2 group-hover:text-[#FF3B00] transition-colors leading-tight cursor-pointer uppercase italic"
                    >
                      {p.name}
                    </h3>
                    
                    {/* Condensed Divider spec lists */}
                    <div className="flex flex-col gap-1.5 mb-5 flex-grow font-mono text-[10px] text-white/60">
                      <div className="flex justify-between items-center py-1.5 border-b border-white/5 leading-none">
                        <span className="text-white/40">CPU</span>
                        <span className="text-white/80 font-medium text-right">{p.specs?.['Processor'] ? p.specs['Processor'].split('(')[0].trim() : p.cpu}</span>
                      </div>
                      <div className="flex justify-between items-center py-1.5 border-b border-white/5 leading-none">
                        <span className="text-white/40">GPU</span>
                        <span className="text-white/80 font-medium text-right">{p.gpu}</span>
                      </div>
                      <div className="flex justify-between items-center py-1.5 leading-none">
                        <span className="text-white/40">RAM</span>
                        <span className="text-white/80 font-medium text-right">{p.ram} DDR</span>
                      </div>
                    </div>

                    {/* Bottom strip action buttons */}
                    <div className="flex items-end justify-between mt-auto pt-4 border-t border-white/5">
                      <div className="flex flex-col">
                        {hasSale && (
                          <span className="font-mono text-[10px] text-white/40 line-through">
                            ${p.originalPrice?.toLocaleString()}
                          </span>
                        )}
                        <span className={`font-mono text-base font-bold ${hasSale ? 'text-[#FF3B00]' : 'text-white'}`}>
                          ${p.price.toLocaleString()}
                        </span>
                      </div>

                      {/* Add directly to cart */}
                      <button
                        onClick={() => onAddToCart(p, p.ram.includes('GB') ? p.ram : '32GB DDR5', '1TB NVMe Gen4', p.price)}
                        className="bg-[#FF3B00] text-black px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black hover:shadow-inner transition-all flex items-center gap-1.5 cursor-pointer rounded-none"
                      >
                        <ShoppingCart className="w-3 h-3" />
                        Add
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-[#121212] border border-white/10 rounded-none p-12 text-center flex flex-col items-center">
            <span className="p-3 bg-white/5 text-white/40 rounded-full mb-3">
              <X className="w-8 h-8" />
            </span>
            <h3 className="font-mono text-sm uppercase tracking-wider text-white">No matching products</h3>
            <p className="font-sans text-xs text-white/40 mt-1 max-w-sm">
              Adjust your filter selection to discover available configurations.
            </p>
            <button
              onClick={clearAllFilters}
              className="mt-4 px-6 py-2.5 bg-[#FF3B00] text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-white transition-all rounded-none"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Real Dynamic Pagination buttons */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-6">
            <nav className="flex items-center gap-1.5">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((c) => Math.max(1, c - 1))}
                className="p-2 border border-white/10 rounded-none bg-[#121212] text-white/65 hover:border-[#FF3B00] hover:text-[#FF3B00] transition-all disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                aria-label="Previous Page"
              >
                &lt;
              </button>
              
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const isSelected = currentPage === pageNum;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-9 h-9 flex items-center justify-center border font-mono text-xs font-semibold rounded-none transition-all ${
                      isSelected
                        ? 'border-[#FF3B00] bg-[#FF3B00] text-black'
                        : 'border-white/10 bg-[#121212] text-white/60 hover:border-[#FF3B00] hover:text-[#FF3B00]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((c) => Math.min(totalPages, c + 1))}
                className="p-2 border border-white/10 rounded-none bg-[#121212] text-white/65 hover:border-[#FF3B00] hover:text-[#FF3B00] transition-all disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                aria-label="Next Page"
              >
                &gt;
              </button>
            </nav>
          </div>
        )}
      </section>
    </div>
  );
};
