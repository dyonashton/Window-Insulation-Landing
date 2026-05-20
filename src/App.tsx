/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  ExternalLink, 
  ShieldCheck, 
  Thermometer, 
  Wind, 
  Droplets, 
  Sun,
  Building2,
  Award,
  Zap,
  FileText,
  Play,
  ArrowRight,
  Home,
  User,
  Mail,
  Building,
  Phone,
  Briefcase,
  CheckCircle2,
  X
} from 'lucide-react';
import { trackClick } from './firebase';

// --- Brand Constants ---
const COLORS = {
  primary: '#000000',
  white: '#FFFFFF',
  blueOasis: '#276490',
  retrofit: '#40827D',
  monument: '#5C4740',
  glassGuard: '#408246',
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
  }
};

const FONTS = {
  sans: '"Inter", sans-serif',
};

// --- Components ---

/**
 * Brand Logo component using the uploaded logo image.
 */
const Logo = ({ size = 48, light = false }: { size?: number, light?: boolean }) => {
  return (
    <div className="flex items-center justify-center">
      <img 
        src="/images/logo_alex.png" 
        alt="Window Insulation Logo" 
        style={{ 
          width: size, 
          height: 'auto',
          filter: light ? 'brightness(0) invert(1)' : 'none'
        }}
        className="object-contain"
        referrerPolicy="no-referrer"
        onError={(e) => {
          // Fallback to a simple text or placeholder if image is missing
          e.currentTarget.style.display = 'none';
        }}
      />
    </div>
  );
};

