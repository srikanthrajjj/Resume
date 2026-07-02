import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Mail, Phone, MapPin, ExternalLink, Linkedin, Instagram, Sparkles, Check, Bookmark } from 'lucide-react';
import './AboutOverlay.css';

// Custom SVG Icons for Tools & Skills
const FigmaIcon = () => (
  <svg width="24" height="36" viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform scale-[0.85]">
    <path d="M12 6C12 2.68629 9.31371 0 6 0C2.68629 0 0 2.68629 0 6C0 9.31371 2.68629 12 6 12H12V6Z" fill="#F24E1E"/>
    <path d="M12 18C12 14.6863 9.31371 12 6 12C2.68629 12 0 14.6863 0 18C0 21.3137 2.68629 24 6 24H12V18Z" fill="#A259FF"/>
    <path d="M0 30C0 33.3137 2.68629 36 6 36C9.31371 36 12 33.3137 12 30V24H6C2.68629 24 0 26.6863 0 30Z" fill="#1ABCFE"/>
    <path d="M12 18C12 21.3137 14.6863 24 18 24C21.3137 24 24 21.3137 24 18C24 14.6863 21.3137 12 18 12C14.6863 12 12 14.6863 12 18Z" fill="#0ACF83"/>
    <path d="M12 6V12H18C21.3137 12 24 9.31371 24 6C24 2.68629 21.3137 0 18 0C14.6863 0 12 2.68629 12 6Z" fill="#FF7262"/>
  </svg>
);

const SketchIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 2L29 11L16 29L3 11L16 2Z" fill="#FDB32A" />
    <path d="M16 2L9.5 11H22.5L16 2Z" fill="#FD7022" />
    <path d="M9.5 11L16 29L3 11H9.5Z" fill="#EA6C00" />
    <path d="M22.5 11H29L16 29L22.5 11Z" fill="#F48A00" />
    <path d="M16 2L3 11H9.5L16 2Z" fill="#FFC23B" />
    <path d="M16 2L29 11H22.5L16 2Z" fill="#FFD15F" />
  </svg>
);

const AdobeIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="6" fill="#FF0000" />
    <path d="M16 6L24 24H19.5L17.5 19H14.5L12.5 24H8L16 6ZM16 11.5L15 15H17L16 11.5Z" fill="#FFFFFF" />
  </svg>
);

const ZeplinIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 2C8.28 2 2 8.28 2 16C2 23.72 8.28 30 16 30C23.72 30 30 23.72 30 16C30 8.28 23.72 2 16 2ZM18 22H14V10H18V22Z" fill="#F76B1C" />
    <circle cx="16" cy="16" r="3" fill="#FFE5D9" />
  </svg>
);

const FramerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-500 fill-current">
    <path d="M4 16.333V9h4.667v7.333H4z" fill="#0055FF" />
    <path d="M8.667 9H13.333V16.333H8.667z" fill="#00ACFF" />
    <path d="M4 1.667h9.333V9H4z" fill="#FF3366" />
  </svg>
);

const WebflowIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#146EF5" />
    <path d="M6 8L10 16L14 8L18 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Custom SVG Brand Logos for Companies
