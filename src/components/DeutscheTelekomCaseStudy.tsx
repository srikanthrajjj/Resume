import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ArrowDown, Smartphone, Wifi, Activity, ArrowRight, Shield, Github, Twitter, Linkedin, ArrowUpRight, X, Minimize2, Maximize2, User, PawPrint, AlertTriangle } from 'lucide-react';
import wireframesImg from '../assets/images/wireframes.png';
import discoverEmpathizeImg from '../assets/images/discover_empathize.png';
import homesenseVideo from '../assets/images/homesense.mp4';
import CircularGallery from './CircularGallery';

const Scene1: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="h-screen relative flex items-center justify-center overflow-hidden pt-20 bg-[#000000]">
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0 flex items-center justify-end overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/80 to-[#000] z-10" />
         
         {/* Floating Designs of Mobile Screens */}
         <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-1/2 h-full px-6 flex items-center justify-center z-0 md:opacity-50 opacity-20 pointer-events-none">
           <div className="relative w-full h-full flex items-center justify-center scale-90 md:scale-100">
             
             {/* Screen 1: Signal Heatmap */}
             <motion.div
               initial={{ opacity: 0, x: 100, y: 60, rotate: -6 }}
               animate={{ opacity: 1, x: 0, y: 0, rotate: -12 }}
               transition={{ duration: 1.4, delay: 0.4, ease: "easeOut" }}
               className="absolute w-[200px] md:w-[240px] aspect-[9/19] rounded-[2rem] overflow-hidden border border-white/20 shadow-[-20px_20px_50px_rgba(0,0,0,0.8)] -translate-x-[20%] -translate-y-12"
             >
               <img src="https://i.ibb.co/LDxVfCyQ/image-4.png" alt="Signal Heatmap Screen" className="w-full h-full object-cover" />
             </motion.div>

             {/* Screen 2: Central Welcome Overview */}
             <motion.div
               initial={{ opacity: 0, scale: 0.85, y: 100 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               transition={{ duration: 1.6, delay: 0.6, ease: "easeOut" }}
               className="absolute w-[220px] md:w-[260px] aspect-[9/19] rounded-[2rem] overflow-hidden border border-white/30 shadow-[-10px_30px_60px_rgba(0,0,0,0.9)] z-20 translate-x-4 translate-y-10"
             >
               <img src="https://i.ibb.co/YBQhCLSN/welcome.png" alt="Welcome App Screen" className="w-full h-full object-cover" />
             </motion.div>

             {/* Screen 3: Diagnostics List */}
             <motion.div
               initial={{ opacity: 0, x: -80, y: -60, rotate: 8 }}
               animate={{ opacity: 1, x: 0, y: 0, rotate: 10 }}
               transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
               className="absolute w-[180px] md:w-[220px] aspect-[9/19] rounded-[2rem] overflow-hidden border border-white/15 shadow-[-5px_15px_40px_rgba(0,0,0,0.7)] z-10 translate-x-[45%] -translate-y-[15%]"
             >
               <img src="https://i.ibb.co/Z6pYN7z1/image-3.png" alt="Diagnostics Screen" className="w-full h-full object-cover" />
             </motion.div>

           </div>
         </div>
      </motion.div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center h-full w-full">
         <motion.h1 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
           className="text-5xl md:text-8xl lg:text-[8rem] font-display font-bold uppercase tracking-tighter leading-[0.85] text-white max-w-5xl"
         >
           Home should <br className="hidden md:block" /> feel close, <br />
           <span className="text-[#9FCC2E]">even when <br className="hidden md:block" /> you're far away.</span>
         </motion.h1>
         <motion.p 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1, delay: 1 }}
           className="mt-12 text-xl md:text-2xl font-light text-white/70 max-w-xl border-l-[3px] border-[#5A6650] pl-6"
         >
           Helping users stay aware of what matters most.
         </motion.p>
      </div>
      {/* Scroll indicator removed to clean up the workspace focus */}
    </section>
  )
}

