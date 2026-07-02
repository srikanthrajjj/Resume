import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  X, ArrowRight, ArrowDown, ChevronRight, Check, Heart, ShoppingBag, 
  Search, Filter, Smartphone, Award, Users, RefreshCcw, Sparkles, 
  CheckCircle, AlertCircle, TrendingUp, Info
} from 'lucide-react';
import wireframesImg from '../assets/images/wireframes.png';

const CHAPTERS = [
  { id: 'intro', num: '01', title: 'The Gap', subtitle: 'Craft vs. Template' },
  { id: 'friction', num: '02', title: 'Friction', subtitle: 'Demographics & Metrics' },
  { id: 'affinity', num: '03', title: 'Affinity', subtitle: 'Research Mapping' },
  { id: 'diagnostics', num: '04', title: 'Diagnostics', subtitle: 'Heuristics Audit' },
  { id: 'system', num: '05', title: 'Reconstruction', subtitle: 'The Luxury Atelier' }
];

// Scene 1: Introduction of Barker Shoes Heritage vs Website Gap
const Scene1: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20 bg-[#070707] border-b border-white/5">
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/10 via-[#070707]/80 to-[#070707] z-10" />
        
        {/* Abstract luxurious background overlay of fine leather/stitching hints */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-3/5 h-[80%] opacity-20 filter blur-xl mix-blend-screen pointer-events-none">
          <div className="w-full h-full bg-gradient-to-tr from-[#9FCC2E]/10 via-[#C2A378]/20 to-transparent rounded-full animate-pulse" />
        </div>

        {/* Large artistic floating premium shoes asset to anchor the "Heritage Craft" vibe */}
        <div className="absolute right-8 md:right-24 top-1/2 -translate-y-1/2 w-full max-w-lg aspect-square flex items-center justify-center opacity-40 z-0 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=2070&auto=format&fit=crop" 
            alt="Barker Heritage Oxford Shoes" 
            className="w-full h-auto max-h-[85%] object-contain filter grayscale contrast-[1.1] brightness-[0.8] drop-shadow-[0_25px_60px_rgba(0,0,0,0.6)]"
            referrerPolicy="no-referrer"
          />
        </div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center h-full w-full py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#9FCC2E] font-mono font-bold bg-[#9FCC2E]/10 px-3 py-1 rounded-full border border-[#9FCC2E]/20">Redesign Strategy</span>
          <span className="text-white/40 font-mono text-xs">NORTHAMPTON, ENGLAND</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-8xl lg:text-[7rem] font-display font-black uppercase tracking-tighter leading-[0.9] text-white max-w-4xl"
        >
          THE SOUL OF <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40">HERITAGE.</span> <br />
          <span className="text-[#9FCC2E]">BURIED IN THE CODE.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-10 text-lg md:text-xl font-light text-white/70 max-w-xl border-l-[3px] border-[#9FCC2E]/30 pl-6 leading-relaxed"
        >
          Britain's oldest shoemaker, Barker Shoes (Est. 1880), crafts the finest handmade leather footwear. Yet in active e-commerce, their digital presence behaved like a generic templates shelf—failing to capture 140+ years of fine leather pride.
        </motion.p>
      </div>
    </section>
  );
};

// Scene 2: Demographics & Quantitative Friction points
const Scene2: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  
  const opacity1 = useTransform(scrollYProgress, [0.05, 0.2], [0, 1]);
  const y1 = useTransform(scrollYProgress, [0.05, 0.2], [40, 0]);

  const opacity2 = useTransform(scrollYProgress, [0.35, 0.5], [0, 1]);
  const y2 = useTransform(scrollYProgress, [0.35, 0.5], [40, 0]);

  const opacity3 = useTransform(scrollYProgress, [0.65, 0.8], [0, 1]);
  const y3 = useTransform(scrollYProgress, [0.65, 0.8], [40, 0]);

  return (
    <section ref={ref} className="h-[300vh] relative bg-[#090909]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[#070707]/90 z-0 pointer-events-none" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 w-full">
          <h2 className="text-[#9FCC2E] font-mono text-xs tracking-[0.25em] font-bold uppercase mb-12 border-b border-white/10 pb-4 inline-block">
            02 / Demographics & Friction
          </h2>

          <div className="space-y-16">
            {/* Slide 1: Traffic & Gender */}
            <motion.div style={{ opacity: opacity1, y: y1 }} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 block mb-2">Core Demographics</span>
                <h3 className="text-2xl md:text-3xl font-bold font-display text-white mb-4">90% male, mobile-first audience.</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  With 65%+ browsing from compact smart screens, the audience consists heavily of busy premium buyers aged 25–60 looking for custom-feel reliability they can trust instantly.
                </p>
              </div>
              <div className="md:col-span-1" />
              <div className="md:col-span-6 bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex flex-col gap-5">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-2 text-white/80">
                    <span>MOBILE USERS</span>
                    <span className="text-[#9FCC2E] font-bold">70%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#9FCC2E]" style={{ width: '70%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-2 text-white/80">
                    <span>MALE AUDIENCE</span>
                    <span className="text-[#9FCC2E] font-bold">90%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#9FCC2E]" style={{ width: '90%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-2 text-white/80">
                    <span>AGE GROUP</span>
                    <span className="text-[#9FCC2E] font-bold">25 - 60+ Years</span>
                  </div>
                  <div className="text-xs text-white/40 font-mono mt-1">High retention likelihood but ultra-demanding of checkout speed.</div>
                </div>
              </div>
            </motion.div>

            {/* Slide 2: High drop-offs and poor brand perception */}
            <motion.div style={{ opacity: opacity2, y: y2 }} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6 bg-white/[0.02] border border-white/5 p-6 rounded-2xl grid grid-cols-3 gap-4 text-center">
                <div className="p-4 border-r border-white/5">
                  <div className="text-3xl font-display font-medium text-red-500 mb-1">68%</div>
                  <div className="text-[9px] font-mono uppercase tracking-wider text-white/40">Abandoned Cart</div>
                </div>
                <div className="p-4 border-r border-white/5">
                  <div className="text-3xl font-display font-medium text-[#9FCC2E] mb-1">4.2 min</div>
                  <div className="text-[9px] font-mono uppercase tracking-wider text-white/40">Researching Fit</div>
                </div>
                <div className="p-4">
                  <div className="text-3xl font-display font-medium text-red-400 mb-1">42%</div>
                  <div className="text-[9px] font-mono uppercase tracking-wider text-white/40">PLP Bounce Rate</div>
                </div>
              </div>
              <div className="md:col-span-1" />
              <div className="md:col-span-5">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 block mb-2">The Real Loss</span>
                <h3 className="text-2xl md:text-3xl font-bold font-display text-white mb-4">Mundanity causes premium hesitation.</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  A high cart abandonment of 68% shows that while buyers were attracted, the standard templated store failed to validate a premium purchase of £300+ (£ or Rs. 40,000+). No heritage storytelling supported the conversion.
                </p>
              </div>
            </motion.div>

            {/* Slide 3: The Call for Redesign */}
            <motion.div style={{ opacity: opacity3, y: y3 }} className="text-center max-w-3xl mx-auto space-y-6">
              <h3 className="text-2xl md:text-4xl font-display font-bold text-white uppercase tracking-tight">
                "Modern clients wanted our traditional <span className="text-[#9FCC2E]">artisan pride</span>, but our website lacked the texture entirely."
              </h3>
              <p className="text-white/50 text-sm max-w-xl mx-auto">
                The objective was simple: dismantle standard generic shop heuristics and build a high-fidelity digital atelier focused on visual premium cues.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Scene 3: Interactive Affinity Mapping based on UX Research slide
const Scene3: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'behavior' | 'navigation' | 'page-experience'>('behavior');

  const mapData = {
    'behavior': {
      title: "User Behavior & Intent",
      items: [
        {
          label: "DEMOGRAPHICS",
          points: [
            "80% male, aged 25-60 looking for premium authenticity.",
            "Majority of traffic comes from mobile devices (65%+).",
            "Users care deeply about leather choice, hand-stitched heritage.",
            "High loyalty to heritage brands, but low tolerance for clumsy mobile navigation."
          ],
          opportunity: "Prominently display craftsmanship videos & a quick 'Goodyear Welt' guide on landing pages."
        },
        {
          label: "USER GOALS",
          points: [
            "Primary: Find elegant shoes that fit perfectly on the first try.",
            "Secondary: Verify premium price with materials and craftsmanship detail.",
            "Spend 3-5 minutes researching construction features before checking out.",
            "Check reviews closely before trusting sizing."
          ],
          opportunity: "Implement detailed size guides, simple 3D material detail overlays, and photo-backed confidence reviews."
        }
      ]
    },
    'navigation': {
      title: "Usability & Navigation Complexity",
      items: [
        {
          label: "MOBILE COMPLEXITY",
          points: [
            "Mobile hamburger menu contains over 30+ uncategorized links.",
            "Nesting of categories goes up to 4 deep, causing huge navigation fatigue.",
            "Search bar is hidden behind a tiny header icon; not proactive.",
            "Users skip important brand/heritage story layers because they are buried."
          ],
          opportunity: "Consolidate to 8 primary mobile categories, add visual catalog icon links, and prioritize clean search auto-fill."
        },
        {
          label: "FILTERING & DISCOVERY",
          points: [
            "Filters are hidden below-fold, requiring scrolling to configure size/colour.",
            "No sticky utility bar on mobile—users have to scroll-reset constantly.",
            "Filter options are overly technical/confusing and slow.",
            "Only 18% of mobile users engage with active categories."
          ],
          opportunity: "Install a sticky filter/sort header, use progressive disclosure, and support interactive size chip filters."
        }
      ]
    },
    'page-experience': {
      title: "Conversion & Brand Experience Gaps",
      items: [
        {
          label: "PRODUCT DETAILS (PDP)",
          points: [
            "Size selector menu is tiny and easily skipped on standard Shopify grid.",
            "Too many competing call-to-actions (wishlist, size guide, find shop, share).",
            "No direct local material availability status.",
            "Vague shipping costs and return policy details at purchase tap points."
          ],
          opportunity: "Consolidate into single premium focal checkouts, emphasize active size selects, and embed transparent FAQs inside selectors."
        },
        {
          label: "BRAND PERCEPTION GAP",
          points: [
            "Visual design looks generic, failing to reflect royal heritage status.",
            "Image crops are too small—cannot appreciate the premium leather texture.",
            "Color palette looks sterile and template-derived.",
            "Craftsmanship stories (stitching, detailing, leather soles) are entirely text-only."
          ],
          opportunity: "Introduce premium leather-black backdrops, high-ratio product imagery, and visual icons for 'Handcrafted since 1880'."
        }
      ]
    }
  };

  return (
    <section className="min-h-screen py-24 bg-[#070707] border-t border-b border-white/5 relative z-10 text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-12 w-full">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#9FCC2E] font-bold">Research Mapping</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight">UX Research Affinity Map</h2>
          <p className="text-white/60 text-sm">
            Interactive synthesis of global user tests, mobile analytics, and branding heuristics designed to pinpoint primary conversion gaps.
          </p>
        </div>

        {/* TABS SELECTOR */}
        <div className="flex border-b border-white/10 mb-12 overflow-x-auto select-none no-scrollbar">
          {(Object.keys(mapData) as Array<keyof typeof mapData>).map((tabKey) => {
            const isActive = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`py-4 px-6 md:px-8 border-b-2 text-xs uppercase tracking-widest font-mono font-bold transition-all shrink-0 ${
                  isActive 
                    ? 'border-[#9FCC2E] text-white opacity-100' 
                    : 'border-transparent text-white/40 hover:text-white/80 hover:opacity-80'
                }`}
              >
                {mapData[tabKey].title}
              </button>
            );
          })}
        </div>

        {/* INTERACTIVE CARDS FIELD */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="wait">
            {mapData[activeTab].items.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-white/15 hover:bg-white/[0.04] transition-all group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9FCC2E]" />
                    <span className="text-xs font-mono font-bold tracking-widest text-[#9FCC2E]">{item.label}</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex gap-3 text-sm text-white/70 leading-relaxed">
                        <span className="text-[#9FCC2E]/40 font-mono text-xs mt-0.5">↳</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6 border-t border-white/5 bg-[#9FCC2E]/[0.02] -mx-6 -mb-6 p-6 rounded-b-2xl md:-mx-8 md:-mb-8 md:p-8">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 mb-2 font-bold">RECONSTRUCTIVE OPPORTUNITY</div>
                  <p className="text-xs text-white/95 leading-relaxed font-sans italic">
                    "{item.opportunity}"
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

// Scene 4: Diagnostics Before & After Interactive Comparison
const Scene4: React.FC = () => {
  const [selectedMobileView, setSelectedMobileView] = useState<'home' | 'listing' | 'pdp'>('home');

  const auditDetails = {
    'home': {
      title: "Artisan Homepage Header & Banner",
      score: 3,
      painPoints: [
        "Craftsmanship Section looks tightly packed with minimal spacing.",
        "Overly prominent play button occupies precious screen estate.",
        "Text block feels too heavy, driving rapid abandonment on quick searches."
      ],
      cure: "Replace bulky videos with elegant background-playing atmospheric ambient looping, and introduce fine-drawn typography lines (The Oxford No. 16 features)."
    },
    'listing': {
      title: "Product Listing Pages (PLP)",
      score: 1,
      painPoints: [
        "Massive text description blocks overlay page starts, forcing a scroll down to see products.",
        "Lack of premium details or heritage visual prompts inside product filters.",
        "A loud general support chat widget blocks lower items on active mobile layouts."
      ],
      cure: "Embed a sticky filter utility bar showing only active filters with a low-impact badge, and auto-minimize support tools inside top menu panels."
    },
    'pdp': {
      title: "Product Detail Experience (PDP)",
      score: 1,
      painPoints: [
        "No craftsmanship/material details; feels like generic factory listings.",
        "Sizing selectors are clumsy list inputs that take multiple clicks to open.",
        "Low visual differentiation compared to standard cheap fast-fashion templates."
      ],
      cure: "Showcase leather source accents, and construct an interactive Size Drawer selecting with simple tap-chips showing live fit feedback."
    }
  };

  return (
    <section className="min-h-screen py-24 bg-[#090909] text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-12 w-full">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#9FCC2E] font-bold">Diagnostics Review</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight">The Heuristics Audit</h2>
          <p className="text-white/60 text-sm">
            Visual comparisons detailing the severe friction spots that resulted in low conversion benchmarks across mobile interactions.
          </p>
        </div>

        {/* SELECT CONTROL */}
        <div className="flex justify-center gap-4 mb-12">
          {(Object.keys(auditDetails) as Array<keyof typeof auditDetails>).map((opt) => (
            <button
              key={opt}
              onClick={() => setSelectedMobileView(opt)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase font-mono tracking-wider transition-all border ${
                selectedMobileView === opt 
                  ? 'bg-white border-white text-black font-extrabold shadow' 
                  : 'bg-transparent border-white/10 text-white/50 hover:text-white'
              }`}
            >
              {opt === 'home' ? 'Home' : opt === 'listing' ? 'Listing' : 'Product Page'}
            </button>
          ))}
        </div>

        {/* DETAILS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Audit Data Left Column */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center gap-4">
              <h3 className="text-2xl font-bold font-display uppercase tracking-tight">
                {auditDetails[selectedMobileView].title}
              </h3>
              <div className="flex items-center gap-1.5 ml-auto">
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest font-black">Audit SCORE:</span>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-black ${
                  auditDetails[selectedMobileView].score >= 3 ? 'bg-amber-500 text-black' : 'bg-red-500 text-white'
                }`}>
                  {auditDetails[selectedMobileView].score}/5
                </span>
              </div>
            </div>

            <div className="w-full h-[1px] bg-white/10" />

            <div className="space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-red-400 font-bold block">FLAWS DETECTED</span>
              <ul className="space-y-3.5">
                {auditDetails[selectedMobileView].painPoints.map((pt, index) => (
                  <li key={index} className="flex gap-3 text-sm text-white/70 leading-relaxed bg-white/[0.01] border border-white/5 p-3 rounded-lg">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 bg-[#9FCC2E]/10 border border-[#9FCC2E]/20 p-5 rounded-2xl">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#9FCC2E] font-bold block">RECONSTRUCTIVE DIRECTIVE</span>
              <p className="text-sm text-white/90 leading-relaxed italic">
                "{auditDetails[selectedMobileView].cure}"
              </p>
            </div>
          </div>

          {/* Interactive Mobile Frame mockup representing the audit analysis Right Column */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-[280px] aspect-[9/19] rounded-[2.5rem] border-[6px] border-white/10 shadow-2xl bg-[#0F0F0F] overflow-hidden flex flex-col">
              
              {/* Speaker & notch */}
              <div className="absolute top-0 inset-x-0 h-6 bg-black z-20 flex justify-center items-center">
                <div className="w-12 h-1 bg-white/25 rounded-full" />
              </div>

              {/* Mock Header */}
              <div className="bg-black pt-8 pb-3 px-4 border-b border-white/5 flex justify-between items-center z-10">
                <span className="font-serif text-sm font-semibold tracking-widest text-[#C2A378]">BARKER</span>
                <span className="text-[8px] font-mono text-white/40">EST. 1880</span>
              </div>

              {/* Mobile Core Content Container */}
              <div className="flex-grow overflow-y-auto no-scrollbar relative p-3 space-y-4 text-xs">
                
                {selectedMobileView === 'home' && (
                  <div className="space-y-4">
                    <div className="aspect-[4/3] rounded-lg bg-neutral-900 overflow-hidden relative border border-white/5">
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-xs ring-4 ring-white/10">▶</div>
                      </div>
                      <div className="absolute bottom-2 left-2 text-[9px] font-bold text-white bg-black/60 px-1.5 py-0.5 rounded leading-none">Craft Video</div>
                    </div>
                    <div className="bg-white/5 p-3 rounded-lg border border-red-500/30 relative">
                      <div className="absolute -top-2.5 -right-2.5 bg-red-500 text-white font-mono text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-bold">!</div>
                      <div className="font-bold text-[#C2A378] text-[10px] uppercase mb-1">Distinctly British</div>
                      <p className="text-[10px] text-white/50 leading-relaxed">
                        Skilled craftspeople and fine materials are essential. Fortunately at Barker there is no shortage of either...
                      </p>
                    </div>
                  </div>
                )}

                {selectedMobileView === 'listing' && (
                  <div className="space-y-3">
                    <div className="bg-white/5 p-2 rounded border border-red-500/20 relative">
                      <div className="absolute -top-1.5 -right-1.5 bg-red-500 text-white font-mono text-[8px] px-1 rounded-full text-[8px]">!</div>
                      <p className="text-[8px] text-white/40 leading-tight">
                        Our handcrafted styles representing the rich footwear history of Northampton shoe heritage... (Heavy description)
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
                      <div className="bg-[#151515] p-2 border border-white/5 rounded-lg">
                        <div className="w-full aspect-square bg-[#222] rounded mb-1" />
                        <div className="font-bold text-white/80">Bedale Boot</div>
                        <div className="text-[#9FCC2E] font-mono text-[9px]">Rs. 41,300</div>
                      </div>
                      <div className="bg-[#151515] p-2 border border-white/5 rounded-lg">
                        <div className="w-full aspect-square bg-[#222] rounded mb-1" />
                        <div className="font-bold text-white/80">Mansfield Boot</div>
                        <div className="text-[#9FCC2E] font-mono text-[9px]">Rs. 48,200</div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedMobileView === 'pdp' && (
                  <div className="space-y-3">
                    <div className="w-full aspect-square bg-neutral-900 rounded-lg flex items-center justify-center">
                      <span className="text-[9px] text-white/40">Standard Product Grid Image</span>
                    </div>
                    <div className="space-y-1">
                      <div className="font-bold text-white uppercase text-[11px]">Falsgrave - Black Calf</div>
                      <div className="text-white/40 font-mono text-[10px]">Rs. 64,300</div>
                    </div>
                    <div className="bg-red-500/5 border border-red-500/20 p-2 rounded space-y-1 relative">
                      <span className="text-[7px] text-red-400 font-bold block">CLUMSY INTERACTION</span>
                      <div className="w-full h-6 bg-white/5 rounded flex justify-between items-center px-2 text-[9px]">
                        <span className="text-white/40">Select Shoe Size</span>
                        <span>▼</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Chat bubble obstacle overlay (visualizes audit analysis) */}
              <div className="absolute bottom-4 right-4 bg-blue-500 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg border border-white/20 animate-bounce cursor-none">
                💬
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// Scene 5: Reconstruction layout portraying the design system (Premium UI)
const Scene5: React.FC = () => {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Add Escape key handler to exit fullscreen naturally for premium UX
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullScreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* Full Width Edge-to-Edge Wireframe Blueprint Showcase (No Spacing, Gap or Margin) */}
      <div className="w-full bg-[#0a0a0c] overflow-hidden block">
        <img 
          src={wireframesImg} 
          alt="Barker Shoes Full Screen Wireframe Blueprint Schematics Map" 
          className="w-full h-auto block object-cover opacity-90 transition-opacity duration-300"
          referrerPolicy="no-referrer"
        />
      </div>

      <section className="min-h-screen py-16 bg-[#070707] text-white overflow-hidden relative border-t border-[#1F2710]">
        {/* Decorative premium line */}
        <div className="absolute left-0 top-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#9FCC2E]/40 to-transparent" />

        <div className="max-w-[1536px] mx-auto px-4 md:px-8 w-full flex flex-col items-center">
        {/* Simplified Sleek Header Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full max-w-[1440px] mb-8 animate-fade-in border-b border-white/5 pb-6">
          <div className="flex flex-col items-center md:items-start space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#9FCC2E] font-bold block">05 / The Design System</span>
            <h2 className="text-xl md:text-2xl font-display font-bold uppercase tracking-tight text-white flex items-center gap-2">
              THE LUXURY DIGITAL ATELIER <span className="text-[#9FCC2E] text-xs font-mono px-2 py-0.5 rounded bg-[#9FCC2E]/10 border border-[#9FCC2E]/20">1440PX FULL WIDTH</span>
            </h2>
          </div>

          {/* Controls Container */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Device Switcher Controls */}
            <div className="flex gap-1 p-1 bg-white/5 border border-white/10 rounded-xl">
              <button
                onClick={() => setDevice('desktop')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                  device === 'desktop' 
                    ? 'bg-[#9FCC2E] text-black shadow-lg shadow-[#9FCC2E]/40' 
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <span>💻 Desktop</span>
              </button>
              <button
                onClick={() => setDevice('mobile')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                  device === 'mobile' 
                    ? 'bg-[#9FCC2E] text-black shadow-lg shadow-[#9FCC2E]/40' 
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <span>📱 Mobile</span>
              </button>
            </div>

            {/* Glowing Maximize/Fullscreen Trigger */}
            <button
              onClick={() => setIsFullScreen(true)}
              className="flex items-center gap-2 bg-[#9FCC2E] hover:bg-[#b0f23d] active:scale-95 text-black px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all shadow-lg hover:shadow-[#9FCC2E]/30 relative group overflow-hidden"
              id="cta-fullscreen-toggle"
            >
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span>⚡ Enter Immersive Fullscreen</span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
              </span>
            </button>
          </div>
        </div>

        {/* Center-aligned Interactive browser/device container */}
        <div className="w-full flex flex-col items-center justify-center max-w-[1440px]">
          
          <AnimatePresence mode="wait">
            {device === 'desktop' ? (
              <motion.div 
                key="macbook-frame"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="w-full relative max-w-[1440px]"
              >
                {/* Laptop Screen Bezel */}
                <div className="bg-[#1C1C1E] border border-white/10 rounded-t-2xl p-3 pb-0 shadow-2xl relative">
                  {/* Outer screen lid border */}
                  <div className="bg-black rounded-t-lg overflow-hidden border border-[#2d2d30] relative shadow-inner">
                    
                    {/* Simulated MacBook Web Camera Notch / Bezel Area */}
                    <div className="bg-black py-1.5 flex items-center justify-center relative">
                      <div className="w-2 h-2 rounded-full bg-[#080808] flex items-center justify-center border border-white/5 relative">
                        <span className="w-1 h-1 rounded-full bg-[#111] border border-emerald-500/20"></span>
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#9FCC2E] animate-pulse"></span>
                      </div>
                    </div>

                    {/* Simulated Browser Chrome Controls */}
                    <div className="bg-[#121212] border-t border-white/10 px-4 py-3 flex items-center justify-between gap-3">
                      <div className="flex gap-1.5 shrink-0">
                        <span className="w-3 h-3 rounded-full bg-red-500/80 block"></span>
                        <span className="w-3 h-3 rounded-full bg-yellow-500/80 block"></span>
                        <span className="w-3 h-3 rounded-full bg-green-500/80 block"></span>
                      </div>
                      
                      <div className="bg-[#1C1C1C] text-white/40 text-[10px] py-1 px-4 rounded-lg flex items-center gap-2 justify-center mx-auto w-full max-w-lg border border-white/5 select-none font-mono">
                        <span className="text-[#9FCC2E] text-[8px]">🔒</span>
                        <span className="truncate">secure.barkershoes.com/ateliers/oxford-no16</span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-white/40 text-xs select-none">
                        <button 
                          onClick={() => setIsFullScreen(true)}
                          className="text-[#9FCC2E] hover:text-white bg-[#9FCC2E]/10 border border-[#9FCC2E]/20 px-2 py-0.5 rounded text-[9px] font-mono font-bold animate-pulse hover:animate-none transition-all"
                        >
                          ⛶ EXPAND
                        </button>
                        <span className="font-bold">⋮</span>
                      </div>
                    </div>

                    {/* Simulated scrollable iframe viewpoint containing figma embeds - Height extended for design system fidelity */}
                    <div className="h-[840px] bg-[#070707] overflow-hidden relative">
                      <iframe
                        style={{ border: "none" }}
                        width="100%"
                        height="100%"
                        src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FpuV10uinCXCCqlktjP4nTH%2FBarker%3Fnode-id%3D0-7423%26t%3D5TGldEPnOyDXa1ki-1%26scaling%3Dmin-zoom%26content-scaling%3Dfixed%26page-id%3D0%253A1"
                        allowFullScreen
                        title="Barker Shoes Figma Prototype Desktop"
                        className="bg-[#070707]"
                      />
                    </div>

                    {/* Bottom MacBook screen chin block */}
                    <div className="bg-black py-1.5 flex items-center justify-center border-t border-white/5 text-center select-none">
                      <span className="text-[7px] text-white/40 tracking-[0.45em] uppercase font-mono font-semibold">B A R K E R • A T E L I E R • P R O</span>
                    </div>

                  </div>
                </div>

                {/* Aluminum Laptop bottom keyboard dock with recessed notch for laptop opener */}
                <div className="relative w-[104%] -left-[2%] h-4 bg-gradient-to-b from-[#2c2c2e] via-[#1c1c1e] to-[#0d0d0e] rounded-b-2xl border-t border-white/15 shadow-2xl flex items-center justify-center z-10 select-none">
                  <div className="w-16 h-[4px] bg-black/95 rounded-b-md"></div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="iphone-frame"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="max-w-[360px] w-full"
              >
                {/* iPhone Body Shell Mock */}
                <div className="bg-[#1C1C1E] rounded-[3.2rem] p-3.5 border border-white/10 shadow-2xl relative overflow-hidden ring-4 ring-white/5">
                  {/* Dynamic Island Notch Overlay */}
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-5.5 bg-black rounded-full z-50 flex items-center justify-between px-2.5 border border-[#2d2d30]">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500/30"></div>
                    <div className="flex gap-1 items-center">
                      <div className="w-1 h-1 rounded-full bg-[#9FCC2E] animate-pulse"></div>
                      <span className="text-[5px] text-white/45 font-mono">1880</span>
                    </div>
                  </div>

                  {/* Rounded Screen Inside */}
                  <div className="bg-black rounded-[2.5rem] overflow-hidden border border-[#2d2d30] relative shadow-inner">
                    
                    {/* Simulated iPhone status bar top */}
                    <div className="bg-[#070707] px-6 pb-2 text-[8px] font-mono text-white/60 flex justify-between items-center select-none pt-4">
                      <span>9:41</span>
                      <div className="flex items-center gap-1">
                        <span>📶</span>
                        <span>5G</span>
                        <span>🔋</span>
                      </div>
                    </div>

                    {/* Simulated mobile browser bar with compact layout */}
                    <div className="bg-[#121212] px-4 py-2 border-b border-white/5 flex items-center justify-between">
                      <div className="bg-[#1C1C1C] text-white/40 text-[9px] py-1 px-3 rounded-lg flex items-center gap-1.5 justify-center w-full max-w-xs border border-white/5 select-none font-mono">
                        <span className="text-[#9FCC2E] text-[7px]">🔒</span>
                        <span className="truncate">barkershoes.com</span>
                      </div>
                      <button 
                        onClick={() => setIsFullScreen(true)}
                        className="text-[9px] text-[#9FCC2E] font-mono font-bold leading-none shrink-0 pl-1"
                      >
                        [⛶]
                      </button>
                    </div>

                    {/* Simulated scrollable viewpoint height containing figma embeds - Screen height adjusted for tall smartphone ratios */}
                    <div className="h-[600px] bg-[#070707] overflow-hidden relative">
                      <iframe
                        style={{ border: "none" }}
                        width="100%"
                        height="100%"
                        src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FpuV10uinCXCCqlktjP4nTH%2FBarker%3Fnode-id%3D0-7423%26t%3D5TGldEPnOyDXa1ki-1%26scaling%3Dmin-zoom%26content-scaling%3Dfixed%26page-id%3D0%253A1"
                        allowFullScreen
                        title="Barker Shoes Figma Prototype Mobile"
                        className="bg-[#070707]"
                      />
                    </div>

                    {/* iPhone bottom home white indicator swipe bar */}
                    <div className="bg-[#070707] py-2.5 flex justify-center items-center select-none">
                      <div className="w-24 h-1.5 bg-white/40 rounded-full"></div>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>

      {/* Immersive Full Screen Overlay */}
      <AnimatePresence>
        {isFullScreen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 bg-[#070707] z-[9999] flex flex-col justify-start overflow-hidden w-screen h-screen font-sans"
            id="fullscreen-canvas-overlay"
          >
            {/* High-fidelity top blur control panel */}
            <div className="w-full bg-[#0a0a0c]/80 backdrop-blur-xl border-b border-white/10 px-4 md:px-6 py-4 flex items-center justify-between shrink-0 select-none shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              
              <div className="flex items-center gap-3">
                <span className="font-display font-black text-xs uppercase tracking-[0.25em] text-[#9FCC2E] flex items-center gap-2">
                  BARKER SHOWROOM <span className="text-white/45 font-mono text-[10px] font-light hidden sm:inline">ATELIER DIRECT STAGE</span>
                </span>
                <span className="hidden sm:inline-block h-3.5 w-[1px] bg-white/10" />
                <span className="hidden sm:inline-block text-[9px] font-mono text-white/50 tracking-wider">
                  UK 1400PX HI-FI LAYOUT VIEWPORT
                </span>
              </div>

              {/* Central Quick View Switcher inside Fullscreen */}
              <div className="flex gap-1.5 bg-black/60 p-1 rounded-xl border border-white/5 text-[11px] font-mono">
                <button
                  onClick={() => setDevice('desktop')}
                  className={`px-3 py-1 rounded-lg transition-all font-bold ${device === 'desktop' ? 'bg-[#9FCC2E] text-black' : 'text-white/60 hover:text-white'}`}
                >
                  Laptop Style
                </button>
                <button
                  onClick={() => setDevice('mobile')}
                  className={`px-3 py-1 rounded-lg transition-all font-bold ${device === 'mobile' ? 'bg-[#9FCC2E] text-black' : 'text-white/60 hover:text-white'}`}
                >
                  Smartphone Style
                </button>
              </div>

              {/* Close Icon / Button with highly prominent visual highlights to capture emphasis */}
              <button
                onClick={() => setIsFullScreen(false)}
                className="flex items-center gap-2 bg-[#9FCC2E] hover:bg-[#b5f542] text-black py-2.5 px-5 rounded-xl text-xs font-mono font-black uppercase tracking-wider transition-all scale-100 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(159,204,46,0.3)] relative overflow-hidden group border border-[#a6e026] cursor-pointer"
                id="fullscreen-close-action"
                title="Exit Interactive Stage (Esc)"
              >
                {/* Pulse Glow Effect */}
                <span className="absolute inset-0 rounded-xl bg-[#9FCC2E]/30 animate-ping duration-1000 group-hover:scale-125" />
                <span>✕ CLOSE FULLSCREEN</span>
                <span className="text-[10px] opacity-60 font-mono font-medium hidden md:inline-block border border-black/20 rounded px-1.5 pb-0.5 bg-black/5 ml-1">ESC</span>
              </button>
              
            </div>

            {/* Immersive Prototype View Area */}
            <div className="w-full h-full bg-[#070707] flex items-center justify-center relative overflow-hidden p-0 sm:p-2">
              <AnimatePresence mode="wait">
                {device === 'desktop' ? (
                  <motion.div 
                    key="fs-desktop-viewport"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="w-full h-full max-w-[1440px] max-h-[92vh] flex flex-col rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black"
                  >
                    {/* Simulated browser status/address window inside fullscreen */}
                    <div className="bg-[#121212] px-6 py-2.5 border-b border-white/10 flex items-center justify-between shrink-0 font-mono text-[10px]">
                      <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-white/10 block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-white/10 block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#9FCC2E]/40 block"></span>
                      </div>
                      <div className="bg-black/40 text-white/50 px-6 py-1 rounded-md text-[9px] w-full max-w-md text-center border border-white/5">
                        ✨ Fullscreen interactive showroom: figma.com/proto/puV10uinCXCCqlktjP4nTH/Barker
                      </div>
                      <div className="text-white/40">1440 × 900</div>
                    </div>

                    <div className="flex-grow w-full relative">
                      <iframe
                        style={{ border: "none" }}
                        width="100%"
                        height="100%"
                        src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FpuV10uinCXCCqlktjP4nTH%2FBarker%3Fnode-id%3D0-7423%26t%3D5TGldEPnOyDXa1ki-1%26scaling%3Dmin-zoom%26content-scaling%3Dfixed%26page-id%3D0%253A1"
                        allowFullScreen
                        title="Barker Shoes Figma Prototype Desktop Fullscreen"
                        className="bg-[#070707] w-full h-full"
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="fs-mobile-viewport"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="w-full max-w-[420px] h-[92vh] sm:rounded-3xl border border-white/15 overflow-hidden shadow-2xl bg-black relative animate-fade-in"
                  >
                    {/* Compact phone header inside fullscreen */}
                    <div className="bg-[#0d0d0f] px-6 py-3 border-b border-white/10 flex justify-between items-center text-[10px] font-mono text-white/40">
                      <span>📱 PHONE STAGE</span>
                      <span>100% SCALE</span>
                    </div>

                    <div className="w-full h-[calc(100%-38px)] relative">
                      <iframe
                        style={{ border: "none" }}
                        width="100%"
                        height="100%"
                        src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FpuV10uinCXCCqlktjP4nTH%2FBarker%3Fnode-id%3D0-7423%26t%3D5TGldEPnOyDXa1ki-1%26scaling%3Dmin-zoom%26content-scaling%3Dfixed%26page-id%3D0%253A1"
                        allowFullScreen
                        title="Barker Shoes Figma Prototype Mobile Fullscreen"
                        className="bg-[#070707] w-full h-full"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
          </motion.div>
        )}
      </AnimatePresence>
    </section>
    </>
  );
};



export const BarkerShoesCaseStudy: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [activeChapter, setActiveChapter] = useState('intro');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const chap = entry.target.getAttribute('data-chapter');
            if (chap) {
              setActiveChapter(chap);
            }
          }
        });
      },
      {
        root: null,
        threshold: 0.1,
        rootMargin: "-25% 0px -40% 0px"
      }
    );

    const elements = document.querySelectorAll('[data-chapter]');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleScrollToChapter = (id: string) => {
    const el = document.querySelector(`[data-chapter="${id}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative w-full bg-[#070707] min-h-screen text-white font-sans selection:bg-[#9FCC2E] selection:text-black">
      
      {/* FLOATING TEXTUAL NARRATIVE MAP (Left Column HUD - Desktop Only) */}
      <motion.div 
        initial={{ x: -25, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-start gap-1.5 select-none pointer-events-auto border-l border-white/5 pl-6 py-4"
      >
        <span className="text-[8px] uppercase tracking-[0.25em] text-[#9FCC2E] font-mono mb-4 block font-black opacity-80">
          Case Depth
        </span>
        {CHAPTERS.map((chap) => {
          const isActive = activeChapter === chap.id;
          return (
            <button
              key={chap.id}
              onClick={() => handleScrollToChapter(chap.id)}
              className="group flex flex-col items-start py-1.5 outline-none text-left"
            >
              <div className="flex items-center gap-3">
                <span className={`font-mono text-[9px] font-bold tracking-wider transition-colors duration-300 ${
                  isActive ? 'text-[#9FCC2E]' : 'text-white/20 group-hover:text-white/60'
                }`}>
                  {chap.num}
                </span>
                <span className={`font-sans text-[11px] font-bold tracking-tight uppercase transition-all duration-300 ${
                  isActive ? 'text-white font-semibold translate-x-1' : 'text-white/20 group-hover:text-white/60 group-hover:translate-x-0.5'
                }`}>
                  {chap.title}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="activeBarkerDepthIndicatorGlow"
                    className="w-1.5 h-1.5 rounded-full bg-[#9FCC2E] shadow-[0_0_8px_#9FCC2E]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </motion.div>

      {/* Close Back CTA button */}
      <button
        onClick={onClose}
        className="fixed top-6 right-6 md:top-8 md:right-8 p-0 w-12 h-12 flex items-center justify-center bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/20 transition-all z-50 group hover:rotate-90 shadow-lg"
        aria-label="Back to showcase list"
      >
        <X className="w-5 h-5 text-white" />
      </button>

      {/* FOREGROUND SCROLLING SCENES */}
      <div className="relative z-10 w-full bg-[#070707] block">
        <div data-chapter="intro">
          <Scene1 />
        </div>
        <div data-chapter="friction">
          <Scene2 />
        </div>
        <div data-chapter="affinity">
          <Scene3 />
        </div>
        <div data-chapter="diagnostics">
          <Scene4 />
        </div>
        <div data-chapter="system">
          <Scene5 />
        </div>
        {/* Outro Exit Panel */}
        <div className="w-full py-20 bg-[#070707] flex flex-col items-center justify-center border-t border-white/5 text-center px-4">
          <button 
            onClick={onClose}
            className="px-8 py-4 bg-[#9FCC2E] text-black font-mono font-bold uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-all rounded-full shadow-xl hover:scale-105 active:scale-95"
          >
            Exit Barker Case Study
          </button>
        </div>
      </div>

    </div>
  );
};
