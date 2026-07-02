import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import FlowingMenu from './FlowingMenu';
import { Github, Twitter, Linkedin, Mail, ArrowUpRight, X } from 'lucide-react';
import { DeutscheTelekomCaseStudy } from './DeutscheTelekomCaseStudy';
import { BarkerShoesCaseStudy } from './BarkerShoesCaseStudy';
import wireframesImg from '../assets/images/wireframes.png';

export const ComplexityToClaritySection: React.FC = () => {
  const spacerRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const demoItems = [
    { link: '#', text: 'Deutsche Telekom', image: wireframesImg, onClick: () => setActiveProject('Deutsche Telekom') },
    { link: '#', text: 'Barker Shoes', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=2070&auto=format&fit=crop', onClick: () => setActiveProject('Barker Shoes')  },
    { link: '#', text: 'Logistics AI', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop', onClick: () => setActiveProject('Logistics AI')  },
    { link: '#', text: 'Fintech Portal', image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=2070&auto=format&fit=crop', onClick: () => setActiveProject('Fintech Portal')  }
  ];

  const { scrollYProgress } = useScroll({
    target: spacerRef,
    offset: ["start end", "end end"]
  });

  // Wow factor transforms
  const footerScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const footerOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const footerY = useTransform(scrollYProgress, [0, 1], [150, 0]);
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ["-0.05em", "0em"]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [45, 0]);

  return (
    <div id="projects" className="relative w-full bg-[#E6E6E6]">
      {/* BACKGROUND STICKY FOOTER REVEAL */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-between z-0 overflow-hidden bg-[#E6E6E6] text-black px-4 md:px-12 py-12 md:py-24">
        
        {/* Top Header area of footer */}
        <motion.div 
          style={{ opacity: footerOpacity, y: useTransform(scrollYProgress, [0,1], [50, 0]) }}
          className="w-full max-w-7xl mx-auto flex justify-between items-center"
        >
           <span className="font-mono text-xs uppercase tracking-widest text-black/40">Available for Work</span>
           <span className="font-mono text-xs uppercase tracking-widest text-black/40">© {new Date().getFullYear()}</span>
        </motion.div>

        {/* Massive Center Text */}
        <motion.div 
          style={{ 
            scale: footerScale, 
            opacity: footerOpacity,
            rotateX: rotateX,
             transformPerspective: 1000
          }} 
          className="flex flex-col items-center justify-center flex-grow w-full perspective-[1000px]"
        >
          <motion.h1 
            style={{ letterSpacing }}
            className="font-display text-[15vw] md:text-[16vw] font-bold text-black uppercase leading-none text-center"
          >
            Let's Talk
          </motion.h1>
          <p className="text-black/60 tracking-[0.2em] font-mono uppercase text-xs md:text-sm mt-8 max-w-sm text-center">
            Pushing boundaries in design and engineering.
          </p>
          
          <a href="mailto:srikanthrajj@gmail.com" className="mt-12 group flex items-center gap-4 bg-black text-white px-8 py-4 rounded-full font-mono text-sm uppercase tracking-wider hover:bg-[#0E402D] transition-colors">
            Start a project
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>

        {/* Bottom Socials */}
        <motion.div 
          style={{ opacity: footerOpacity, y: useTransform(scrollYProgress, [0,1], [50, 0]) }}
          className="w-full max-w-7xl mx-auto flex justify-between items-end border-t border-black/10 pt-8"
        >
           <div className="flex flex-col gap-2">
             <span className="font-mono text-xs text-black/50 uppercase tracking-widest">Connect</span>
             <div className="flex gap-4">
               <a href="#" className="p-3 bg-black/5 rounded-full hover:bg-black hover:text-white transition-colors">
                 <Twitter className="w-5 h-5" />
               </a>
               <a href="#" className="p-3 bg-black/5 rounded-full hover:bg-black hover:text-white transition-colors">
                 <Github className="w-5 h-5" />
               </a>
               <a href="#" className="p-3 bg-black/5 rounded-full hover:bg-black hover:text-white transition-colors">
                 <Linkedin className="w-5 h-5" />
               </a>
             </div>
           </div>
           
           <div className="flex flex-col gap-2 items-end">
             <span className="font-mono text-xs text-black/50 uppercase tracking-widest">Location</span>
             <span className="font-sans text-sm md:text-base font-medium">Remote / Global</span>
           </div>
        </motion.div>

      </div>

      {/* FOREGROUND SCROLLING CONTENT */}
      <div className="relative z-10 w-full block">
        <div className="bg-white min-h-screen flex flex-col pb-0">
          
          {/* STORY SECTION */}
          <div className="max-w-4xl mx-auto px-4 md:px-12 pt-12 pb-20 flex flex-col items-center text-center relative z-10 w-full bg-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "0px", amount: 0.2 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-[#0E402D] mb-8 leading-[1.1]">
                Subtracting the Noise. <br/><span className="text-[#0E402D]/50">Keeping what matters.</span>
              </h2>
            </motion.div>
            
            <div className="space-y-16 mt-20 text-xl md:text-3xl font-medium text-[#0E402D]/90 leading-normal max-w-3xl mx-auto text-center text-balance overflow-visible w-full">
              {/* Complexity is Unavoidable */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-50px", amount: "some" }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="space-y-2"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-[#0E402D]/50 block mb-2">The Reality</span>
                <h3 className="font-display text-4xl md:text-6xl font-extrabold uppercase text-[#0E402D] tracking-tight">
                  Complexity is <span className="underline decoration-wavy decoration-[#0E402D]/30 underline-offset-8">Unavoidable</span>.
                </h3>
              </motion.div>

              {/* Stakeholders, Systems, etc. */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-50px", amount: "some" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-wrap justify-center items-center gap-3 py-4 max-w-2xl mx-auto"
              >
                {[
                  { name: 'Stakeholders', color: 'bg-slate-50 text-slate-700 border-slate-200/60 rotate-1' },
                  { name: 'Systems', color: 'bg-[#0E402D]/5 text-[#0E402D] border-[#0E402D]/10 -rotate-1' },
                  { name: 'Workflows', color: 'bg-indigo-50 text-indigo-700 border-indigo-200/60 rotate-2' },
                  { name: 'Constraints', color: 'bg-teal-50 text-teal-700 border-teal-200/60 -rotate-2' },
                  { name: 'Priorities', color: 'bg-amber-50 text-amber-700 border-amber-200/60 rotate-1' }
                ].map((item, idx) => (
                  <span 
                    key={idx} 
                    className={`inline-flex items-center px-5 py-2 rounded-xl border shadow-sm text-sm md:text-lg font-mono hover:rotate-0 transition-all duration-300 ${item.color}`}
                  >
                    {item.name}
                  </span>
                ))}
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-50px", amount: "some" }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-base md:text-xl font-normal text-[#0E402D]/60 max-w-xl mx-auto"
              >
                These are the realities behind every product.
              </motion.p>
              
              {/* My Job Statement */}
              <div className="space-y-6 pt-4">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ margin: "-50px", amount: "some" }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-lg md:text-2xl font-medium text-[#0E402D]/55"
                >
                  My job isn't to remove <span className="relative inline-block"><span className="relative z-10 line-through decoration-[#0E402D]/35 decoration-2">complexity</span></span>.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ margin: "-50px", amount: "some" }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="text-2xl md:text-4xl font-extrabold text-[#0E402D] tracking-tight uppercase"
                >
                  My job is to <span className="px-5 py-2 bg-[#0E402D] text-white rounded-2xl shadow-lg inline-block rotate-1">create clarity</span>.
                </motion.p>
              </div>

              {/* Final Statement Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ margin: "-50px", amount: "some" }}
                transition={{ duration: 0.8, delay: 0.6, type: "spring", bounce: 0.3 }}
                className="mt-20 relative p-8 md:p-12 bg-white rounded-[2rem] border border-[#0E402D]/10 shadow-[0_20px_50px_-12px_rgba(14,64,45,0.08)] before:absolute before:-inset-2 before:-z-10 before:rounded-[2.5rem] before:bg-gradient-to-b before:from-[#0E402D]/5 before:to-transparent text-left md:text-center w-full"
              >
                <p className="text-xl md:text-2xl font-sans font-normal leading-relaxed text-[#0E402D]/80">
                  By <span className="font-semibold text-[#0E402D]">organizing information</span>, <span className="font-semibold text-[#0E402D]">simplifying decisions</span>, and focusing on <span className="font-semibold text-[#0E402D]">what matters most</span>, I help transform complex systems into experiences people can understand, trust, and use with confidence.
                </p>
              </motion.div>
            </div>
          </div>

          {/* FLOWING MENU SECTION */}
          <div className="w-full pt-12 pb-0">
             <div className="max-w-[1400px] mx-auto px-4 md:px-12 mb-12">
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0E402D]/15 pb-8">
                 <h3 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#0E402D] leading-none m-0 p-0 relative inline-block">
                   <span className="relative z-10">Featured Work</span>
                   <span className="absolute bottom-0 md:bottom-2 left-0 w-[105%] h-[30%] bg-[#bbf7d0] -z-10 -rotate-1 origin-left"></span>
                 </h3>
                 <p className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-[#0E402D]/50 max-w-[200px] text-left md:text-right">
                   Selected Case Studies & Projects
                 </p>
               </div>
             </div>
             <div className="w-full h-[600px] relative mt-12 bg-[#120F17] overflow-hidden">
               <FlowingMenu 
                items={demoItems} 
                speed={15}
                bgColor="#120F17"
                textColor="#ffffff"
                marqueeBgColor="#f4f4f4"
                marqueeTextColor="#120F17"
                borderColor="rgba(255,255,255,0.1)"
               />
             </div>
           </div>

        </div>

        {/* TRANSPARENT SPACER FOR REVEAL */}
        <div ref={spacerRef} className="h-screen w-full bg-transparent">
           {/* Empty div provides the scroll height for the sticky footer behind it to be revealed */}
        </div>

      </div>

      {/* Full Screen Overlay for active project */}
      <AnimatePresence>
        {activeProject === 'Deutsche Telekom' && (
          <motion.div 
            key="dt-case-study"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[9999] bg-black overflow-y-auto w-full h-full overscroll-none"
            data-lenis-prevent
          >
            <button
              onClick={() => setActiveProject(null)}
              className="fixed top-6 left-6 md:top-10 md:left-12 p-0 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/20 transition-colors shadow-sm z-50 group mix-blend-difference"
              aria-label="Close project details"
            >
              <X className="w-6 h-6 md:w-7 md:h-7 text-white group-hover:scale-110 transition-transform" />
            </button>
            <DeutscheTelekomCaseStudy onClose={() => setActiveProject(null)} />
          </motion.div>
        )}
        {activeProject === 'Barker Shoes' && (
          <motion.div 
            key="barker-case-study"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[9999] bg-[#070707] overflow-y-auto w-full h-full text-white overscroll-none"
            data-lenis-prevent
          >
            <BarkerShoesCaseStudy onClose={() => setActiveProject(null)} />
          </motion.div>
        )}
        {activeProject && activeProject !== 'Deutsche Telekom' && activeProject !== 'Barker Shoes' && (
          <motion.div 
            key="generic-case-study"
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[9999] bg-[#f4f4f4] flex flex-col items-center justify-center p-8 md:p-16 overflow-y-auto w-full h-full"
            data-lenis-prevent
          >
            <button
              onClick={() => setActiveProject(null)}
              className="fixed top-6 left-6 md:top-10 md:left-12 p-0 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-white rounded-full border border-[#0E402D]/10 hover:bg-[#0E402D]/5 transition-colors shadow-sm z-50 group"
              aria-label="Close project details"
            >
              <X className="w-6 h-6 md:w-7 md:h-7 text-[#0E402D] group-hover:scale-110 transition-transform" />
            </button>
            
            <div className="max-w-4xl w-full mx-auto space-y-8">
              <h2 className="text-4xl md:text-6xl font-display font-medium text-[#0E402D]">
                {activeProject}
              </h2>
              <div className="w-20 h-1 bg-[#0E402D] opacity-20"></div>
              <p className="text-xl md:text-2xl font-light text-[#0E402D]/80 leading-relaxed">
                Project details are coming soon. This space is designed to showcase the strategic methodology and results.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-8 border-t border-[#0E402D]/10 text-sm">
                <div>
                   <p className="opacity-50 text-[#0E402D] mb-1">Role</p>
                   <p className="font-medium text-[#0E402D]">Lead Designer</p>
                </div>
                <div>
                   <p className="opacity-50 text-[#0E402D] mb-1">Timeline</p>
                   <p className="font-medium text-[#0E402D]">2023</p>
                </div>
                <div>
                   <p className="opacity-50 text-[#0E402D] mb-1">Platform</p>
                   <p className="font-medium text-[#0E402D]">Enterprise Web</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};