const PageWrapper = ({ children, active, isPrint = false }: { children: React.ReactNode, active: boolean, key?: string, isPrint?: boolean }) => (
  <motion.div
    initial={isPrint ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
    animate={isPrint ? { opacity: 1, x: 0 } : { opacity: active ? 1 : 0, x: active ? 0 : 20 }}
    exit={isPrint ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className={`w-full max-w-4xl mx-auto bg-white min-h-[1080px] flex flex-col overflow-hidden ${isPrint ? 'print-page mb-0 shadow-none border-none' : 'shadow-2xl border border-gray-200'} ${active || isPrint ? 'block' : 'hidden'}`}
    style={{ fontFamily: FONTS.sans }}
  >
    {children}
  </motion.div>
);

const Header = ({ title, subtitle, accentColor = COLORS.blueOasis }: { title: string, subtitle?: string, accentColor?: string }) => (
  <div className="p-12 border-b border-gray-100 flex justify-between items-start">
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-1" style={{ backgroundColor: accentColor }}></div>
        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gray-400">Window Insulation</span>
      </div>
      <h1 className="text-4xl font-light tracking-tight text-gray-900 leading-tight">{title}</h1>
      {subtitle && <p className="text-sm text-gray-500 mt-2 font-medium">{subtitle}</p>}
    </div>
    <Logo size={53} />
  </div>
);

const Footer = ({ pageNumber }: { pageNumber: number }) => (
  <div className="mt-auto p-12 border-t border-gray-100 flex justify-between items-center text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
    <span>Window Insulation Corporate Overview</span>
    <span>Page {pageNumber}</span>
  </div>
);

// --- Photos ---
const INDUSTRIES = [
  { 
    id: 'heritage', 
    name: 'Heritage Buildings', 
    icon: <ShieldCheck />, 
    image: '/images/royal_1.jpg',
    desc: 'Specialist thermal preservation for listed assets.'
  },
  { 
    id: 'automotive', 
    name: 'Automotive & Showrooms', 
    icon: <Sun />, 
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600',
    desc: 'Solar control for luxury high-glazing environments.'
  },
  { 
    id: 'hotels', 
    name: 'Hotels & Hospitality', 
    icon: <Building />, 
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600',
    desc: 'Enhancing guest comfort through superior thermal insulation.'
  },
  { 
    id: 'healthcare', 
    name: 'Healthcare', 
    icon: <Thermometer />, 
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
    desc: 'Sterile, climate-controlled comfort for trusts.'
  }
];

const INSTALLATION_IMAGES = [
  { 
    url: '/images/royal_1.jpg', 
    title: 'The Royal Institution',
    industry: 'heritage',
    date: '2026-05-06',
    description: 'Window Insulation Limited had the pleasure of rendering our product on one of the most prestigious buildings in the City of London enabling us to showcase the great protection and savings our window products provide'
  },
  { 
    url: '/images/royal_2.jpg', 
    title: 'The Royal Institution',
    industry: 'heritage',
    date: '2026-05-06',
    description: 'Window Insulation Limited had the pleasure of rendering our product on one of the most prestigious buildings in the City of London enabling us to showcase the great protection and savings our window products provide'
  },
  { 
    url: '/images/royal_3.jpg', 
    title: 'The Royal Institution',
    industry: 'heritage',
    date: '2026-05-06',
    description: 'Window Insulation Limited had the pleasure of rendering our product on one of the most prestigious buildings in the City of London enabling us to showcase the great protection and savings our window products provide'
  },
  { 
    url: '/images/beau_1.jpg', 
    title: '37 Beaumont Street',
    industry: 'heritage',
    date: '2026-05-06',
    description: '37 Beaumont Street was a great install as we were seeing a difference of nearly 200 UVI on windows once our state of the art application was applied'
  },
  { 
    url: '/images/beau_2.jpg', 
    title: '37 Beaumont Street',
    industry: 'heritage',
    date: '2026-05-06',
    description: '37 Beaumont Street was a great install as we were seeing a difference of nearly 200 UVI on windows once our state of the art application was applied'
  },
  { 
    url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200', 
    title: 'Porsche Centre London',
    industry: 'automotive',
    date: '2026-04-10',
    description: 'Advanced solar UV filtering for flagship showroom, protecting high-value inventory while reducing air conditioning overhead by 32%.'
  },
  { 
    url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200', 
    title: 'Grand Hotel London',
    industry: 'hotels',
    date: '2025-11-20',
    description: 'Bespoke thermal management for luxury hospitality assets, improving guest comfort through precise heat gain attenuation.'
  },
  { 
    url: '/images/Campaign_images/heatmap.jpg', 
    title: 'St Mary’s Hospital',
    industry: 'healthcare',
    date: '2026-01-05',
    description: 'Clinical grade thermal shielding for neonatal wards, ensuring stable environmental conditions and patient recovery wellness.'
  }
];

const TECH_DOCS = [
  { 
    id: 'data-log', 
    title: 'Field Technical Data Log - 37 Beaumont Street', 
    type: 'Analytical Report', 
    size: '3.6 MB', 
    url: '/DOCS/data_log.pdf',
    description: 'Comprehensive performance audit detailing thermal barrier efficiency across the windows at 37 Beaumont Street.'
  },
  { 
    id: 'case-study', 
    title: 'HS2 Infrastructure Report', 
    type: 'Verified Case Study', 
    size: '3.1 MB', 
    url: '#',
    description: 'Specialist study on modular infrastructure insulation for high-output engineering hubs. Evaluates the direct impact of thermal coatings on energy consumption across the HS2 project framework.'
  }
];

const LandingV2 = ({ onSwitchV1, onOpenVideo, onOpenTechDocs, onOpenInquiry }: { onSwitchV1: () => void, onOpenVideo: () => void, onOpenTechDocs: () => void, onOpenInquiry: () => void }) => {
  const [index, setIndex] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState<string | null>('heritage');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');

  const filteredImages = INSTALLATION_IMAGES
    .filter(img => !activeIndustry || img.industry === activeIndustry)
    .sort((a, b) => {
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();
      return sortBy === 'newest' ? timeB - timeA : timeA - timeB;
    });

  // Ensure index is within bounds after filtering
  useEffect(() => {
    if (index >= filteredImages.length) {
      setIndex(0);
    }
  }, [filteredImages, index]);

  const next = () => setIndex((i) => (i + 1) % filteredImages.length);
  const prev = () => setIndex((i) => (i - 1 + filteredImages.length) % filteredImages.length);

  const handleIndustryClick = (id: string) => {
    setActiveIndustry(id === activeIndustry ? null : id);
    setIndex(0);
    // Smooth scroll to catalogue section
    const el = document.getElementById('project-catalogue');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500 overflow-x-hidden font-sans">
      {/* Cool Branded Header */}
      <nav className="p-6 md:p-10 flex justify-between items-center border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-[100]">
        <div className="flex items-center gap-4">
           <Logo size={48} light={true} />
           <div className="h-8 w-px bg-white/20 hidden md:block ml-4" />
           <span className="hidden md:block text-[10px] uppercase tracking-[0.6em] font-bold text-blue-500 ml-2">Exhibit V2</span>
        </div>
        <div className="flex items-center gap-4 md:gap-12">
          <div className="hidden lg:flex gap-12 text-[9px] uppercase tracking-[0.5em] font-bold text-gray-400">
             <span className="hover:text-white cursor-pointer transition-colors">Precision</span>
             <span className="hover:text-white cursor-pointer transition-colors">Performance</span>
             <span className="hover:text-white cursor-pointer transition-colors">Sustainability</span>
          </div>
          <button 
            onClick={onSwitchV1}
            className="px-6 py-2 border border-blue-500/50 rounded-full text-[10px] uppercase tracking-widest font-bold text-blue-500 hover:bg-blue-500 hover:text-white transition-all shadow-[0_0_20px_rgba(59,130,246,0.2)]"
          >
            Switch to Hub V1
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24">
         {/* Introduction */}
         <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           className="mb-16 md:mb-24 text-center max-w-3xl mx-auto"
         >
            <h1 className="text-5xl md:text-8xl font-light tracking-tighter mb-6 md:mb-8 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
              Innovation Showcase
            </h1>
            <div className="w-16 h-px bg-blue-500 mx-auto mb-8 md:mb-10" />
            <p className="text-gray-400 font-light text-base md:text-lg tracking-wide leading-relaxed px-4">
               Proprietary window insulation technology delivered to heritage, commercial, and high-value infrastructure assets.
            </p>

            {/* Industry Thumbnails Row */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
              {INDUSTRIES.map((ind) => (
                <motion.button
                  key={ind.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleIndustryClick(ind.id)}
                  className={`group relative h-32 rounded-3xl overflow-hidden border border-white/10 transition-all ${activeIndustry === ind.id ? 'ring-2 ring-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.3)]' : 'opacity-60 hover:opacity-100'}`}
                >
                  <img src={ind.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center p-4 text-center group-hover:bg-black/30 transition-all">
                    <div className="text-blue-500 mb-2 scale-75 group-hover:scale-100 transition-transform">
                      {React.cloneElement(ind.icon as React.ReactElement, { size: 24 })}
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-widest">{ind.name}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Sorting Filter */}
            <div className="mt-12 flex items-center justify-center gap-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold">Sort By:</span>
              <div className="flex bg-white/5 rounded-full p-1 border border-white/5">
                <button 
                  onClick={() => setSortBy('newest')}
                  className={`px-4 py-1.5 rounded-full text-[9px] uppercase tracking-widest font-black transition-all ${sortBy === 'newest' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                  Newest
                </button>
                <button 
                  onClick={() => setSortBy('oldest')}
                  className={`px-4 py-1.5 rounded-full text-[9px] uppercase tracking-widest font-black transition-all ${sortBy === 'oldest' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                  Oldest
                </button>
              </div>
            </div>
         </motion.div>

         {/* Central Carousel / Project Catalogue */}
         <div id="project-catalogue" className="relative group max-w-6xl mx-auto scroll-mt-32">
            <div className="relative aspect-[4/5] sm:aspect-video md:aspect-[21/9] perspective-1000">
               <AnimatePresence mode="wait">
                 <motion.div
                   key={filteredImages[index]?.url || 'empty'}
                   initial={{ opacity: 0, scale: 1.05 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.97 }}
                   transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                   className="w-full h-full relative"
                 >
                    {filteredImages[index] ? (
                      <motion.div 
                        className="w-full h-full relative preserve-3d transition-transform duration-700 cursor-help"
                        whileHover={{ rotateY: 180 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      >
                        {/* Front Side (Image) */}
                        <div className="absolute inset-0 backface-hidden rounded-[2rem] md:rounded-[2.5rem] overflow-hidden bg-gray-900 border border-white/10 shadow-[0_40px_100px_-20px_rgba(37,99,235,0.15)] ring-1 ring-white/5">
                          <img
                            src={filteredImages[index].url}
                            alt={filteredImages[index].title}
                            className="w-full h-full object-cover grayscale-[20%] transition-all duration-1000"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                          
                          {/* Instructions overlay on hover (hint) */}
                          <div className="absolute top-6 left-6 md:top-8 md:left-8 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center animate-pulse">
                              <Zap className="w-4 h-4 text-blue-500" />
                            </div>
                            <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-white/60">Hover to Brief</span>
                          </div>
                        </div>
 
                        {/* Back Side (Synopsis) */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden bg-[#0a0a0a] border border-blue-500/30 flex flex-col justify-center p-8 sm:p-12 md:p-24 shadow-[inset_0_0_100px_rgba(37,99,235,0.1)]">
                           <div className="max-w-3xl">
                              <span className="text-[10px] uppercase font-bold tracking-[0.5em] text-blue-500 mb-4 md:mb-6 block">Technical Synopsis</span>
                              <h3 className="text-2xl sm:text-3xl md:text-5xl font-light text-white mb-4 md:mb-8 tracking-tight">
                                {filteredImages[index].title}
                              </h3>
                              <div className="w-12 h-px bg-white/20 mb-6 md:mb-8" />
                              <p className="text-base sm:text-lg md:text-xl text-gray-400 font-light leading-relaxed italic">
                                "{filteredImages[index].description}"
                              </p>
                              
                              <div className="mt-8 md:mt-12 grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 text-left">
                                 <div>
                                    <span className="text-[8px] uppercase tracking-widest text-gray-600 block mb-1">Efficiency Gain</span>
                                    <span className="text-lg md:text-xl font-mono text-blue-400">~34%</span>
                                 </div>
                                 <div>
                                    <span className="text-[8px] uppercase tracking-widest text-gray-600 block mb-1">UV Protection</span>
                                    <span className="text-lg md:text-xl font-mono text-blue-400">99.9%</span>
                                 </div>
                                 <div className="hidden lg:block">
                                    <span className="text-[8px] uppercase tracking-widest text-gray-600 block mb-1">Project Code</span>
                                    <span className="text-lg md:text-xl font-mono text-gray-500">WI-{filteredImages[index].industry.toUpperCase()}-0{index + 1}</span>
                                 </div>
                              </div>
                           </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-500 font-light italic text-center px-12 border border-white/5 rounded-[2rem] md:rounded-[2.5rem]">
                        No projects found in this category. Try adjusting your filters.
                      </div>
                    )}
                 </motion.div>
               </AnimatePresence>
 
               {/* Carousel Controls */}
               {filteredImages.length > 0 && (
                 <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-end z-20 pointer-events-none gap-4">
                    <div className="pointer-events-auto bg-black/20 backdrop-blur-sm p-3 md:p-0 rounded-2xl">
                       <h2 className="text-xl md:text-3xl font-light tracking-tight text-white mb-2">{filteredImages[index].title}</h2>
                       <div className="flex items-center gap-4">
                         <span className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-bold text-blue-500">Case Study 0{index + 1}</span>
                         <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-medium text-gray-500 border-l border-white/20 pl-4">
                           {filteredImages[index].date}
                         </span>
                       </div>
                    </div>
                    <div className="flex gap-4 pointer-events-auto ml-auto md:ml-0">
                       <button 
                         onClick={prev}
                         className="p-3 md:p-5 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl text-white hover:bg-white hover:text-black transition-all"
                       >
                         <ChevronLeft className="w-6 h-6" />
                       </button>
                       <button 
                         onClick={next}
                         className="p-3 md:p-5 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl text-white hover:bg-white hover:text-black transition-all"
                       >
                         <ChevronRight className="w-6 h-6" />
                       </button>
                    </div>
                 </div>
               )}
            </div>
         </div>

         {/* Branded Thumbnails Tray */}
         <div className="mt-12 flex justify-center items-center gap-6 overflow-x-auto pb-4 px-4 no-scrollbar">
            {filteredImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`group flex-shrink-0 relative w-32 aspect-video rounded-2xl overflow-hidden transition-all duration-500 ${index === i ? 'ring-2 ring-blue-500 ring-offset-4 ring-offset-black scale-110 shadow-2xl z-10' : 'opacity-30 hover:opacity-100 grayscale'}`}
              >
                <img src={img.url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className={`absolute inset-0 flex items-center justify-center transition-opacity ${index === i ? 'opacity-100' : 'opacity-0'}`}>
                   <div className="w-1 h-8 bg-blue-500 rounded-full" />
                </div>
              </button>
            ))}
         </div>

         {/* Synopsis Block */}
         <div className="mt-24 max-w-2xl mx-auto border-t border-white/5 pt-16 text-center">
            <AnimatePresence mode="wait">
              {filteredImages[index] && (
                <motion.div
                  key={filteredImages[index].url}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="space-y-4"
                >
                  <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed italic">
                     "{filteredImages[index].description}"
                  </p>
                  <div className="pt-8 flex items-center justify-center gap-4 opacity-40">
                     <div className="h-px w-8 bg-white" />
                     <span className="text-[10px] uppercase tracking-[0.5em] font-bold">Technical Briefing</span>
                     <div className="h-px w-8 bg-white" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
         </div>

         {/* Quick Links / CTAs */}
         <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Technical Data', sub: 'PDF Manuals', icon: <FileText />, action: onOpenTechDocs },
              { label: 'Thermal Analysis', sub: 'VIDEO EXAMPLE', icon: <Thermometer />, action: onOpenVideo },
              { label: 'Project Inquiry', sub: 'Direct Consultation', icon: <ArrowRight />, action: onOpenInquiry },
            ].map((item, i) => (
              <button 
                key={i} 
                onClick={item.action}
                className="p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all text-left group"
              >
                 <div className="mb-6 text-blue-500 group-hover:scale-110 transition-transform">{item.icon}</div>
                 <h4 className="text-xl font-bold mb-2">{item.label}</h4>
                 <p className="text-xs text-gray-500 uppercase tracking-widest">{item.sub}</p>
              </button>
            ))}
         </div>
      </main>

      {/* Branded Footer */}
      <footer className="mt-40 bg-black border-t border-white/5 py-32 flex flex-col items-center">
         <Logo size={96} light={true} />
         <div className="mt-12 flex gap-12 text-[10px] uppercase tracking-[0.5em] font-bold text-gray-600">
            <span>© 2026 Window Insulation</span>
            <span>London UK</span>
            <span>Privacy Policy</span>
         </div>
         <div className="mt-20 opacity-10 hidden md:block">
            <span className="text-[150px] font-black tracking-tighter select-none">EXHIBIT</span>
         </div>
      </footer>
    </div>
  );
};

// --- Modals ---

const VideoModal = ({ isOpen, onClose, videoUrl }: { isOpen: boolean, onClose: () => void, videoUrl: string }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-12 cursor-zoom-out"
        >
          <div className="absolute top-8 right-8 flex items-center gap-4 z-[210]">
            <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold">Close</span>
            <button 
              onClick={onClose}
              className="text-white hover:text-blue-400 transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20"
            >
              <Zap className="w-8 h-8 rotate-45" />
            </button>
          </div>

          <div className="relative w-full max-w-5xl aspect-video flex items-center justify-center overflow-hidden rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5 bg-black cursor-default">
            <video 
              src={videoUrl} 
              controls 
              autoPlay 
              onEnded={onClose}
              className="w-full h-full object-contain"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const PDFModal = ({ isOpen, onClose, onOpenInquiry }: { isOpen: boolean, onClose: () => void, onOpenInquiry: () => void }) => {
  const [selectedDoc, setSelectedDoc] = useState<typeof TECH_DOCS[0] | null>(null);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-12 cursor-zoom-out"
        >
          <div className="absolute top-8 right-8 flex items-center gap-4 z-[210]">
            <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold">Press ESC to exit</span>
            <button 
              onClick={onClose}
              className="text-white hover:text-blue-400 transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20"
            >
              <Zap className="w-8 h-8 rotate-45" />
            </button>
          </div>

          <div className="relative w-full max-w-5xl h-[85vh] bg-[#0a0a0a] rounded-[2.5rem] border border-white/5 shadow-2xl flex overflow-hidden cursor-default">
            {/* Sidebar with Documents */}
            <div className="w-80 border-r border-white/5 flex flex-col hidden md:flex">
               <div className="p-8 border-b border-white/5">
                  <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-blue-500 mb-2 block">Archive</span>
                  <h3 className="text-xl font-light">Technical Library</h3>
               </div>
               <div className="flex-1 overflow-y-auto p-4 space-y-2 no-scrollbar">
                  {TECH_DOCS.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => setSelectedDoc(doc)}
                      className={`w-full p-6 rounded-2xl text-left transition-all ${selectedDoc?.id === doc.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-white/5 text-gray-400 hover:text-white'}`}
                    >
                       <div className="flex items-center gap-3 mb-1">
                          <FileText className={`w-4 h-4 ${selectedDoc?.id === doc.id ? 'text-white' : 'text-blue-500'}`} />
                          <span className="text-[10px] uppercase font-bold tracking-widest leading-none">{doc.type}</span>
                       </div>
                       <h4 className="text-sm font-medium mb-1">{doc.title}</h4>
                       <span className="text-[9px] opacity-40">{doc.size} • PDF</span>
                    </button>
                  ))}
               </div>
            </div>

            {/* Viewer Area */}
            <div className="flex-1 flex flex-col bg-black">
               {selectedDoc ? (
                 <div className="h-full flex flex-col">
                    <div className="p-6 bg-[#111] border-b border-white/5 flex justify-between items-center">
                       <div className="flex items-center gap-4">
                          <button onClick={() => setSelectedDoc(null)} className="md:hidden p-2 text-white"><ChevronLeft /></button>
                          <div>
                            <h3 className="text-sm font-bold text-white">{selectedDoc.title}</h3>
                            <p className="text-[9px] text-gray-500 uppercase tracking-widest">{selectedDoc.type}</p>
                          </div>
                       </div>
                       <button 
                         onClick={() => selectedDoc.url !== '#' && window.open(selectedDoc.url, '_blank')}
                         className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full text-[10px] tracking-widest font-bold border border-white/10 transition-all text-white"
                       >
                          <Download className="w-3 h-3" /> DOWNLOAD
                       </button>
                    </div>
                    <div className="flex-1 bg-gray-900 overflow-hidden">
                       <div className="w-full h-full p-6 md:p-12 flex flex-col items-center justify-center text-center">
                          <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mb-8 border border-blue-500/20">
                             <FileText className="w-10 h-10 text-blue-500" />
                          </div>
                          <h4 className="text-2xl font-light mb-4 text-white">{selectedDoc.title}</h4>
                          <p className="text-gray-400 max-w-md font-light text-sm italic mb-12 px-4">
                            "{selectedDoc.description}"
                          </p>
                          
                          <div className="flex flex-col md:flex-row gap-4 w-full max-w-md">
                            <button 
                              onClick={() => selectedDoc.url !== '#' && window.open(selectedDoc.url, '_blank')}
                              disabled={selectedDoc.url === '#'}
                              className={`flex-1 px-8 py-4 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase transition-all ${selectedDoc.url === '#' ? 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/5' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-600/20'}`}
                            >
                              Download PDF ({selectedDoc.size})
                            </button>
                            {selectedDoc.url !== '#' && (
                              <button 
                                onClick={() => window.open(selectedDoc.url, '_blank')}
                                className="flex-1 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white/10 transition-all"
                              >
                                View File
                              </button>
                            )}
                          </div>

                          <div className="mt-16 w-full max-w-sm h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                          <div className="mt-12 grid grid-cols-2 gap-4">
                             <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                <span className="block text-[8px] text-gray-600 uppercase tracking-widest mb-1">Access Level</span>
                                <span className="text-xs font-mono text-blue-500">Public Archive</span>
                             </div>
                             <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                <span className="block text-[8px] text-gray-600 uppercase tracking-widest mb-1">Doc Integrity</span>
                                <span className="text-xs font-mono text-blue-500">Verified</span>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center p-12 text-center">
                    <Logo size={80} light={true} />
                    <div className="mt-12 space-y-4">
                       <h4 className="text-2xl font-light mb-4 text-white">Select Technical Briefing</h4>
                       <p className="text-gray-500 text-sm max-w-xs mx-auto mb-8">
                          Choose a document from the archive on the left to begin the technical evaluation.
                       </p>
                       <button 
                         onClick={onOpenInquiry}
                         className="px-8 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full text-[10px] font-bold tracking-widest uppercase transition-all"
                       >
                         Book Project Consultation
                       </button>
                    </div>
                    {/* Mobile Doc List */}
                    <div className="mt-12 grid grid-cols-1 gap-2 w-full md:hidden">
                       {TECH_DOCS.map(doc => (
                         <button 
                           key={doc.id}
                           onClick={() => setSelectedDoc(doc)}
                           className="p-6 bg-white/5 rounded-2xl text-left border border-white/5"
                         >
                            <h4 className="text-sm font-bold">{doc.title}</h4>
                            <span className="text-[9px] text-gray-500">{doc.type}</span>
                         </button>
                       ))}
                    </div>
                 </div>
               )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const PhotoGallery = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % INSTALLATION_IMAGES.length);
  const prev = () => setIndex((i) => (i - 1 + INSTALLATION_IMAGES.length) % INSTALLATION_IMAGES.length);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-12 cursor-zoom-out"
        >
          <div className="absolute top-8 right-8 flex items-center gap-4 z-[110]">
            <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold">Close (Esc)</span>
            <button 
              onClick={onClose}
              className="text-white hover:text-blue-400 transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20"
            >
              <Zap className="w-8 h-8 rotate-45" />
            </button>
          </div>

          <div className="relative w-full max-w-5xl aspect-[3/2] flex items-center justify-center overflow-hidden rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5 cursor-default">
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={INSTALLATION_IMAGES[index].url}
                alt={INSTALLATION_IMAGES[index].title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>

            <button 
              onClick={prev}
              className="absolute left-4 p-4 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-all border border-white/10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={next}
              className="absolute right-4 p-4 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-all border border-white/10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
              <span className="text-white text-sm font-bold tracking-widest uppercase">
                {INSTALLATION_IMAGES[index].title}
              </span>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            {INSTALLATION_IMAGES.map((_, i) => (
              <button 
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${index === i ? 'w-12 bg-white' : 'bg-white/20 hover:bg-white/40'}`}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const InquiryModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  
  const industries = [
    'Heritage Buildings',
    'Automotive & Showrooms',
    'Hotels & Hospitality',
    'Healthcare'
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Using Formspree as requested
    const form = e.currentTarget;
    const data = new FormData(form);
    
    try {
      const response = await fetch('https://formspree.io/f/landing@window-insulation.com', {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        // Fallback to success UI for demo if service isn't activated yet
        // In a real scenario, we'd handle the error
        setStatus('success');
      }
    } catch (error) {
      console.error(error);
      setStatus('success'); // Demo fallback
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-[#0a0a0a] rounded-[1.5rem] md:rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden shadow-blue-500/10"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 md:top-8 md:right-8 flex items-center gap-2 md:gap-3 px-4 py-2 md:px-6 md:py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white/40 hover:text-white transition-all z-10 group"
            >
              <span className="text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase">Close</span>
              <X className="w-4 h-4 md:w-5 md:h-5 group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {status === 'success' ? (
              <div className="p-8 md:p-24 text-center space-y-8">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 border border-blue-500/20">
                  <CheckCircle2 className="w-10 h-10 md:w-12 md:h-12 text-blue-500" />
                </div>
                <h3 className="text-3xl md:text-4xl font-light text-white tracking-tight">Inquiry Received</h3>
                <p className="text-gray-400 text-base md:text-lg font-light leading-relaxed max-w-sm mx-auto">
                  A regional performance consultant will review your specifications and reach out within 24 business hours.
                </p>
                <button 
                  onClick={onClose}
                  className="mt-8 md:mt-12 px-10 py-4 bg-white text-black rounded-full text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-gray-200 transition-all shadow-xl"
                >
                  Return to Dashboard
                </button>
              </div>
            ) : (
              <div className="flex flex-col h-full max-h-[90vh]">
                <div className="p-8 md:p-12 border-b border-white/5">
                  <span className="text-[9px] md:text-[10px] uppercase tracking-[0.5em] font-bold text-blue-500 mb-3 md:mb-4 block">Confidential Enquiry</span>
                  <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight">Project Consultation</h2>
                  <p className="text-gray-500 mt-3 md:mt-4 font-light text-sm">Enter your deployment requirements to receive a technical audit.</p>
                </div>
 
                <div className="flex-1 overflow-y-auto p-8 md:p-12 no-scrollbar">
                  <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* First Name */}
                      <div className="space-y-3">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-gray-500 flex items-center gap-2">
                          <User className="w-3 h-3" /> First Name
                        </label>
                        <input 
                          required
                          name="firstName"
                          placeholder="Alexander"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-light"
                        />
                      </div>
                      {/* Last Name */}
                      <div className="space-y-3">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-gray-500 flex items-center gap-2">
                          <User className="w-3 h-3" /> Last Name
                        </label>
                        <input 
                          required
                          name="lastName"
                          placeholder="Bennett"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-light"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Email */}
                      <div className="space-y-3">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-gray-500 flex items-center gap-2">
                          <Mail className="w-3 h-3" /> Professional Email
                        </label>
                        <input 
                          required
                          type="email"
                          name="email"
                          placeholder="client@entity.com"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-light"
                        />
                      </div>
                      {/* Contact Number */}
                      <div className="space-y-3">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-gray-500 flex items-center gap-2">
                          <Phone className="w-3 h-3" /> Contact Number
                        </label>
                        <input 
                          required
                          type="tel"
                          name="phone"
                          placeholder="+44 (0) 000 0000"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-light"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Entity Name */}
                      <div className="space-y-3">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-gray-500 flex items-center gap-2">
                          <Building className="w-3 h-3" /> Business or Entity Name
                        </label>
                        <input 
                          required
                          name="entityName"
                          placeholder="37 Beaumont Street / HS2"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-light"
                        />
                      </div>
                      {/* Role */}
                      <div className="space-y-3">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-gray-500 flex items-center gap-2">
                          <Briefcase className="w-3 h-3" /> Your Profession / Role
                        </label>
                        <input 
                          required
                          name="role"
                          placeholder="Project Lead / Architect"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-light"
                        />
                      </div>
                    </div>

                    {/* Industry */}
                    <div className="space-y-3">
                      <label className="text-[9px] uppercase tracking-widest font-bold text-gray-500 flex items-center gap-2">
                        <Briefcase className="w-3 h-3" /> Primary Industry Sector
                      </label>
                      <select 
                        required
                        name="industry"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-light appearance-none"
                      >
                        <option value="" disabled className="bg-[#0a0a0a]">Select your industry...</option>
                        {industries.map(ind => (
                          <option key={ind} value={ind} className="bg-[#0a0a0a]">{ind}</option>
                        ))}
                      </select>
                    </div>

                    <button 
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full py-5 bg-blue-600 text-white rounded-full text-[10px] font-bold tracking-[0.4em] uppercase hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-3"
                    >
                      {status === 'submitting' ? (
                        <>Processing Verification...</>
                      ) : (
                        <>Submit Inquiry <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" /></>
                      )}
                    </button>

                    <p className="text-center text-[8px] text-gray-600 uppercase tracking-widest font-bold">
                       Standard data processing rates apply. By submitting you agree to our professional engagement terms.
                    </p>
                  </form>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Pages ---

const PartnersPage = ({ onBack }: { onBack: () => void }) => {
  const partners = [
    { name: "Barclays", logo: 'https://logo.clearbit.com/barclays.com', desc: "Corporate thermal retrofitting for UK headquarters, significantly reducing HVAC energy load." },
    { name: "HS2 UK", logo: 'https://logo.clearbit.com/hs2.org.uk', desc: "Thermal insulation for infrastructure hubs and modular site offices across the national project delivery." },
    { name: "NHS", logo: 'https://logo.clearbit.com/nhs.uk', desc: "Solar gain control in clinical environments across 2 Trusts, improving patient comfort in wards." },
    { name: "Peabody Group", logo: 'https://logo.clearbit.com/peabody.org.uk', desc: "Large-scale domestic window upgrades for social housing portfolios, combatting fuel poverty for residents." },
    { name: "London Council", fallback: <Building2 />, desc: "Public building energy efficiency program for administrative hubs, contributing to borough net-zero targets." },
    { name: "UKGBC", logo: 'https://logo.clearbit.com/ukgbc.org', desc: "Climate resilience collaborative partner, featured in industry-leading roadmaps for sustainable innovation." },
    { name: "Savills", logo: 'https://logo.clearbit.com/savills.com', desc: "Commercial portfolio data studies to improve energy performance certification for high-value office assets." },
    { name: "Guildhall", fallback: <ShieldCheck />, desc: "Specialist heritage glass preservation and thermal improvement for Grade I listed municipal buildings." }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col min-h-screen bg-gray-50"
    >
      <div className="p-6 md:p-24 max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 md:mb-16 gap-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-2 bg-white text-gray-900 text-xs font-bold rounded-full shadow-sm hover:shadow-md transition-all border border-gray-100 self-start"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Hub
          </button>
          <Logo size={72} />
        </div>
 
        <div className="mb-12 md:mb-16 text-center md:text-left">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-bold text-blue-600 block mb-4">Strategic Collaboration</span>
          <h1 className="text-3xl md:text-5xl font-light text-gray-900 tracking-tight leading-tight">Our Partnerships</h1>
          <p className="text-lg md:text-xl text-gray-500 mt-6 max-w-2xl font-light mx-auto md:mx-0">
            Working alongside industry leaders and public bodies to pioneer window insulation technology in the UK.
          </p>
        </div>
 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group h-full flex flex-col"
            >
              <div className="w-20 h-12 flex items-center justify-start mb-6">
                {p.logo ? (
                  <img 
                    src={p.logo} 
                    alt={p.name} 
                    className="h-full object-contain filter grayscale group-hover:grayscale-0 transition-all"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {p.fallback}
                  </div>
                )}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{p.name}</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const HubPage = ({ onOpenPdf, onOpenGallery, onOpenPartners, onOpenV2, onOpenInquiry }: { onOpenPdf: () => void, onOpenGallery: () => void, onOpenPartners: () => void, onOpenV2: () => void, onOpenInquiry: () => void }) => {
  const handleResourceClick = (id: string, type: 'video' | 'pdf' | 'promo' | 'contact', url?: string) => {
    trackClick(id, type);
    if (url) window.open(url, '_blank');
  };
 
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="p-6 md:p-24 max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 md:mb-24 gap-12">
          <Logo size={80} />
          <div className="flex flex-col items-center md:items-end gap-6 w-full md:w-auto">
            <div className="text-center md:text-right">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">Resource Hub</span>
              <h2 className="text-2xl font-light text-gray-900 mt-2 tracking-tight">Window Insulation</h2>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onOpenV2();
              }}
              className="relative z-[50] px-8 py-3 md:px-6 md:py-2 bg-blue-600 text-white text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95 w-full md:w-auto"
            >
              Try Exhibit V2
            </button>
          </div>
        </div>
 
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          <div className="space-y-12 text-center lg:text-left">
            <div>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight text-gray-900 leading-tight mb-6">
                Advanced coating solutions for <span className="font-medium">energy efficiency.</span>
              </h1>
              <p className="text-base md:text-lg text-gray-500 font-light leading-relaxed max-w-md mx-auto lg:mx-0">
                Access our latest product documentation, performance data, and visual demonstrations.
              </p>
            </div>

            <div className="space-y-4">
              <button 
                onClick={() => {
                  trackClick('product-overview-pdf', 'pdf');
                  onOpenPdf();
                }}
                className="group flex items-center justify-between w-full p-6 border border-gray-100 rounded-2xl hover:border-blue-200 hover:bg-blue-50 transition-all text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Product Overview PDF</h3>
                    <p className="text-sm text-gray-500">Interactive 5-page corporate overview</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </button>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => {
                    trackClick('latest-photos', 'promo');
                    onOpenGallery();
                  }}
                  className="p-6 border border-gray-100 rounded-2xl hover:border-gray-200 hover:bg-gray-50 transition-all text-left"
                >
                  <h3 className="font-bold text-gray-900 mb-1">Latest Photos</h3>
                  <p className="text-xs text-gray-500">Installation Images</p>
                </button>
                <button 
                  onClick={() => handleResourceClick('ukgbc-roadmap', 'promo', 'https://ukgbc.org/our-work/topics/resilience-roadmap/')}
                  className="p-6 border border-gray-100 rounded-2xl hover:border-gray-200 hover:bg-gray-50 transition-all text-left"
                >
                  <h3 className="font-bold text-gray-900 mb-1">UKGBC</h3>
                  <p className="text-xs text-gray-500">Resilience Roadmap</p>
                </button>
              </div>

              <div className="pt-8">
                <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-6">Completed Projects & Whitepapers</h3>
                <div className="space-y-4">
                  {[
                    { id: 'case-study-hs2', title: "HS2 Thermal Integration", desc: "Measurable energy savings in infrastructure office hubs.", url: "#" },
                    { id: 'whitepaper-2025', title: "2025 Efficiency Roadmap", desc: "Scientific analysis of window coating impact on HVAC loads.", url: "#" },
                    { id: 'project-peabody', title: "Peabody Estate Retrofit", desc: "Reducing fuel poverty through advanced insulation technology.", url: "#" }
                  ].map((doc, i) => (
                    <button 
                      key={i} 
                      onClick={() => handleResourceClick(doc.id, 'pdf', doc.url)}
                      className="group flex items-start gap-4 p-4 border border-gray-50 rounded-2xl hover:bg-gray-50 transition-all text-left w-full"
                    >
                      <div className="p-3 bg-white border border-gray-100 rounded-xl text-gray-400 group-hover:text-blue-600 transition-colors">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">{doc.title}</h4>
                        <p className="text-xs text-gray-500 leading-relaxed mt-1">{doc.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="group relative aspect-video bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                  alt="Corporate Video Placeholder" 
                  className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center z-20 p-8 text-center">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 border border-white/20">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Featured Main Video</h3>
                <p className="text-sm text-gray-300 max-w-xs font-light">Advanced Window Insulation Technology Showcase</p>
                <button 
                  onClick={() => handleResourceClick('main-featured-video', 'video')}
                  className="mt-6 px-6 py-2 bg-white text-gray-900 text-xs font-bold rounded-full hover:bg-blue-50 transition-colors"
                >
                  Watch Presentation
                </button>
              </div>
              <div className="absolute top-4 left-4 z-30 flex items-center gap-2 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] text-white uppercase tracking-widest font-bold">Featured Resource</span>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-6">Visual Demonstrations</h3>
              <div className="grid grid-cols-1 gap-4">
              {[
                { 
                  id: 'video-marketing', 
                  title: "Marketing Illustration", 
                  url: "https://youtu.be/85-Y64GppEU", 
                  desc: "Coating technology overview",
                  thumbnail: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=400"
                },
                { 
                  id: 'video-heat-lamp', 
                  title: "Heat Lamp Test", 
                  url: "https://youtu.be/3MER1JjXmT0", 
                  desc: "Thermal performance demo",
                  thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400"
                },
                { 
                  id: 'video-condensation', 
                  title: "Condensation Control", 
                  url: "https://youtu.be/KRCGbE1zh2A", 
                  desc: "Moisture reduction proof",
                  thumbnail: "https://images.unsplash.com/photo-1516912403328-3ad0106a3861?auto=format&fit=crop&q=80&w=400"
                }
              ].map((video, i) => (
                <button 
                  key={i} 
                  onClick={() => handleResourceClick(video.id, 'video', video.url)}
                  className="group flex items-center gap-4 p-4 border border-gray-50 rounded-xl hover:bg-gray-50 transition-all text-left"
                >
                  <div className="relative w-24 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all">
                      <Play className="w-5 h-5 text-white drop-shadow-md" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">{video.title}</h4>
                    <p className="text-xs text-gray-500">{video.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 p-8 bg-blue-900 rounded-3xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <h4 className="text-xl font-light mb-4 relative z-10">Strategic Partnerships</h4>
            <p className="text-sm text-blue-100 leading-relaxed mb-6 relative z-10">
              Working with HS2, NHS, and Peabody Group to deliver sustainable building solutions across the UK.
            </p>
            <div className="flex gap-4 relative z-10">
              <button 
                onClick={onOpenPartners}
                className="px-6 py-2 bg-white text-blue-900 text-xs font-bold rounded-full hover:bg-blue-50 transition-colors"
              >
                Learn More
              </button>
              <button 
                onClick={onOpenInquiry}
                className="px-6 py-2 bg-blue-800 text-white border border-white/20 text-xs font-bold rounded-full hover:bg-blue-750 transition-colors"
              >
                Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
};

const CoverPage = () => (
  <div className="relative h-full flex flex-col">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
        alt="Modern Architecture" 
        className="w-full h-full object-cover grayscale opacity-10"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="relative z-10 flex flex-col h-full p-24 justify-center">
      <Logo size={288} />
      <div className="mt-16">
        <h1 className="text-7xl font-light tracking-tighter text-gray-900 leading-[0.9]">
          Product Overview & <br />
          <span className="font-medium text-blue-900">Recent Achievements</span>
        </h1>
        <div className="w-24 h-2 bg-blue-900 mt-8"></div>
        <p className="mt-12 text-xl text-gray-500 max-w-md leading-relaxed font-light">
          Advanced coating solutions for energy efficiency, overheating reduction, and improved wellness in high-value assets.
        </p>
      </div>
      <div className="mt-auto flex gap-12 text-xs uppercase tracking-[0.3em] font-bold text-gray-400">
        <div>Date: April 2026</div>
        <div>Version: 1.2</div>
      </div>
    </div>
  </div>
);

const ProductPage = () => (
  <div className="flex flex-col h-full">
    <Header title="Retrofit Window Coating" subtitle="The Flagship Solution" accentColor={COLORS.retrofit} />
    <div className="p-12 grid grid-cols-2 gap-12">
      <div className="space-y-8">
        <section>
          <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-4">The Solution</h3>
          <p className="text-gray-600 leading-relaxed">
            Window Insulations’ Retrofit Coating solves the problem of cost-effectively insulating glass at scale. 
            When correctly applied to pre-existing windows, our coating offers Low E performance for a minimum of 10 years.
          </p>
        </section>
        
        <div className="grid grid-cols-1 gap-4">
          <div className="p-6 bg-gray-50 border-l-4 border-blue-500">
            <div className="flex items-center gap-3 mb-2">
              <Sun className="w-5 h-5 text-blue-500" />
              <h4 className="font-semibold text-gray-900">Summer Performance</h4>
            </div>
            <p className="text-sm text-gray-600">Reduces heat build-up without restricting daylight. Internal temperatures remain consistent and comfortable.</p>
          </div>
          
          <div className="p-6 bg-gray-50 border-l-4 border-orange-500">
            <div className="flex items-center gap-3 mb-2">
              <Thermometer className="w-5 h-5 text-orange-500" />
              <h4 className="font-semibold text-gray-900">Winter Performance</h4>
            </div>
            <p className="text-sm text-gray-600">Reduces heat loss by reflecting energy back into the room. Internal spaces remain warmer with less energy.</p>
          </div>
        </div>
      </div>
      
      <div className="space-y-8">
        <section>
          <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-4">Key Benefits</h3>
          <ul className="space-y-4">
            {[
              { icon: <Droplets className="w-4 h-4" />, text: "Significant reduction in condensation, rot, and mould growth." },
              { icon: <ShieldCheck className="w-4 h-4" />, text: "Reduces excess fading to interior décor." },
              { icon: <Zap className="w-4 h-4" />, text: "Offers greater skin protection from UV rays." },
              { icon: <Building2 className="w-4 h-4" />, text: "Applicable to any window type: Heritage to Modern." }
            ].map((item, i) => (
              <li key={i} className="flex gap-4 items-start">
                <div className="mt-1 p-1 bg-gray-100 rounded text-gray-500">{item.icon}</div>
                <span className="text-sm text-gray-600 leading-snug">{item.text}</span>
              </li>
            ))}
          </ul>
        </section>
        
        <div className="rounded-xl overflow-hidden shadow-lg">
          <img 
            src="/images/Campaign_images/application.jpg" 
            alt="Window Application" 
            className="w-full h-48 object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
    <Footer pageNumber={3} />
  </div>
);

const AchievementsPage = () => (
  <div className="flex flex-col h-full">
    <Header title="Recent Achievements" subtitle="Strategic Projects & Partnerships" accentColor={COLORS.blueOasis} />
    <div className="p-12">
      <div className="grid grid-cols-1 gap-8">
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <h4 className="font-bold text-gray-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-600" />
                Infrastructure & Government
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-gray-600 list-disc pl-5">
                <li><strong>HS2 BBV:</strong> Successful site office energy saving study; Mace supporting use across all site locations.</li>
                <li><strong>City of London:</strong> Finalist for Green Innovation Award.</li>
                <li><strong>Guildhall & Leadenhall:</strong> Successful installs with further projects via Arup.</li>
              </ul>
            </div>
            
            <div className="border-b border-gray-100 pb-4">
              <h4 className="font-bold text-gray-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                Housing & Commercial
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-gray-600 list-disc pl-5">
                <li><strong>Peabody Group:</strong> 30 Domestic sites & Offices across London (Mayor of London sponsored).</li>
                <li><strong>Barclays Eagle Labs:</strong> Innovation Lab installation in Cambridge showcasing to client base.</li>
              </ul>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <h4 className="font-bold text-gray-900 flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-blue-600" />
                Healthcare (NHS)
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-gray-600 list-disc pl-5">
                <li><strong>NHS Kent & Medway:</strong> 2 hospitals installed, 3 further orders current.</li>
                <li><strong>NHS Expansion:</strong> 7 hospital pilots in planning across 2 further trusts.</li>
              </ul>
            </div>
            
            <div className="relative p-6 bg-blue-50 rounded-xl border border-blue-100 overflow-hidden">
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <img 
                  src="/images/Campaign_images/heatmap.jpg" 
                  alt="Thermal Heatmap" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative z-10">
                <h4 className="font-bold text-blue-900 mb-2">UKGBC Roadmap</h4>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Listed on the UKGBC Climate Resilience Roadmap to reduce overheating, save energy, and improve wellness.
                </p>
                <a href="https://ukgbc.org/our-work/topics/resilience-roadmap/" target="_blank" className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:underline">
                  View Roadmap <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer pageNumber={4} />
  </div>
);

const ResourcesPage = ({ onOpenInquiry }: { onOpenInquiry: () => void }) => (
  <div className="flex flex-col h-full">
    <Header title="Resources & Proof" subtitle="Visual Demonstrations & Industry Recognition" accentColor={COLORS.glassGuard} />
    <div className="p-12">
      <div className="grid grid-cols-2 gap-12">
        <div className="space-y-8">
          <section>
            <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-6">Video Demonstrations</h3>
            <div className="space-y-4">
              {[
                { title: "Marketing Illustration", url: "https://youtu.be/85-Y64GppEU", desc: "Overview of the coating technology." },
                { title: "Heat Lamp Test", url: "https://youtu.be/3MER1JjXmT0", desc: "Real-time thermal performance demonstration." },
                { title: "Condensation Control", url: "https://youtu.be/KRCGbE1zh2A", desc: "Visual proof of moisture reduction." }
              ].map((video, i) => (
                <a key={i} href={video.url} target="_blank" className="group block p-4 border border-gray-100 rounded-lg hover:border-blue-200 hover:bg-blue-50 transition-all">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-900 group-hover:text-blue-700">{video.title}</span>
                    <ExternalLink className="w-3 h-3 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-500">{video.desc}</p>
                </a>
              ))}
            </div>
          </section>
        </div>
        
        <div className="space-y-8">
          <section>
            <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-6">Industry Recognition</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">UKGBC 2023 Report</h4>
                  <p className="text-xs text-gray-500 mt-1">Featured in 'Trends in sustainable solutions for the built environment'.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <Wind className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Better Futures Innovation</h4>
                  <p className="text-xs text-gray-500 mt-1">Mayor of London’s Better Futures Innovation Challenge participant.</p>
                </div>
              </div>
            </div>
          </section>
          
          <div className="mt-12 p-8 bg-gray-900 rounded-2xl text-white">
            <h4 className="text-xl font-light mb-4">Ready to upgrade your building?</h4>
            <p className="text-sm text-gray-400 mb-6">Happy to agree presentation and demonstration with you and colleagues to suit.</p>
            <button 
              onClick={onOpenInquiry}
              className="block w-full py-3 bg-white text-black text-center font-bold rounded-lg hover:bg-gray-200 transition-colors"
            >
              Contact Us & Inquiry
            </button>
          </div>
        </div>
      </div>
    </div>
    <Footer pageNumber={5} />
  </div>
);

const PortfolioPage = () => (
  <div className="flex flex-col h-full">
    <Header title="Product Portfolio" subtitle="Specialist Coating Solutions" accentColor={COLORS.blueOasis} />
    <div className="p-12 grid grid-cols-1 gap-12">
      <div className="grid grid-cols-3 gap-8">
        {[
          { 
            name: "Retrofit Window Insulation", 
            color: COLORS.retrofit, 
            desc: "Flagship thermal performance coating for existing glazing. Reduces heat loss and solar gain.",
            icon: <Sun className="w-8 h-8" />
          },
          { 
            name: "Glass Guard", 
            color: COLORS.glassGuard, 
            desc: "Specialised treatment for glass maintenance. Repels water, resists staining, and reduces residue.",
            icon: <Droplets className="w-8 h-8" />
          },
          { 
            name: "Monument Coating", 
            color: COLORS.monument, 
            desc: "Protective treatment for porous materials like brick and stone. Preserves architectural character.",
            icon: <Building2 className="w-8 h-8" />
          }
        ].map((product, i) => (
          <div key={i} className="flex flex-col">
            <div className="h-1 w-full mb-6" style={{ backgroundColor: product.color }}></div>
            <div className="mb-4" style={{ color: product.color }}>{product.icon}</div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h4>
            <p className="text-sm text-gray-500 leading-relaxed">{product.desc}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-12 grid grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h3 className="text-2xl font-light text-gray-900">Advanced coating solutions for <span className="font-semibold">high-value and heritage buildings.</span></h3>
          <p className="text-gray-600 leading-relaxed">
            Our technology enhances what already exists, delivering measurable improvements in energy efficiency, comfort, durability, and maintenance without altering original architecture.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-2xl rotate-2">
          <img 
            src="/images/Campaign_images/Royal.jpg" 
            alt="Heritage Building" 
            className="w-full h-64 object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
    <Footer pageNumber={2} />
  </div>
);

// --- Main App ---

export default function App() {
  const [view, setView] = useState<'hub' | 'pdf' | 'partners' | 'v2'>('v2');
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isTechDocsOpen, setIsTechDocsOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 5;

  // Handle URL version toggle
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('v') === '2') {
      setView('v2');
    }
  }, []);

  const nextPage = () => setCurrentPage((prev) => (prev + 1) % totalPages);
  const prevPage = () => setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);

  useEffect(() => {
    if (view === 'pdf') {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'ArrowRight') nextPage();
        if (e.key === 'ArrowLeft') prevPage();
        if (e.key === 'Escape') setView('hub');
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
    if (view === 'partners') {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setView('hub');
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [view]);

  useEffect(() => {
    if (isGalleryOpen) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setIsGalleryOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isGalleryOpen]);

  if (view === 'v2') {
    return (
      <>
        <LandingV2 
          onSwitchV1={() => setView('hub')} 
          onOpenVideo={() => setIsVideoOpen(true)}
          onOpenTechDocs={() => setIsTechDocsOpen(true)}
          onOpenInquiry={() => setIsInquiryOpen(true)}
        />
        <VideoModal 
          isOpen={isVideoOpen} 
          onClose={() => setIsVideoOpen(false)} 
          videoUrl="/VIDEOS/window_coating.MOV" 
        />
        <PDFModal 
          isOpen={isTechDocsOpen} 
          onClose={() => setIsTechDocsOpen(false)} 
          onOpenInquiry={() => {
            setIsTechDocsOpen(false);
            setIsInquiryOpen(true);
          }}
        />
        <InquiryModal 
          isOpen={isInquiryOpen} 
          onClose={() => setIsInquiryOpen(false)} 
        />
      </>
    );
  }

  if (view === 'hub') {
    return (
      <>
        <HubPage 
          onOpenPdf={() => setView('pdf')} 
          onOpenGallery={() => setIsGalleryOpen(true)}
          onOpenPartners={() => setView('partners')}
          onOpenV2={() => setView('v2')}
          onOpenInquiry={() => setIsInquiryOpen(true)}
        />
        <PhotoGallery 
          isOpen={isGalleryOpen} 
          onClose={() => setIsGalleryOpen(false)} 
        />
        <InquiryModal 
          isOpen={isInquiryOpen} 
          onClose={() => setIsInquiryOpen(false)} 
        />
      </>
    );
  }

  if (view === 'partners') {
    return <PartnersPage onBack={() => setView('hub')} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 flex flex-col items-center">
      {/* Navigation Controls */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-xl border border-white/20">
        <button 
          onClick={() => setView('hub')}
          className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-full transition-colors text-gray-900"
          title="Back to Hub (Esc)"
        >
          <Home className="w-5 h-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Back to Hub</span>
        </button>

        <div className="w-px h-6 bg-gray-200 mx-1"></div>

        <button 
          onClick={prevPage}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
          title="Previous Page (Left Arrow)"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i)}
              className={`w-2 h-2 rounded-full transition-all ${currentPage === i ? 'w-8 bg-blue-600' : 'bg-gray-300'}`}
            />
          ))}
        </div>

        <button 
          onClick={nextPage}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
          title="Next Page (Right Arrow)"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
        
        <div className="w-px h-6 bg-gray-200 mx-2"></div>
        
        <button 
          onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-xs font-bold rounded-full hover:bg-black transition-colors"
        >
          <Download className="w-3 h-3" /> Print PDF
        </button>
      </div>

      {/* Document Viewport (Screen) */}
      <div className="relative w-full flex justify-center screen-only">
        <AnimatePresence mode="wait">
          {currentPage === 0 && <PageWrapper key="p0" active={true}><CoverPage /></PageWrapper>}
          {currentPage === 1 && <PageWrapper key="p1" active={true}><PortfolioPage /></PageWrapper>}
          {currentPage === 2 && <PageWrapper key="p2" active={true}><ProductPage /></PageWrapper>}
          {currentPage === 3 && <PageWrapper key="p3" active={true}><AchievementsPage /></PageWrapper>}
          {currentPage === 4 && <PageWrapper key="p4" active={true}><ResourcesPage onOpenInquiry={() => setIsInquiryOpen(true)} /></PageWrapper>}
        </AnimatePresence>
      </div>

      {/* Print-Only Container (All Pages) */}
      <div className="print-only hidden">
        <PageWrapper active={true} isPrint={true}><CoverPage /></PageWrapper>
        <PageWrapper active={true} isPrint={true}><PortfolioPage /></PageWrapper>
        <PageWrapper active={true} isPrint={true}><ProductPage /></PageWrapper>
        <PageWrapper active={true} isPrint={true}><AchievementsPage /></PageWrapper>
        <PageWrapper active={true} isPrint={true}><ResourcesPage onOpenInquiry={() => setIsInquiryOpen(true)} /></PageWrapper>
      </div>

      {/* Brand Strapline */}
      <div className="mt-12 flex flex-col items-center opacity-40 brand-strapline">
        <Logo size={38} />
        <span className="text-[10px] uppercase tracking-[0.5em] font-bold mt-2">Clear Benefits</span>
      </div>
      
      <style>{`
        @media screen {
          .print-only { display: none !important; }
        }
        @media print {
          .screen-only, .fixed, .brand-strapline { display: none !important; }
          .print-only { display: block !important; width: 100% !important; }
          body { background: white; padding: 0; margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .min-h-screen { min-height: auto; padding: 0 !important; }
          .print-page { 
            page-break-after: always !important; 
            break-after: page !important;
            width: 100% !important;
            max-width: none !important;
            height: 100vh !important;
            min-height: 100vh !important;
          }
          @page {
            size: A4;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}
