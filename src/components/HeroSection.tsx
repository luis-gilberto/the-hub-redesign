import { useEffect, useRef, Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownIcon, ArrowRightIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Scene3D } from '@/components/3d/Scene3D';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';

interface ServiceArea {
  id: string;
  model: 'compass' | 'chess' | 'telescope' | 'atom';
  title: string;
  subtitle: string;
  description: string;
  route: string;
}

const serviceAreas: ServiceArea[] = [
  {
    id: 'advisory',
    model: 'compass',
    title: 'Advisory',
    subtitle: 'Strategic Direction',
    description: 'Navigate your brand journey with expert guidance and strategic insights.',
    route: '/advisory',
  },
  {
    id: 'strategy-iq',
    model: 'chess',
    title: 'Strategy IQ',
    subtitle: 'Intelligent Planning',
    description: 'Master the game of brand positioning with data-driven strategic thinking.',
    route: '/strategy-iq',
  },
  {
    id: 'scope-iq',
    model: 'telescope',
    title: 'Scope IQ',
    subtitle: 'Vision & Insight',
    description: 'See beyond the horizon with comprehensive market analysis and foresight.',
    route: '/scope-iq',
  },
  {
    id: 'services',
    model: 'atom',
    title: 'Services',
    subtitle: 'Creative Ecosystem',
    description: 'A complete orbit of creative services powering your brand universe.',
    route: '/services',
  },
];

export function HeroSection() {
  const textRef = useRef<HTMLDivElement>(null);
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (textRef.current) {
      const timeline = gsap.timeline();
      timeline.from(textRef.current.children, {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
      });
    }
  }, []);

  const scrollToWork = () => {
    const element = document.getElementById('work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServiceClick = (route: string) => {
    navigate(route);
  };

  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] flex flex-col">
      {/* Hero Content - Always visible at top */}
      <div className="relative z-20 flex flex-col items-center justify-start px-8 text-center pt-32 pb-16">
        <div ref={textRef} className="max-w-4xl">
          <motion.h1 
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-[#F96F6E]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            The Hub
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Four services, one system. Strategic marketing leadership meets creative excellence, distributed from the center to power your entire brand ecosystem.
          </motion.p>
        </div>
      </div>

      {/* 3D Perspective Frames Container */}
      <div className="relative flex-1 flex items-center justify-center perspective-container pb-24 pointer-events-none">
        <div className="relative w-full h-full max-w-[1600px] mx-auto px-8 pointer-events-auto">
          {serviceAreas.map((service, index) => {
            const isHovered = hoveredService === service.id;
            const isAnyHovered = hoveredService !== null;
            
            // Position and rotation for each frame in 3D space
            const positions = [
              { x: '-45%', y: '-25%', rotate: '-10deg', rotateY: '15deg' },
              { x: '45%', y: '-25%', rotate: '10deg', rotateY: '-15deg' },
              { x: '-45%', y: '25%', rotate: '10deg', rotateY: '15deg' },
              { x: '45%', y: '25%', rotate: '-10deg', rotateY: '-15deg' },
            ];

            const colors = [
              { border: 'border-[#FF6250]', shadow: 'shadow-[#FF6250]/50' },
              { border: 'border-[#00CED1]', shadow: 'shadow-[#00CED1]/50' },
              { border: 'border-[#FF6250]', shadow: 'shadow-[#FF6250]/50' },
              { border: 'border-[#00CED1]', shadow: 'shadow-[#00CED1]/50' },
            ];

            return (
              <motion.div
                key={service.id}
                className="absolute cursor-pointer"
                style={{
                  left: '50%',
                  top: '50%',
                  width: '550px',
                  height: '450px',
                  transformStyle: 'preserve-3d',
                  zIndex: isHovered ? 50 : 10,
                  pointerEvents: 'auto',
                }}
                initial={false}
                animate={{
                  x: isHovered ? '-50%' : positions[index].x,
                  y: isHovered ? '-50%' : positions[index].y,
                  rotate: isHovered ? '0deg' : positions[index].rotate,
                  rotateY: isHovered ? '0deg' : positions[index].rotateY,
                  scale: isHovered ? 1.15 : isAnyHovered ? 0.65 : 0.82,
                }}
                transition={{ 
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  mass: 1
                }}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                onClick={() => handleServiceClick(service.route)}
              >
                {/* Frame Border */}
                <div
                  className={`absolute inset-0 rounded-2xl border-2 ${colors[index].border} transition-all duration-500 ${
                    isHovered ? `shadow-2xl ${colors[index].shadow}` : 'shadow-lg'
                  }`}
                  style={{
                    background: isHovered 
                      ? 'linear-gradient(135deg, rgba(255, 98, 80, 0.2), rgba(0, 206, 209, 0.2))'
                      : 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02))',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  {/* 3D Model Container */}
                  <div className="absolute inset-4 rounded-xl overflow-hidden">
                    <Suspense fallback={<div className="w-full h-full bg-black/20" />}>
                      <Scene3D model={service.model} isActive={isHovered} />
                    </Suspense>
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center z-10 pointer-events-none">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        scale: isHovered ? 1 : 0.9,
                      }}
                      transition={{ duration: 0.4 }}
                      className="space-y-4 bg-black/40 backdrop-blur-sm p-8 rounded-xl pointer-events-auto"
                    >
                      <h3 className="text-4xl font-bold text-white drop-shadow-lg">{service.title}</h3>
                      <p className="text-lg text-[#F96F6E] drop-shadow-md">{service.subtitle}</p>
                      <p className="text-sm text-white max-w-xs drop-shadow-md">
                        {service.description}
                      </p>
                      <Button
                        className="bg-gradient-to-r from-[#FF6250] to-[#00CED1] text-white hover:opacity-90 font-normal px-6 py-3 text-base mt-4"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleServiceClick(service.route);
                        }}
                      >
                        Explore
                        <ArrowRightIcon size={20} className="ml-2" />
                      </Button>
                    </motion.div>

                    {/* Label when not hovered */}
                    <motion.div
                      initial={{ opacity: 1 }}
                      animate={{
                        opacity: isHovered ? 0 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute bottom-8 left-8"
                    >
                      <p className="text-2xl font-bold text-white drop-shadow-lg">{service.title}</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-30 pb-12 flex justify-center">
        <motion.button
          onClick={scrollToWork}
          className="text-white cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          aria-label="Scroll to next section"
        >
          <ArrowDownIcon size={32} strokeWidth={1.5} />
        </motion.button>
      </div>
    </section>
  );
}