const Scene2: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  
  const q1Opacity = useTransform(scrollYProgress, [0.05, 0.15], [0, 1]);
  const q1Y = useTransform(scrollYProgress, [0.05, 0.15], [20, 0]);
  const q2Opacity = useTransform(scrollYProgress, [0.25, 0.35], [0, 1]);
  const q2Y = useTransform(scrollYProgress, [0.25, 0.35], [20, 0]);
  const q3Opacity = useTransform(scrollYProgress, [0.45, 0.55], [0, 1]);
  const q3Y = useTransform(scrollYProgress, [0.45, 0.55], [20, 0]);
  const q4Opacity = useTransform(scrollYProgress, [0.65, 0.75], [0, 1]);
  const q4Y = useTransform(scrollYProgress, [0.65, 0.75], [20, 0]);

  const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.15, 0.15, 0]);

  return (
    <section ref={ref} className="h-[400vh] relative bg-[#000000]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
         <motion.div 
           style={{ opacity: bgOpacity }}
           className="absolute inset-0 flex items-center justify-center z-0"
         >
           <img src="https://images.unsplash.com/photo-1542314831-c53cd4b85ca4?q=80&w=2070&auto=format&fit=crop" alt="Empty house" className="w-full h-full object-cover grayscale mix-blend-screen" />
           <div className="absolute inset-0 bg-[#000000]/80" />
         </motion.div>
         
         <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 w-full">
           <h2 className="text-[#9FCC2E] font-mono text-sm tracking-[0.2em] font-bold uppercase mb-16 border-b border-[#295135] pb-4 inline-block">The Problem</h2>
           
           <div className="space-y-12 md:space-y-20">
             <motion.div style={{ opacity: q1Opacity, y: q1Y }} className="text-3xl md:text-5xl lg:text-6xl font-display font-medium tracking-tight text-white/90">
               Did my child arrive home?
             </motion.div>
             <motion.div style={{ opacity: q2Opacity, y: q2Y }} className="text-3xl md:text-5xl lg:text-6xl font-display font-medium tracking-tight text-white/70 ml-0 md:ml-12">
               Is my pet okay?
             </motion.div>
             <motion.div style={{ opacity: q3Opacity, y: q3Y }} className="text-3xl md:text-5xl lg:text-6xl font-display font-medium tracking-tight text-white/50 ml-0 md:ml-24">
               Did someone enter the house?
             </motion.div>
             <motion.div style={{ opacity: q4Opacity, y: q4Y }} className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-[#9FCC2E] ml-0 md:ml-36">
               Was that expected?
             </motion.div>
           </div>
         </div>
      </div>
    </section>
  )
}

interface SignalNode {
  id: number;
  label: string;
  type: string;
  x: number; // percentage x
  y: number; // percentage y
  frequency: string;
  data: string;
  signalStrength: string;
}

