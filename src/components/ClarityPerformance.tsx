import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ComplexityToClaritySection } from './ComplexityToClaritySection';

gsap.registerPlugin(ScrollTrigger);

export const ClarityPerformance: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const plusRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=100%', // pin for 100% of viewport height
          scrub: true,
          pin: true,
          pinSpacing: false, // Prevents pushing down the next section
        }
      });

      tl.to('.text-fade', {
        opacity: 0,
        scale: 0.9,
        duration: 0.3,
        ease: 'power1.inOut'
      }, 0);

      // Frame 1: Scale up the + to strictly fill the screen with white
      tl.to(plusRef.current, {
        scale: 250,
        opacity: 1,
        duration: 1,
        ease: 'power2.in'
      }, 0);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#1a1c1a] flex items-center justify-center pointer-events-auto z-40">
        {/* Grid Background */}
        <div className="absolute inset-0 pointer-events-none flex w-full overflow-hidden" aria-hidden="true">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className={`flex-1 h-full ${i !== 6 ? 'border-r border-[#ffffff0a]' : ''}`} />
          ))}
        </div>
        {/* Initial Text */}
        <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center z-10 font-display text-[14vw] md:text-[6vw] lg:text-[7vw] font-bold uppercase tracking-tighter leading-none whitespace-nowrap">
          <div className="text-fade md:mr-[3vw] mb-[2vw] md:mb-0 relative pointer-events-auto cursor-default text-[#6ee7b7] font-display text-[14vw] md:text-[6vw] lg:text-[7vw] font-bold uppercase tracking-tighter leading-none">
             Complexity
          </div>
          <div ref={plusRef} className="text-white flex items-center justify-center relative z-10 leading-none pointer-events-none">
              <svg width="0.8em" height="0.8em" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 9V1H15V9H23V15H15V23H9V15H1V9H9Z" />
              </svg>
          </div>
          <div className="text-fade md:ml-[3vw] mt-[2vw] md:mt-0 pointer-events-auto cursor-default text-[#10b981] font-display text-[14vw] md:text-[6vw] lg:text-[7vw] font-bold uppercase tracking-tighter leading-none">
             Clarity
          </div>
        </div>
      </div>

      <ComplexityToClaritySection />
    </>
  );
};
