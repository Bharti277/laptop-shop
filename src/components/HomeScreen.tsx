import React, { useState } from 'react';
import { Cpu, HardDrive, Search, Briefcase, GraduationCap } from 'lucide-react';
import { ScreenType } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: ScreenType) => void;
  onApplyFilters: (filters: { processor?: string; ram?: string }) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigate,
  onApplyFilters,
}) => {
  const [selectedProcessor, setSelectedProcessor] = useState('');
  const [selectedRam, setSelectedRam] = useState('');

  const handleFindMatch = () => {
    onApplyFilters({
      processor: selectedProcessor || undefined,
      ram: selectedRam || undefined,
    });
    onNavigate('Ultrabooks');
  };

  return (
    <div className="flex flex-col flex-grow bg-[#0A0A0A]">
      {/* Hero Section */}
      <section className="relative w-full min-h-[620px] py-16 flex items-center justify-center overflow-hidden text-white tech-gradient border-b border-white/5">
        
        {/* Scandinavian Rotating Side Text element */}
        <div className="absolute left-6 bottom-32 hidden xl:flex flex-col origin-left rotate-[-90deg] translate-x-3">
          <span className="text-[10px] uppercase tracking-[0.6em] text-white/20 font-mono whitespace-nowrap">
            ESTABLISHED MMXXVI • STUDIO SYS
          </span>
        </div>

        {/* Background Image with Luminosity Blend and Opacity */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaTskGoEL0gJuat2LNf2lv8NGu4c9wDuCljcjjdW3UQjNLeSQPVNu1Qx2T18cQZ04xasa90ZXS02EeAYGL6gPj_kQPQ81ATj2YgP-daHh6gbkvdS-W8MZUwrgXiaF8PjBozxB_QJWAEy5tp8_fymwDz3Vuo2poC9IYuTp6yULxVq4MjeZc32h7u029Jz_oxj4HPZnCYss4J8wzewTwpscOxFroNV3HSDHH1Zk6O3ww80ChVHJqF7_QhHgRRrie2qjIhUkhEimCjab8"
            alt="High-performance laptops on dark creative workstation desk"
            className="w-full h-full object-cover opacity-15 mix-blend-luminosity scale-102"
          />
        </div>

        {/* Content Box */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-12 text-center flex flex-col items-center">
          
          {/* Release Tag */}
          <div className="mb-6 animate-fade-in-down">
            <span className="inline-block px-4 py-1.5 bg-[#FF3B00] text-black text-[10px] font-black uppercase tracking-[0.2em] leading-none">
              Studio Release
            </span>
          </div>

          <div className="animate-fade-in-down mb-12">
            <h1 className="font-display text-4xl sm:text-6xl md:text-[88px] md:leading-[1.0] mb-6 font-black tracking-tighter uppercase italic leading-none">
              Engineered for <br/>
              <span className="text-transparent pt-3" style={{ WebkitTextStroke: "1px #F0F0F0" }}>Excellence</span>
            </h1>
            <p className="font-sans text-sm sm:text-base md:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed font-light">
              Discover the ultimate computing experience. From high-octane gaming rigs to ultra-portable Scandinavian workstations, find the exact specifications you need to power your workflow.
            </p>
          </div>

          {/* Search Tool Filter Bar */}
          <div className="glass-card w-full max-w-3xl rounded-none p-4 md:p-5 flex flex-col md:flex-row gap-4 items-center shadow-2xl border border-white/10">
            {/* Processor Filter */}
            <div className="flex-1 w-full relative">
              <Cpu className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/40 w-4.5 h-4.5" />
              <select
                value={selectedProcessor}
                onChange={(e) => setSelectedProcessor(e.target.value)}
                className="w-full pl-11 pr-8 py-3 bg-neutral-900 border border-white/10 rounded-none text-white font-mono text-xs uppercase tracking-wider focus:outline-none focus:ring-1 focus:ring-[#FF3B00] appearance-none cursor-pointer"
              >
                <option value="" className="bg-neutral-950">Select Processor</option>
                <option value="intel-i9" className="bg-neutral-950">Intel i9 / Ryzen 9</option>
                <option value="intel-i7" className="bg-neutral-950">Intel i7 / Ryzen 7</option>
                <option value="intel-i5" className="bg-neutral-950">Intel i5 / Ryzen 5</option>
              </select>
              <div className="pointer-events-none absolute right-3.5 top-1/2 transform -translate-y-1/2 border-t-4 border-t-white/40 border-x-4 border-x-transparent"></div>
            </div>

            {/* RAM Filter */}
            <div className="flex-1 w-full relative">
              <HardDrive className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/40 w-4.5 h-4.5" />
              <select
                value={selectedRam}
                onChange={(e) => setSelectedRam(e.target.value)}
                className="w-full pl-11 pr-8 py-3 bg-neutral-900 border border-white/10 rounded-none text-white font-mono text-xs uppercase tracking-wider focus:outline-none focus:ring-1 focus:ring-[#FF3B00] appearance-none cursor-pointer"
              >
                <option value="" className="bg-neutral-950">Select RAM</option>
                <option value="16GB" className="bg-neutral-950">16GB Unified</option>
                <option value="32GB" className="bg-neutral-950">32GB RAM</option>
                <option value="64GB" className="bg-neutral-950">64GB RAM</option>
              </select>
              <div className="pointer-events-none absolute right-3.5 top-1/2 transform -translate-y-1/2 border-t-4 border-t-white/40 border-x-4 border-x-transparent"></div>
            </div>

            {/* Find Match Button */}
            <button
              onClick={handleFindMatch}
              className="w-full md:w-auto px-8 py-3.5 bg-[#FF3B00] text-black font-mono text-xs font-bold uppercase tracking-widest rounded-none hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2 shadow-[0_4px_20px_0_rgba(255,59,0,0.3)] active:scale-98 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              Find Match
            </button>
          </div>
        </div>
      </section>

      {/* Categories Bento Grid Section */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-12 py-20 flex flex-col gap-10">
        <div>
          <h2 className="font-sans text-[32px] font-black uppercase tracking-tighter text-white leading-none">
            Precision Categories
          </h2>
          <p className="font-sans text-sm text-white/50 mt-2 font-light">
            Tailored architectures for specific professional and creative workflows.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto">
          {/* Gaming Rig block - spans 2 columns in desktop */}
          <div
            onClick={() => {
              onApplyFilters({});
              onNavigate('Gaming'); // Go to gaming detail or custom listing
            }}
            className="group relative overflow-hidden bg-neutral-950 border border-white/10 hover:border-[#FF3B00] transition-all duration-300 md:col-span-2 min-h-[300px] md:min-h-[380px] cursor-pointer shadow-md hover:shadow-[0_0_30px_rgba(255,59,0,0.1)]"
          >
            {/* Background Image of high end gaming laptop */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJZnUgYv1aJG76gkdIQzaaQT49LOHgqqxtlyi3V0cm7Frrg9s5JVdCyU0NK2kCmMb_0DPln220jxfYQlMiM2Xyzs5YS-YzExmcVMHrPyZ9vNm_wjseQkO2DedchwoxQl_2mOQJQr-Y-XBRjqeixtJdosRoMwWleBFUKvgMiSPFkYYBe6FBdnBh-286OQ5ERrnUPU9uCQoHPbSBp2jhYvEeRWbrJCe2GN_HTMH8Hm-2x7xPVqgLy5508oH6Dxdn3bEui8hYjzY7OYw6"
              alt="High-end gaming laptop displaying vibrant lighting"
              className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 group-hover:scale-102"
            />
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

            <div className="absolute bottom-0 left-0 p-6 md:p-8 flex flex-col items-start z-10 text-white">
              <span className="bg-[#FF3B00] text-black font-mono text-[9px] font-bold px-2 py-0.5 mb-3 tracking-wider uppercase">
                MAXIMUM FPS
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-1 text-white uppercase italic">
                Gaming Rigs
              </h3>
              <p className="font-sans text-xs text-white/70 max-w-md font-light leading-relaxed">
                Uncompromised thermal performance, heavy-duty cooling, and dedicated ultra-high-end NVIDIA GPUs.
              </p>
            </div>
          </div>

          {/* Professional Workstations - Spans 1 column */}
          <div
            onClick={() => {
              // navigate with pre-applied Business filter
              onApplyFilters({});
              onNavigate('Business');
            }}
            className="group relative overflow-hidden bg-[#121212] border border-white/5 hover:border-[#FF3B00] transition-all duration-300 min-h-[180px] md:min-h-[380px] cursor-pointer hover:shadow-[0_0_30px_rgba(255,59,0,0.1)] flex flex-col justify-between p-6 md:p-8"
          >
            {/* Tech Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF3B00]/5 to-transparent pointer-events-none" />
            
            <div className="relative z-10">
              <div className="p-3.5 bg-white/[0.03] border border-white/10 rounded-none inline-flex text-white mb-6 group-hover:text-[#FF3B00] transition-colors">
                <Briefcase className="w-6 h-6" />
              </div>
            </div>

            <div className="relative z-10 mt-auto">
              <span className="text-[10px] font-mono tracking-widest text-white/30 uppercase block mb-1">Architecture v.04</span>
              <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-1.5 group-hover:text-[#FF3B00] transition-colors uppercase italic leading-none">
                Professional
              </h3>
              <p className="font-sans text-xs text-white/50 leading-relaxed font-light">
                ISV-certified workstation power built for complex content creation, data pipelines, and heavy CAD rendering.
              </p>
            </div>
          </div>

          {/* Student Ultrabooks - Spans 1 column */}
          <div
            onClick={() => {
              onApplyFilters({});
              onNavigate('Student');
            }}
            className="group relative overflow-hidden bg-[#121212] border border-white/5 hover:border-[#FF3B00] transition-all duration-300 min-h-[180px] md:min-h-[380px] cursor-pointer hover:shadow-[0_0_30px_rgba(255,59,0,0.1)] flex flex-col justify-between p-6 md:p-8"
          >
            {/* Muted Blue Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF3B00]/5 to-transparent pointer-events-none" />

            <div className="relative z-10">
              <div className="p-3.5 bg-white/[0.03] border border-white/10 rounded-none inline-flex text-white mb-6 group-hover:text-[#FF3B00] transition-colors">
                <GraduationCap className="w-6 h-6" />
              </div>
            </div>

            <div className="relative z-10 mt-auto">
              <span className="text-[10px] font-mono tracking-widest text-white/30 uppercase block mb-1">Silence Series</span>
              <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-1.5 group-hover:text-[#FF3B00] transition-colors uppercase italic leading-none">
                Student
              </h3>
              <p className="font-sans text-xs text-white/50 leading-relaxed font-light">
                All-day battery life, sleek silent fans, and incredibly sturdy light weight aluminum frames.
              </p>
            </div>
          </div>

          {/* Extra block explaining precision */}
          <div
            onClick={() => {
              onApplyFilters({});
              onNavigate('Ultrabooks');
            }}
            className="md:col-span-2 relative flex flex-col justify-center items-start border border-dashed border-white/20 rounded-none p-6 md:p-8 bg-neutral-900/10 text-white"
          >
            <h4 className="font-mono text-sm font-semibold text-[#FF3B00] uppercase tracking-wider mb-2">Configure &amp; Match Framework</h4>
            <p className="font-sans text-xs text-white/60 max-w-2xl leading-relaxed font-light">
              Every device from TechCore Systems undergoes a strict hardware burn-in phase. We guarantee compatibility, thermo-efficiency optimization, and pristine system component integration straight out of the box. Use our detail screens to customize specs to your exact workload.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