const Scene3: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  
  // Parallax layers for subtle ambient coordinates
  const y1 = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-80, 180]);
  const slowY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const signalNodes: SignalNode[] = [
    { id: 1, label: "Smart Front Lock", type: "Security Lock", x: 15, y: 22, frequency: "868 MHz", data: "State: Securely Closed", signalStrength: "92%" },
    { id: 2, label: "Living Room Cam", type: "HD Camera Feed", x: 82, y: 18, frequency: "5.0 GHz WI-FI", data: "FrameRate: 30fps", signalStrength: "78%" },
    { id: 3, label: "Hallway Extender", type: "Mesh AP Relay", x: 20, y: 72, frequency: "2.4 GHz WI-FI", data: "Bandwidth: 154 Mbps", signalStrength: "99%" },
    { id: 4, label: "Central Router Hub", type: "Core Gateway", x: 85, y: 78, frequency: "6.0 GHz WI-FI", data: "Active leases: 12", signalStrength: "100%" },
    { id: 5, label: "Pet Beacon Tracker", type: "Bluetooth LE tag", x: 48, y: 12, frequency: "BLE Beacon", data: "Proximity: Close", signalStrength: "64%" },
    { id: 6, label: "Thermostat Control", type: "IoT Temperature Sensor", x: 52, y: 85, frequency: "Zigbee", data: "Temp: 21.4°C", signalStrength: "85%" }
  ];

  return (
    <section ref={ref} className="h-[200vh] relative bg-[#0B2E21] md:bg-[#0E402D] transition-colors duration-1000">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden px-6 md:px-12">
        
        {/* INTERACTIVE SIGNAL NODES SYSTEM & SVG MESH LINES */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Draw direct connecting mesh lines from the active node to other close nodes */}
            {activeNode !== null && (
              <>
                {signalNodes.map((target) => {
                  if (target.id === activeNode) return null;
                  const source = signalNodes.find(n => n.id === activeNode)!;
                  return (
                    <motion.line
                      key={`line-${source.id}-${target.id}`}
                      x1={`${source.x}%`}
                      y1={`${source.y}%`}
                      x2={`${target.x}%`}
                      y2={`${target.y}%`}
                      stroke="#9FCC2E"
                      strokeWidth="1.5"
                      strokeDasharray="4,6"
                      initial={{ strokeDashoffset: 0, opacity: 0 }}
                      animate={{ strokeDashoffset: -50, opacity: [0.1, 0.45, 0.1] }}
                      transition={{ 
                        strokeDashoffset: { repeat: Infinity, duration: 4, ease: "linear" },
                        opacity: { repeat: Infinity, duration: 2, ease: "easeInOut" }
                      }}
                    />
                  );
                })}
              </>
            )}
            
            {/* Soft Ambient Mesh Grid lines */}
            <path 
              d="M 10 10 L 90 90 M 10 90 L 90 10" 
              stroke="white" 
              strokeWidth="0.5" 
              className="opacity-[0.04]"
            />
          </svg>
        </div>

        {/* Floating background coordinates labels showing density */}
        <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none font-mono text-[10px] md:text-xs text-[#9FCC2E] uppercase font-bold tracking-[0.25em] leading-none">
          <div className="w-full h-full max-w-7xl relative mx-auto">
            <motion.div style={{ y: y1 }} className="absolute top-[15%] left-[25%]">SSID: HomeNetwork_5G</motion.div>
            <motion.div style={{ y: y2 }} className="absolute top-[28%] right-[30%] opacity-60">FRAGMENTS_LOST: 0.04%</motion.div>
            <motion.div style={{ y: slowY }} className="absolute top-[45%] left-[15%]">BEACON_INTERVAL: 100ms</motion.div>
            <motion.div style={{ y: y1 }} className="absolute top-[68%] right-[35%]">ZIGBEE_CHANNEL: 15</motion.div>
            <motion.div style={{ y: y2 }} className="absolute top-[82%] left-[45%] opacity-40">CARRIER_RSSI: -54dBm</motion.div>
          </div>
        </div>

        {/* ACTIVE FLOATING INTERACTIVE TARGETS */}
        <div className="absolute inset-0 z-20 pointer-events-auto">
          <div className="w-full h-full max-w-7xl mx-auto relative">
            {signalNodes.map((node) => {
              const isHovered = activeNode === node.id;
              return (
                <div
                  key={node.id}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer z-30"
                  onMouseEnter={() => setActiveNode(node.id)}
                  onMouseLeave={() => setActiveNode(null)}
                >
                  {/* Pulse Circles */}
                  <div className="relative w-8 h-8 flex items-center justify-center">
                    <motion.div 
                      className="absolute inset-0 rounded-full bg-[#9FCC2E]/25"
                      animate={{ scale: isHovered ? [1, 2.5, 1] : [1, 1.8, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div 
                      className="absolute w-4 h-4 rounded-full bg-[#9FCC2E]/40"
                      animate={{ scale: isHovered ? [1, 1.4, 1] : [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <div className={`w-2.5 h-2.5 rounded-full border border-white transition-all duration-300 ${
                      isHovered ? 'bg-[#9FCC2E] scale-125 shadow-[0_0_12px_#9FCC2E]' : 'bg-white'
                    }`} />
                  </div>

                  {/* Reactive Tooltip on Node Focus */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute bottom-10 bg-black/95 backdrop-blur-md border border-white/10 rounded-xl p-4 w-52 text-left shadow-2xl pointer-events-none"
                      >
                        <div className="flex justify-between items-start gap-2 mb-1.5 border-b border-white/5 pb-1.5">
                          <span className="font-mono text-[9px] text-[#9FCC2E] font-bold uppercase tracking-widest leading-none">
                            {node.type}
                          </span>
                          <span className="font-mono text-[8.5px] text-white/40 leading-none">
                            RSSI: {node.signalStrength}
                          </span>
                        </div>
                        <h4 className="font-sans font-bold text-xs text-white leading-tight mb-1">
                          {node.label}
                        </h4>
                        <p className="font-mono text-[9px] text-white/80 leading-none mb-1">
                          Freq: {node.frequency}
                        </p>
                        <p className="font-sans text-[10px] text-white/60 leading-tight">
                          {node.data}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* CORE TYPOGRAPHY SECTION */}
        <div className="relative z-10 max-w-4xl mx-auto text-center pointer-events-none select-none">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-5xl md:text-8xl font-display font-bold tracking-tighter text-white uppercase leading-[0.9]"
          >
            Thousands of signals.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-2xl md:text-4xl font-light text-[#9FCC2E] mt-8"
          >
            No meaningful understanding.
          </motion.p>
          
          <div className="hidden md:flex justify-center items-center gap-2 mt-12 text-[#9FCC2E]/40 font-mono text-[10px] uppercase tracking-[0.25em]">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            Hover over any pulsing coordinates to view domestic telemetry
          </div>
        </div>

      </div>
    </section>
  );
};

const Scene4: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const roleItems = [
    { title: 'User Research', detail: 'Built upon existing user research and behavioral insights provided by the Deutsche Telekom team.' },
    { title: 'UX Architecture', detail: 'Created wireframes and interaction flows to simplify complex home monitoring scenarios.' },
    { title: 'Concept Prototyping', detail: 'Developed and presented multiple concepts to explore and validate solution directions.' },
    { title: 'Design Iteration', detail: 'Refined designs through stakeholder feedback, usability insights, and continuous collaboration.' }
  ];

  return (
    <section className="min-h-[120vh] py-32 md:py-48 bg-[#000000] relative z-20 flex flex-col justify-center px-6 md:px-12 border-t border-[#0E402D]">
      <div className="max-w-6xl mx-auto w-full relative">
        <h2 className="text-[#5A6650] font-mono text-xs md:text-sm tracking-[0.2em] font-bold uppercase mb-16 border-b border-[#295135] pb-4 inline-block">My Role</h2>
        <motion.h3 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-4xl md:text-7xl font-display font-medium tracking-tighter text-[#9FCC2E] uppercase leading-[1] mb-24 max-w-4xl"
        >
          Turning signals into understanding.
        </motion.h3>

        <div className="flex flex-col md:flex-row relative mb-32 group/list">
          {/* List Side */}
          <div className="w-full md:w-3/5 space-y-8 md:space-y-12">
            {roleItems.map((item, i) => (
               <motion.div
                 key={item.title}
                 initial={{ opacity: 0, x: -30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ duration: 0.6, delay: i * 0.1 }}
                 viewport={{ once: true, margin: "-50px" }}
                 onMouseEnter={() => setHoveredIndex(i)}
                 onMouseLeave={() => setHoveredIndex(null)}
                 className="relative text-3xl md:text-6xl font-display font-light text-white/40 hover:text-white transition-colors duration-500 border-b border-white/5 pb-8 cursor-default flex items-center justify-between"
               >
                 <span>{item.title}</span>
               </motion.div>
            ))}
          </div>

          {/* Info Side */}
          <div className="w-full md:w-2/5 hidden md:block">
            <div className="sticky top-1/3 ml-12 h-[300px]">
              {roleItems.map((item, i) => (
                <div 
                   key={`info-${item.title}`}
                   className={`absolute inset-0 bg-white rounded-2xl p-10 flex flex-col justify-center overflow-hidden shadow-2xl transition-all duration-700 ${hoveredIndex === i ? 'opacity-100 translate-x-0 scale-100 pointer-events-auto' : 'opacity-0 translate-x-8 scale-95 pointer-events-none'}`}
                >
                  <div className="relative z-10">
                    <span className="text-[#0E402D] font-mono text-xs uppercase tracking-widest block mb-4 font-bold opacity-60">Focus Area</span>
                    <h4 className="text-black font-display font-bold text-3xl uppercase tracking-tight mb-4 leading-tight">{item.title}</h4>
                    <p className="text-black/80 font-sans text-lg md:text-xl leading-relaxed max-w-sm font-normal">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="w-full bg-[#111111] rounded-2xl border border-white/10 overflow-hidden relative group"
        >
          <img 
            src={wireframesImg} 
            alt="System wireframes and component library" 
            className="w-full h-auto object-contain"
          />
          <div className="absolute inset-0 border-[4px] border-black pointer-events-none rounded-2xl mix-blend-overlay"></div>
        </motion.div>
      </div>
    </section>
  )
}

const Scene5: React.FC = () => {
  return (
    <section className="min-h-screen bg-white text-black flex flex-col items-center justify-center py-32 overflow-hidden w-full">
      <div className="max-w-3xl mx-auto w-full px-6">
        <motion.h2 
           initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }}
           className="text-[#0E402D] font-mono text-xs md:text-sm tracking-[0.2em] font-bold uppercase mb-20 text-center"
        >
          The Breakthrough
        </motion.h2>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        className="w-full h-[600px] overflow-hidden mb-16 relative"
      >
        <CircularGallery
          items={[
            { image: 'https://i.ibb.co/YBQhCLSN/welcome.png', text: 'Welcome Screen' },
            { image: 'https://i.ibb.co/wZgz5QKX/image-2.png', text: 'Device List' },
            { image: 'https://i.ibb.co/Z6pYN7z1/image-3.png', text: 'Network Diagnostics' },
            { image: 'https://i.ibb.co/LDxVfCyQ/image-4.png', text: 'Signal Heatmap' },
            { image: 'https://i.ibb.co/fdt3JVZM/image-5.png', text: 'Speed Optimization' },
            { image: 'https://i.ibb.co/1g9kP5T/image-6.png', text: 'Alert Thresholds' },
            { image: 'https://i.ibb.co/1YP27PwC/image-7.png', text: 'Live Overview' },
            { image: 'https://i.ibb.co/P3M1psk/image-8.png', text: 'Mesh Extender' },
            { image: 'https://i.ibb.co/fzq4CH6r/image-9.png', text: 'Parental Controls' },
            { image: 'https://i.ibb.co/tP8KncHB/image-10.png', text: 'Settings Panel' }
          ]}
          bend={3}
          textColor="#111111"
          borderRadius={0.05}
          scrollEase={0.02}
          fontUrl="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&display=swap"
          font="bold 30px Space Grotesk"
          scrollSpeed={3.1}
          showTitle={false}
        />
      </motion.div>

      <div className="max-w-4xl mx-auto w-full px-6">
        <div className="space-y-8">
          {[
            { 
              title: "Tom Arrived Home", 
              awareness: "Tom arrived home.",
              time: "4:17 PM", 
              icon: <Smartphone className="w-6 h-6 text-black" />,
              miniIcon: <User className="w-4 h-4 text-white" />,
              miniBg: "bg-blue-500 shadow-blue-500/20",
              rawSignal: "Device connected to home WiFi network.",
              explanation: "Instead of exposing technical network events, the experience translates a device connection into a meaningful moment that gives parents immediate reassurance."
            },
            { 
              title: "Pet Activity Detected", 
              awareness: "Pet activity detected in the living room.",
              time: "2:05 PM", 
              icon: <Wifi className="w-6 h-6 text-black" />,
              miniIcon: <PawPrint className="w-4 h-4 text-white" />,
              miniBg: "bg-emerald-500 shadow-emerald-500/20",
              rawSignal: "Motion detected across multiple smart home sensors.",
              explanation: "Rather than generating generic motion alerts, the system recognizes familiar patterns and provides context users can quickly understand."
            },
            { 
              title: "Unexpected Activity", 
              awareness: "Unexpected activity detected.",
              time: "11:15 AM", 
              icon: <Shield className="w-6 h-6 text-black" />,
              miniIcon: <AlertTriangle className="w-4 h-4 text-white" />,
              miniBg: "bg-red-500 shadow-red-500/20",
              rawSignal: "Unrecognized device and unusual movement detected.",
              explanation: "Multiple signals are combined into a single clear notification, helping users identify situations that may require attention without overwhelming them with technical details."
            }
          ].map((notif, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
              className="bg-white rounded-3xl border border-black/5 p-6 md:p-8 shadow-[0_4px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.06)] transition-all duration-500 hover:scale-[1.01] flex flex-col gap-6"
            >
              {/* Upper Section: The Clarity Outcome */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-[#F6F6F6] text-black rounded-2xl border border-black/5">
                    {notif.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-black/40 uppercase block mb-0.5">
                      {notif.title}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-medium text-black tracking-tight">{notif.awareness}</h3>
                  </div>
                </div>
                
                <div className="flex items-center md:flex-col md:items-end justify-between w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0 border-black/5 mt-2 md:mt-0">
                  <span className="text-xs font-mono font-bold text-black/40 bg-black/5 px-3 py-1 rounded-full md:mb-1">{notif.time}</span>
                  <span className="text-[10px] font-mono tracking-widest text-[#9FCC2E] font-extrabold uppercase bg-[#9FCC2E]/10 px-2 py-0.5 rounded">● CLARITY SAVES</span>
                </div>
              </div>

              {/* Elegant Synthesis Bridge visual */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch mt-2">
                {/* Before: Complex Tech */}
                <div className="md:col-span-12 lg:col-span-5 bg-[#FAFAFA] rounded-2xl p-5 border border-black/5 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest uppercase text-red-500/70 mb-3 font-bold block">
                      Before (Raw Signal)
                    </span>
                    <p className="font-mono text-[11px] text-black/60 leading-relaxed bg-black/[0.02] p-3 rounded-lg border border-black/5">
                      {notif.rawSignal}
                    </p>
                  </div>
                </div>

                {/* Synthesis Arrow Indicator */}
                <div className="md:col-span-12 lg:col-span-2 flex lg:flex-col items-center justify-center py-2 lg:py-0 text-black/25">
                  <div className="hidden lg:block w-[1px] h-4 bg-black/10"></div>
                  <span className="font-mono text-[8px] tracking-widest text-black/40 uppercase py-1 px-2 bg-black/5 rounded-full font-bold my-1">
                    DESIGNED TO
                  </span>
                  <div className="hidden lg:block w-[1px] h-4 bg-black/10"></div>
                  <ArrowRight className="w-4 h-4 ml-2 lg:ml-0 lg:mt-1 text-[#0E402D]" />
                </div>

                {/* Human Value Block */}
                <div className="md:col-span-12 lg:col-span-5 bg-black text-white rounded-2xl p-5 shadow-2xl flex flex-col justify-between border border-white/10">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[9px] font-mono tracking-widest uppercase text-[#9FCC2E] font-bold block">
                        After (Designed Notification)
                      </span>
                      <span className="text-[8px] font-mono bg-white/10 px-2 py-0.5 rounded text-[#9FCC2E] font-bold uppercase tracking-wider">
                        Real-time Alert
                      </span>
                    </div>

                    {/* High-Fidelity Glassmorphic Push Notification bubble */}
                    <div className="bg-white/[0.07] backdrop-blur-md border border-white/10 rounded-xl p-3.5 shadow-md flex items-start gap-3.5 text-left transition-all hover:bg-white/[0.1] hover:border-white/15">
                      {/* Brand Logo Shortcut replaced with design-informed badge icons */}
                      <div className={`w-8 h-8 rounded-lg ${notif.miniBg} flex items-center justify-center text-white shrink-0 shadow-lg`}>
                        {notif.miniIcon}
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-center gap-2 mb-1">
                          <span className="font-sans font-bold text-xs tracking-tight text-white leading-none">HomeSense</span>
                          <span className="font-mono text-[8.5px] text-white/40 leading-none">{notif.time}</span>
                        </div>
                        <h4 className="text-[9px] font-mono font-bold text-[#9FCC2E] uppercase tracking-wider mb-0.5 opacity-90">
                          {notif.title}
                        </h4>
                        <p className="text-xs font-semibold text-white/95 leading-snug">
                          {notif.awareness}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Design Impact block with precise rationales */}
                  <div className="border-t border-white/10 pt-3.5 mt-4">
                    <span className="text-[8px] font-mono tracking-widest uppercase text-white/40 block mb-1 font-bold">
                      Design Impact
                    </span>
                    <p className="text-[11px] text-white/80 leading-relaxed font-sans font-normal opacity-90">
                      {notif.explanation}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Scene6: React.FC = () => {
  return (
    <section className="min-h-screen bg-[#0E402D] text-white py-32 px-6 md:px-12 flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-[#9FCC2E] font-mono text-xs md:text-sm tracking-[0.2em] font-bold uppercase mb-16 border-b border-[#295135] pb-4 inline-block">The Outcome</h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} viewport={{ once:true }}
          className="text-3xl md:text-5xl font-display font-light max-w-4xl mb-24 text-white/90 leading-[1.3]"
        >
          Users don't need to understand the technology.<br/>
          <strong className="font-medium border-b-[3px] border-[#9FCC2E] pb-2 text-white">They only need confidence.</strong>
        </motion.p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {['More Awareness', 'Less Uncertainty', 'Meaningful Notifications', 'Trusted Home Monitoring'].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true, margin:"-50px" }}
              className="group"
            >
              <h4 className="text-3xl md:text-4xl font-display font-medium tracking-tight mb-6 text-white group-hover:text-[#9FCC2E] transition-colors duration-500">{item}</h4>
              <div className="w-16 h-[2px] bg-[#295135] group-hover:w-full transition-all duration-700 ease-out"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Scene7: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <section className="h-[80vh] bg-[#000000] text-white flex flex-col items-center justify-center relative px-6 md:px-12 text-center overflow-hidden">
      <div className="max-w-5xl mx-auto z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once:true }}
          className="text-5xl md:text-8xl lg:text-[7rem] font-display font-black uppercase tracking-tighter leading-[0.9] mb-16 text-[#9FCC2E]"
        >
          Complexity<br/>
          <span className="text-white/40">Transformed into</span><br/>
          <span className="text-white">Clarity.</span>
        </motion.h2>
        <motion.button 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once:true }}
          onClick={onClose}
          className="px-10 py-5 bg-white text-black font-mono font-bold uppercase tracking-[0.2em] text-xs hover:bg-[#9FCC2E] hover:text-black transition-colors rounded-full shadow-xl"
        >
          Back To Portfolio
        </motion.button>
      </div>
    </section>
  )
}

const CaseStudyFooter: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <footer className="w-full h-full flex flex-col items-center justify-between">
      {/* Top Header area of footer */}
      <div className="w-full flex justify-between items-center text-white/40 mb-8">
        <span className="font-mono text-xs uppercase tracking-widest">Available for Work</span>
        <button 
          onClick={onClose}
          className="font-mono text-xs uppercase tracking-widest hover:text-[#9FCC2E] transition-colors border-b border-white/10 pb-1"
        >
          Back to Portfolio
        </button>
        <span className="font-mono text-xs uppercase tracking-widest">© {new Date().getFullYear()}</span>
      </div>

      {/* Massive Center Text */}
      <div className="flex flex-col items-center justify-center flex-grow w-full my-auto text-center py-6">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="font-display text-[15vw] md:text-[14vw] font-bold text-[#9FCC2E] uppercase leading-none tracking-tight"
        >
          Let's Talk
        </motion.h2>
        
        <div className="flex items-center justify-center mt-12 w-full max-w-md px-4">
          <a href="mailto:srikanthrajj@gmail.com" className="w-full sm:w-auto group flex items-center justify-center gap-4 bg-white text-black px-8 py-4 rounded-full font-mono text-sm uppercase tracking-wider hover:bg-[#9FCC2E] hover:text-black transition-colors shadow-lg">
            Start a project
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Bottom Socials */}
      <div className="w-full flex flex-col md:flex-row justify-between items-center md:items-end border-t border-white/10 pt-8 mt-8 gap-6">
        <div className="flex flex-col gap-2 items-center md:items-start">
          <span className="font-mono text-xs text-white/40 uppercase tracking-widest">Connect</span>
          <div className="flex gap-4">
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-[#9FCC2E] hover:text-black transition-colors border border-white/10">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-[#9FCC2E] hover:text-black transition-colors border border-white/10">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-[#9FCC2E] hover:text-black transition-colors border border-white/10">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="flex flex-col gap-2 items-center md:items-end">
          <span className="font-mono text-xs text-white/40 uppercase tracking-widest">Location</span>
          <span className="font-sans text-sm md:text-base font-medium">Remote / Global</span>
        </div>
      </div>
    </footer>
  );
};

const CHAPTERS = [
  { id: 'intro', num: '01', title: 'Prologue', subtitle: 'A Connected Home' },
  { id: 'problem', num: '02', title: 'Friction', subtitle: 'The Noise' },
  { id: 'telemetry', num: '03', title: 'Telemetry', subtitle: 'Pulsing Signals' },
  { id: 'discovery', num: '04', title: 'Process', subtitle: 'Synthesizing Friction' },
  { id: 'design', num: '05', title: 'Architecture', subtitle: 'Subtle Confidence' },
  { id: 'impact', num: '06', title: 'Impact', subtitle: 'The Value' }
];

export const DeutscheTelekomCaseStudy: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [videoMode, setVideoMode] = useState<'popup' | 'mini' | 'closed'>('popup');
  const [activeChapter, setActiveChapter] = useState('intro');
  const videoRef = useRef<HTMLVideoElement>(null);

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

  // Sync autoplay on load / mode change
  useEffect(() => {
    if (!videoRef.current) return;
    if (videoMode === 'popup') {
      videoRef.current.play().catch(err => {
        console.warn("Autoplay blocked/interrupted by browser security policy:", err);
      });
    }
  }, [videoMode]);

  const handleVideoEnded = () => {
    // When video ends, transition it immediately into the mini-player in bottom right
    setVideoMode('mini');
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleMinimize = () => {
    setVideoMode('mini');
  };

  const handleMaximize = () => {
    setVideoMode('popup');
    // Give browser a frame to style it before playing
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
    }, 100);
  };

  const handleClose = () => {
    setVideoMode('closed');
  };

  const isWhiteBg = activeChapter === 'design';

  return (
    <div className="relative w-full bg-[#000000] min-h-screen text-white font-sans selection:bg-[#9FCC2E] selection:text-black">
      
      {/* FLOATING TEXTUAL NARRATIVE MAP (Left Column HUD - Desktop Only) */}
      <motion.div 
        initial={{ x: -25, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className={`fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-start gap-1.5 select-none pointer-events-auto border-l pl-6 py-4 transition-colors duration-500 ${
          isWhiteBg ? 'border-black/10' : 'border-white/5'
        }`}
      >
        <span className={`text-[8px] uppercase tracking-[0.25em] font-mono mb-4 block font-black transition-colors duration-500 opacity-80 ${
          isWhiteBg ? 'text-[#0E402D]' : 'text-[#9FCC2E]'
        }`}>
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
                  isActive 
                    ? (isWhiteBg ? 'text-[#0E402D]' : 'text-[#9FCC2E]') 
                    : (isWhiteBg ? 'text-black/35 group-hover:text-black/75' : 'text-white/20 group-hover:text-white/60')
                }`}>
                  {chap.num}
                </span>
                <span className={`font-sans text-[11px] font-bold tracking-tight uppercase transition-all duration-300 ${
                  isActive 
                    ? (isWhiteBg ? 'text-black font-semibold translate-x-1' : 'text-white font-semibold translate-x-1') 
                    : (isWhiteBg ? 'text-black/35 group-hover:text-black/75 group-hover:translate-x-0.5' : 'text-white/20 group-hover:text-white/60 group-hover:translate-x-0.5')
                }`}>
                  {chap.title}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="activeDepthIndicatorGlow"
                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
                      isWhiteBg ? 'bg-[#0E402D] shadow-sm' : 'bg-[#9FCC2E] shadow-[0_0_8px_#9FCC2E]'
                    }`}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </motion.div>

      {/* 1. PORTAL BACKDROP (Only active when in full popup mode) */}
      <AnimatePresence>
        {videoMode === 'popup' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl pointer-events-auto"
            onClick={handleMinimize} // Clicking backdrop minimizes the screen safely
          />
        )}
      </AnimatePresence>

      {/* 2. DYNAMIC VIDEO CONTAINER (Popup Overlay or Bottom Right Mini-Player) */}
      <AnimatePresence>
        {videoMode !== 'closed' && (
          <motion.div 
            layout="position"
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              y: 0,
            }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: "spring", damping: 26, stiffness: 170 }}
            className={`fixed z-50 overflow-hidden border bg-[#050505] shadow-2xl flex flex-col transition-all duration-300 ${
              videoMode === 'popup'
                ? 'inset-4 md:inset-12 lg:inset-20 m-auto w-[92vw] max-w-5xl h-auto aspect-video rounded-2xl border-white/10'
                : 'bottom-6 right-6 w-80 md:w-[380px] aspect-video rounded-xl border-[#9FCC2E]/40 hover:border-[#9FCC2E] shadow-[#9FCC2E]/5 hover:shadow-[#9FCC2E]/10'
            }`}
          >
            {/* Elegant Header Panel */}
            <div className={`absolute top-0 inset-x-0 bg-gradient-to-b from-black/95 via-black/60 to-transparent z-10 flex items-center justify-between px-4 md:px-6 pointer-events-none ${
              videoMode === 'popup' ? 'h-20' : 'h-12'
            }`}>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#9FCC2E] animate-pulse" />
                <span className={`font-mono uppercase tracking-[0.15em] text-white font-bold drop-shadow-md ${
                  videoMode === 'popup' ? 'text-[10px] md:text-xs' : 'text-[9px]'
                }`}>
                  HomeSense {videoMode === 'popup' ? '— Direct Demo' : ''}
                </span>
              </div>
              
              <div className="flex items-center gap-2 pointer-events-auto">
                {videoMode === 'popup' ? (
                  <>
                    <button 
                      onClick={handleMinimize}
                      className="p-1.5 bg-black/40 hover:bg-white hover:text-black transition-colors rounded-full border border-white/10"
                      title="Minimize to Corner"
                    >
                      <Minimize2 className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={handleClose}
                      className="p-1.5 bg-black/40 hover:bg-[#9FCC2E] hover:text-black transition-colors rounded-full border border-white/10"
                      title="Dismiss Video"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      onClick={handleMaximize}
                      className="p-1.5 bg-black/60 hover:bg-[#9FCC2E] hover:text-black transition-colors rounded-full border border-white/10"
                      title="Expand Video"
                    >
                      <Maximize2 className="w-3 h-3" />
                    </button>
                    <button 
                      onClick={handleClose}
                      className="p-1.5 bg-black/60 hover:bg-[#9FCC2E] hover:text-black transition-colors rounded-full border border-white/10"
                      title="Dismiss Video"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Core HTML5 Video Element */}
            <video 
              ref={videoRef}
              src={homesenseVideo} 
              autoPlay 
              controls 
              playsInline
              onEnded={handleVideoEnded}
              className="w-full h-full object-contain pointer-events-auto z-0"
            />

            {/* Loading / Placeholder Backup Screen */}
            <div className="absolute inset-0 -z-10 flex flex-col items-center justify-center text-center p-6 bg-[#0E0E0E]">
              <div className="w-10 h-10 rounded-full border border-[#9FCC2E]/20 flex items-center justify-center mb-4">
                <Activity className="w-5 h-5 text-[#9FCC2E] animate-pulse" />
              </div>
              <h3 className="font-display text-sm uppercase tracking-widest font-black mb-1 text-[#9FCC2E]">Preparing Media stream...</h3>
              <p className="text-[10px] text-white/40 font-mono leading-relaxed uppercase">
                Synchronizing with local asset pipeline
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOREGROUND SCROLLING SCENES */}
      <div className="relative z-10 w-full bg-[#000000] block">
        <div data-chapter="intro">
          <Scene1 />
        </div>
        <div data-chapter="problem">
          <Scene2 />
        </div>
        <div data-chapter="telemetry">
          <Scene3 />
        </div>
        <div data-chapter="discovery">
          <Scene4 />
        </div>
        <div data-chapter="design">
          <Scene5 />
        </div>
        <div data-chapter="impact" className="w-full">
          <Scene6 />
          <Scene7 onClose={onClose} />
        </div>
      </div>

      {/* BACKGROUND STICKY FOOTER REVEAL */}
      <div className="sticky bottom-0 h-[90vh] md:h-screen w-full z-0 overflow-hidden bg-[#1A1A1A] text-white px-6 md:px-12 py-12 md:py-20 flex flex-col items-center justify-between">
        <div className="w-full max-w-7xl mx-auto h-full">
          <CaseStudyFooter onClose={onClose} />
        </div>
      </div>
    </div>
  );
};
