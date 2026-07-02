import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Waves from './Waves';
import BubbleMenu from './BubbleMenu';
import { AboutOverlay } from './AboutOverlay';

export const Hero: React.FC = () => {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef1 = useRef<HTMLHeadingElement>(null);
  const headlineRef2 = useRef<HTMLHeadingElement>(null);
  const headlineRef3 = useRef<HTMLHeadingElement>(null);
  const headlineRef4 = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Animations removed for simplicity
  }, []);

  const SplitText = ({ text, className = "" }: { text: string, className?: string }) => {
    return (
      <span className={`inline-flex ${className}`}>
        {text}
      </span>
    );
  };

  return (
    <div ref={containerRef} className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden px-6 py-6 md:px-12 md:py-10">
      <Waves 
        lineColor="rgba(255, 255, 255, 0.3)" 
        backgroundColor="transparent" 
        waveSpeedX={0.03}
        waveSpeedY={0.01}
        waveAmpX={30}
        waveAmpY={15}
        friction={0.9}
        tension={0.01}
        maxCursorMove={120}
        xGap={14}
        yGap={36}
      />
      
      {/* Header handled by BubbleMenu */}
      <BubbleMenu
        logo={<span className="font-display font-bold text-xl tracking-tighter text-text-primary px-3">Srikanth</span>}
        useFixedPosition={true}
        menuBg="var(--color-text-secondary)"
        menuContentColor="var(--color-text-primary)"
        items={[
          {
            label: 'about',
            href: '#',
            ariaLabel: 'About',
            rotation: 8,
            onClick: () => setIsAboutOpen(true),
            hoverStyles: { bgColor: 'var(--color-surface-strong)', textColor: '#ffffff' }
          },
          {
            label: 'projects',
            href: '#projects',
            ariaLabel: 'Projects',
            rotation: 8,
            onClick: (e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            },
            hoverStyles: { bgColor: 'var(--color-surface-strong)', textColor: '#ffffff' }
          },
          {
            label: 'contact',
            href: '#',
            ariaLabel: 'Contact',
            rotation: -8,
            hoverStyles: { bgColor: 'var(--color-surface-strong)', textColor: '#ffffff' }
          }
        ]}
      />

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex flex-col justify-center mt-12 md:mt-20">
        
        {/* Stats Row */}
        <div ref={statsRef} className="flex flex-col md:flex-row justify-between w-full border-b border-white/20 pb-4 mb-8 text-xs font-light tracking-wide uppercase">
            
        </div>

        {/* Headlines */}
        <div className="flex flex-col font-display uppercase font-extrabold tracking-tight mt-12 md:mt-24 w-full text-left">
            <h1 ref={headlineRef1} className="text-text-secondary text-[11vw] md:text-[8.5vw] leading-[0.85] w-full whitespace-nowrap">
               <SplitText text="TURNING COMPLEXITY" />
            </h1>
            <h1 ref={headlineRef2} className="text-surface-strong text-[11vw] md:text-[8.5vw] leading-[0.85] w-full mt-2 md:mt-4 text-left ml-[5vw] md:ml-[10vw] whitespace-nowrap">
               <SplitText text="INTO SOMETHING" />
            </h1>
            <h1 ref={headlineRef3} className="text-text-secondary text-[11vw] md:text-[8.5vw] leading-[0.85] w-full mt-2 md:mt-4 text-left whitespace-nowrap">
               <SplitText text="USERS LOVE." />
            </h1>
        </div>
      </main>
      
      <AboutOverlay isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </div>
  );
};