const AdvanceSolutionsLogo = () => (
  <svg viewBox="0 0 40 40" className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#1E3A8A] to-[#1D4ED8] p-2 shrink-0 shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 6L31 12V26L20 34L9 26V12L20 6Z" fill="white" fillOpacity="0.1" />
    <path d="M15 15L22 20L15 25" stroke="#9FCC2E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M25 14V26" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const F1StudiozLogo = () => (
  <svg viewBox="0 0 40 40" className="w-12 h-12 rounded-xl bg-black p-2 shrink-0 shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="12" fill="#0A080C" />
    <text x="50%" y="45%" dominantBaseline="central" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900" fontFamily="sans-serif">f1s</text>
    <circle cx="20" cy="28" r="3" fill="#FF0055" />
  </svg>
);

const LancetLogo = () => (
  <svg viewBox="0 0 40 40" className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#0F766E] to-[#14B8A6] p-2 shrink-0 shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 10L28 10V22L12 30V10Z" fill="white" fillOpacity="0.15" />
    <path d="M28 10L16 30" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="12" cy="10" r="4.5" fill="#FFE082" />
    <circle cx="28" cy="22" r="4.5" fill="#FFFFFF" />
  </svg>
);

const KindredLogo = () => (
  <svg viewBox="0 0 40 40" className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#FF007A] to-[#7928CA] p-2.5 shrink-0 shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 25L14 13L20 19L26 13L30 25H10Z" fill="#FFFFFF" />
    <circle cx="20" cy="18" r="2" fill="#9FCC2E" />
    <line x1="10" y1="25" x2="30" y2="25" stroke="#FFFFFF" strokeWidth="2" />
  </svg>
);

const NumerifyLogo = () => (
  <svg viewBox="0 0 40 40" className="w-12 h-12 rounded-xl bg-[#312E81] p-2.5 shrink-0 shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="8" height="8" rx="2.5" fill="#9FCC2E" />
    <rect x="24" y="8" width="8" height="8" rx="2.5" fill="#FFFFFF" />
    <rect x="8" y="24" width="8" height="8" rx="2.5" fill="#FFFFFF" />
    <rect x="24" y="24" width="8" height="8" rx="2.5" fill="#FFFFFF" fillOpacity="0.4" />
    <path d="M16 12H24" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="2 2" />
    <path d="M12 16V24" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="2 2" />
  </svg>
);

interface Experience {
  date: string;
  location: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
  logo: React.ComponentType;
  color: string;
}

const experiences: Experience[] = [
  {
    date: 'Feb 2025 - Present',
    location: 'Remote',
    title: 'Sr UIUX Designer',
    company: 'Advance Solutions',
    logo: AdvanceSolutionsLogo,
    color: 'from-blue-600/10 to-blue-500/5',
    description: 'Advance Solutions delivers purpose-built technology for leading UN and nonprofit agencies, and I contributed as a UX designer across flagship products including Volunteer Pro and Travel & Expenses. Grounding my work in user research, I helped transform feature rich platforms into intuitive, creator friendly experiences.',
    tags: ['User Interface Design', 'UX Design', 'Branding', 'Design Strategy', 'User Research']
  },
  {
    date: 'Jul 2024 - Feb 2025',
    location: 'Remote',
    title: 'Sr UIUX Designer',
    company: 'f1studioz - design agency',
    logo: F1StudiozLogo,
    color: 'from-pink-600/10 to-pink-500/5',
    description: "Defined and led the design strategy for clients like Hysea, Northwoak, and Kotak Bank, integrating Deutsche Telekom's design system to ensure consistency across projects. Developed multiple design concepts and refined them through iterations based on client feedback. Regular daily review sessions with clients ensured the designs aligned with their vision and expectations.",
    tags: ['User Interface Design', 'UX Design', 'Branding', 'Design Strategy', 'User Research']
  },
  {
    date: 'Mar 2022 - Oct 2023',
    location: 'Remote',
    title: 'Design Lead',
    company: 'Lancet Software',
    logo: LancetLogo,
    color: 'from-teal-600/10 to-teal-500/5',
    description: 'Successfully managed design projects for Ralph Lauren, PVH & Tommy Hilfiger, ensuring client satisfaction and streamlined workflows for developers & new team members.',
    tags: ['User Interface Design', 'UX Design', 'Dashboard Design', 'Design Strategy', 'User Research', 'Data Story Telling']
  },
  {
    date: 'Nov 2019 - Mar 2021',
    location: 'Sweden',
    title: 'User Interface Designer',
    company: 'Kindred Group',
    logo: KindredLogo,
    color: 'from-purple-600/10 to-purple-500/5',
    description: 'Redesigned payment workflow, improving user experience, streamlining process, and fostering collaboration between UX, product, and development teams.',
    tags: ['User Interface Design', 'Design Systems', 'User Research']
  },
  {
    date: 'Nov 2014 - Mar 2019',
    location: 'Bangalore',
    title: 'Sr UIUX Designer',
    company: 'Numerify',
    logo: NumerifyLogo,
    color: 'from-indigo-600/10 to-indigo-500/5',
    description: 'Empowered developers with MicroStrategy best practices & UX research guidance, enabling user friendly dashboards and responsive designs across platforms.',
    tags: ['User Interface Design', 'UX Design', 'Dashboard Design', 'Design Strategy', 'User Research', 'Data Story Telling']
  }
];

export const AboutOverlay: React.FC<{ isOpen: boolean, onClose: () => void }> = ({ isOpen, onClose }) => {
  const [activeExp, setActiveExp] = useState<number>(0);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleRightScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    
    // Check if scrolled near the bottom of the container
    const isAtBottom = container.scrollHeight - container.scrollTop <= container.clientHeight + 40;
    if (isAtBottom) {
      setActiveExp(experiences.length - 1);
      return;
    }

    const children = container.children;
    let currentActive = 0;
    let minDiff = Infinity;
    const containerTop = container.getBoundingClientRect().top;

    for (let i = 0; i < children.length; i++) {
      const child = children[i] as HTMLElement;
      if (!child) continue;
      const rect = child.getBoundingClientRect();
      const diff = Math.abs(rect.top - containerTop);
      if (diff < minDiff) {
        minDiff = diff;
        currentActive = i;
      }
    }
    setActiveExp(currentActive);
  };

  const scrollToExperience = (index: number) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const targetChild = container.children[index] as HTMLElement;
    if (targetChild) {
      container.scrollTo({
        top: targetChild.offsetTop - container.offsetTop,
        behavior: 'smooth'
      });
      setActiveExp(index);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] bg-[#E6E6E6] text-black w-full h-full overscroll-none"
          data-lenis-prevent
        >
          {/* Close button with premium look */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 md:top-10 md:right-10 z-50 p-4 bg-black rounded-full shadow-2xl group transition-transform hover:scale-105 active:scale-95"
            aria-label="Close template"
          >
            <X className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
          </button>

          <div className="h-full w-full overflow-y-auto scroll-smooth snap-y snap-mandatory custom-scrollbar flex flex-col" data-lenis-prevent>
            {/* Section 1: Intro */}
            <section className="h-screen w-full snap-start flex-shrink-0 flex items-center justify-center p-6 md:p-24 relative overflow-hidden bg-[#E6E6E6]">
                <div className="absolute top-12 left-6 md:left-24 text-[10px] font-mono tracking-[0.3em] text-black/50 uppercase font-bold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#9FCC2E] rounded-full"></span>
                  01 / System Identity
                </div>
                
                {/* Asymmetric layout grid */}
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 w-full items-center">
                    
                    {/* Left Column: High-density Editorial Monogram & Data Card */}
                    <div className="lg:col-span-5 flex flex-col justify-center">
                        <div className="relative border-l-2 border-black pl-6 md:pl-8 py-3">
                            {/* Oversized Monogram */}
                            <div className="text-[120px] md:text-[160px] font-display font-black leading-none text-black tracking-tighter select-none mb-4">
                              SRI
                            </div>
                            
                            {/* High-density Monospace Metadata Grid */}
                            <div className="space-y-4 max-w-sm mt-6 border-t border-black/10 pt-6">
                              <div className="flex justify-between items-baseline gap-4 font-mono text-[11px]">
                                <span className="text-black/40 uppercase tracking-widest">Name</span>
                                <span className="text-black font-semibold text-right">Srikanth Amberish</span>
                              </div>
                              <div className="flex justify-between items-baseline gap-4 font-mono text-[11px]">
                                <span className="text-black/40 uppercase tracking-widest">Discipline</span>
                                <span className="text-black font-semibold text-right">Senior UIUX Designer</span>
                              </div>
                              <div className="flex justify-between items-baseline gap-4 font-mono text-[11px]">
                                <span className="text-black/40 uppercase tracking-widest">Tenure</span>
                                <span className="text-black font-semibold text-right">15+ Years Experience</span>
                              </div>
                              <div className="flex justify-between items-baseline gap-4 font-mono text-[11px]">
                                <span className="text-black/40 uppercase tracking-widest">Operating From</span>
                                <span className="text-black font-semibold text-right">Bangalore (Remote)</span>
                              </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Right Column: Bold Display Typography & Creative Controls */}
                    <div className="lg:col-span-7 flex flex-col">
                        <h1 className="text-4xl md:text-6xl font-display tracking-tight font-bold mb-6 leading-[1.05] text-black uppercase">
                          Turning user insights <br />
                          into <span className="bg-black text-[#9FCC2E] px-3 py-1 inline-block mt-2 transform -rotate-1">intentional</span> solutions.
                        </h1>
                        <p className="text-base md:text-lg font-light text-black/75 leading-relaxed max-w-xl mb-10">
                          UX Designer with 15+ years of experience turning complex systems into intuitive digital experiences. Skilled in user research, interaction design, prototyping, usability testing, and AI-assisted design workflows that accelerate ideation, validation, and product innovation.
                        </p>
                        
                        {/* Minimal Horizontal Copy Actions (Zero Card-Clutter) */}
                        <div className="flex flex-col sm:flex-row gap-6 mb-8 border-t border-b border-black/10 py-6 max-w-2xl">
                            <button 
                              onClick={() => handleCopy('srikanthrajj@gmail.com')}
                              className="flex items-center justify-between gap-4 font-mono text-xs group text-left max-w-xs flex-1 transition-all"
                            >
                                <div>
                                  <span className="block text-[9px] uppercase tracking-widest text-black/40 font-bold mb-1">Email Connection</span>
                                  <span className="text-black hover:text-black/70 underline underline-offset-4 decoration-black/30 font-medium">
                                    {copiedText === 'srikanthrajj@gmail.com' ? 'COPIED TO CLIPBOARD' : 'srikanthrajj@gmail.com'}
                                  </span>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-black/40 group-hover:translate-x-1 transition-transform" />
                            </button>

                            <button 
                              onClick={() => handleCopy('+91 8892120419')}
                              className="flex items-center justify-between gap-4 font-mono text-xs group text-left max-w-xs flex-1 transition-all"
                            >
                                <div>
                                  <span className="block text-[9px] uppercase tracking-widest text-black/40 font-bold mb-1">Direct Calling</span>
                                  <span className="text-black hover:text-black/70 underline underline-offset-4 decoration-black/30 font-medium">
                                    {copiedText === '+91 8892120419' ? 'COPIED TO CLIPBOARD' : '+91 8892120419'}
                                  </span>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-black/40 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                        {/* Social Link Badges - Aesthetic Raw Elements */}
                        <div className="flex gap-4">
                            <a 
                              href="https://linkedin.com/in/srikanthrajj" 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="flex items-center gap-2 px-5 py-2.5 bg-black text-white hover:bg-[#9FCC2E] hover:text-black transition-colors font-mono text-[10px] uppercase tracking-wider font-bold"
                            >
                              <Linkedin className="w-3 h-3" />
                              Linkedin
                            </a>
                            <a 
                              href="https://instagram.com/srikanthrajj" 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="flex items-center gap-2 px-5 py-2.5 border border-black hover:bg-black hover:text-white transition-colors font-mono text-[10px] uppercase tracking-wider font-bold"
                            >
                              <Instagram className="w-3 h-3" />
                              Instagram
                            </a>
                        </div>
                    </div>
                </div>

                {/* Vertical Scroll Hint */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
                  <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-black/40">Discover Journey</span>
                  <div className="w-[1px] h-8 bg-black/20 relative">
                    <motion.div 
                      animate={{ y: [0, 24, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                      className="absolute left-[-1.5px] w-1 h-2 bg-black"
                    />
                  </div>
                </div>
            </section>

            {/* Section 2: Experience Interactive Timeline */}
            <section className="h-screen w-full snap-start flex-shrink-0 flex items-center justify-center p-6 md:p-24 relative bg-white">
                <div className="absolute top-12 left-6 md:left-24 text-xs font-mono tracking-widest text-black/40 uppercase font-bold">02 / Track Record</div>
                
                <div className="max-w-6xl mx-auto w-full h-[75vh] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-stretch">
                    {/* Left Interactive Timeline Navigator - Sticky feel */}
                    <div className="lg:col-span-5 flex flex-col justify-center gap-3 h-full">
                      <div className="mb-4">
                        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-black/40 font-bold block mb-2">My Experience</span>
                        <h2 className="text-3xl md:text-4xl font-display font-medium tracking-tight">Timeline Journey</h2>
                      </div>
                      
                      <div className="space-y-4">
                         {experiences.map((exp, i) => (
                           <button
                             onClick={() => scrollToExperience(i)}
                             className={`w-full text-left flex flex-col pl-6 py-2 border-l-2 transition-all relative outline-none focus-visible:ring-1 focus-visible:ring-black/20 ${activeExp === i ? 'border-[#9FCC2E]' : 'border-black/5 hover:border-black/20'}`}
                             key={i}
                           >
                             <span className={`font-mono text-[9px] tracking-[0.2em] uppercase transition-colors ${activeExp === i ? 'text-black font-semibold' : 'text-black/30'}`}>{exp.date}</span>
                             <h4 className={`text-md font-display leading-tight mt-1 transition-colors ${activeExp === i ? 'text-black font-medium' : 'text-black/40'}`}>{exp.company}</h4>
                           </button>
                         ))}
                      </div>
                    </div>

                    {/* Right Scrollable Detail Presenter */}
                    <div 
                      ref={scrollRef}
                      onScroll={handleRightScroll}
                      className="lg:col-span-7 overflow-y-auto h-[60vh] md:h-[65vh] style-scrollbar pr-2 md:pr-6 space-y-8 self-center scroll-smooth py-4"
                    >
                      {experiences.map((exp, idx) => (
                        <div
                          key={idx}
                          className={`py-8 border-b border-black/10 last:border-b-0 last:pb-[35vh] transition-all duration-500 rounded-none ${activeExp === idx ? 'opacity-100 md:pl-2' : 'opacity-25 filter blur-[0.1px]'}`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-4 mb-2">
                              <h3 className="text-2xl font-display font-medium text-black tracking-tight">{exp.title}</h3>
                              <span className="font-mono text-[10px] tracking-wide text-black/40">{exp.location}</span>
                            </div>
                            <span className="font-mono text-xs tracking-widest text-[#9FCC2E] uppercase font-bold block mb-4">{exp.company}</span>

                            <p className="text-black/80 font-light text-sm md:text-base leading-relaxed mb-6">
                              {exp.description}
                            </p>
                          </div>

                          <div>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-black/40 font-bold block mb-3">Core Skills Demonstrated</span>
                            <div className="flex flex-wrap gap-1.5">
                              {exp.tags.map((tag, tIdx) => (
                                <span key={tIdx} className="px-3 py-1 bg-black/5 text-[10px] font-mono font-medium text-black/80 animate-fade-in rounded-none">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                </div>
            </section>

            {/* Section 3: Skills & Tools Showcase */}
            <section className="h-screen w-full snap-start flex-shrink-0 flex items-center justify-center p-6 md:p-24 relative bg-[#0D0D0D] text-white">
                <div className="absolute top-12 left-6 md:left-24 text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase font-bold">03 / Tech & Methodologies</div>
                
                <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center justify-center">
                    {/* Left Column: Traditional Practices & Core Tools */}
                    <div className="lg:col-span-5">
                        <div className="mb-6">
                          <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight uppercase leading-none">Design &<br />Development</h3>
                        </div>
                        <p className="text-white/55 font-light text-sm leading-relaxed mb-8 max-w-sm">
                          Crafting high-quality interfaces requires a deep commitment to layout aesthetics, user patterns, and clean frontend architecture.
                        </p>
                        
                        <div className="space-y-6">
                            <div>
                                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#9FCC2E] mb-3 block font-bold">Core Disciplines</span>
                                <div className="flex flex-wrap gap-1.5">
                                    {['User Experience', 'Interaction Design', 'Heuristic Evaluation', 'Design Systems', 'Rapid Prototyping', 'Usability Testing', 'Framer & Webflow', 'HTML/CSS/JS'].map(s => (
                                        <div key={s} className="px-3 py-1.5 bg-white/5 border border-white/10 text-[10px] font-mono hover:border-[#9FCC2E] hover:text-[#9FCC2E] transition-colors cursor-default rounded-none">
                                          {s}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="pt-2">
                                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#9FCC2E] mb-3 block font-bold">Tool Stack Utilized</span>
                                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-white/50">
                                    {['Figma', 'Sketch', 'Adobe CC', 'Zeplin', 'Framer Code', 'Webflow'].map((tool, i) => (
                                        <span key={tool} className="flex items-center gap-1.5">
                                          <span className="w-1 h-1 bg-white/20" />
                                          {tool}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: AI-Augmented Design & Research */}
                    <div className="lg:col-span-7 w-full">
                        <div className="border border-white/10 p-8 md:p-10 rounded-none bg-white/[0.01] relative overflow-hidden group">
                            {/* Decorative Grid Line */}
                            <div className="absolute top-0 right-0 w-32 h-[1px] bg-gradient-to-r from-transparent to-[#9FCC2E]" />
                            <div className="absolute bottom-0 left-0 w-32 h-[1px] bg-gradient-to-r from-[#9FCC2E] to-transparent" />
                            
                            <div className="flex justify-between items-baseline mb-6 pb-4 border-b border-white/10">
                              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#9FCC2E] font-bold">
                                AI-Augmented Design & Research
                              </span>
                              <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest hidden sm:inline">[ CV SPECIALIZATION ]</span>
                            </div>
                            
                            <p className="text-xs text-white/60 mb-6 font-mono leading-relaxed">
                              Leveraging cutting-edge language models and AI workflows to accelerate insight discovery, idea generation, and user validation cycles.
                            </p>
                            
                            <div className="space-y-4">
                                {[
                                  'AI-assisted user research synthesis',
                                  'Competitive analysis and insight generation',
                                  'Rapid concept exploration and ideation',
                                  'AI-powered wireframing and prototyping',
                                  'UX content generation and refinement',
                                  'Design critique and usability analysis',
                                  'Accelerated design iteration workflows',
                                  'Human-in-the-loop validation and decision making'
                                ].map((item, index) => (
                                    <div key={index} className="flex gap-4 items-start font-mono text-xs text-white/70 hover:text-white transition-colors duration-200 py-1 border-b border-white/[0.03] last:border-b-0">
                                        <span className="text-[#9FCC2E] text-[10px] font-bold shrink-0">0{index + 1}</span>
                                        <span className="leading-tight">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Section 4: Projects Link Call-to-Action */}
            <section className="h-screen w-full snap-start flex-shrink-0 flex flex-col items-center justify-center p-6 md:p-24 relative bg-[#9FCC2E] text-black">
                <div className="absolute inset-0 bg-grid-black/5 pointer-events-none"></div>
                <a 
                    href="#projects" 
                    onClick={(e) => {
                       e.preventDefault();
                       onClose();
                       const el = document.getElementById('projects');
                       if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="group flex flex-col items-center relative z-10 select-none"
                >
                    <span className="text-xs font-mono tracking-[0.3em] uppercase text-black/60 mb-6 max-w-sm text-center font-bold">Ready to see these skills in action?</span>
                    <h2 className="text-5xl md:text-8xl font-display font-medium tracking-tighter mb-10 hover:text-white transition-colors duration-500 text-center leading-[0.9]">
                      View Case Studies
                    </h2>
                    <div className="w-20 h-20 rounded-full bg-black flex items-center justify-center text-white group-hover:scale-110 transition-all duration-500 group-hover:shadow-[0_0_50px_rgba(0,0,0,0.3)]">
                        <ArrowRight className="w-8 h-8 -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                    </div>
                </a>
            </section>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
