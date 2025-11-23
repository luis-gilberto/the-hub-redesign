import { useEffect, useRef, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Scene3D } from '@/components/3d/Scene3D';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current && textRef.current && imageRef.current) {
      gsap.from(textRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
      });

      gsap.from(imageRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
      });
    }
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-32 px-8 bg-background"
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-h1 md:text-5xl font-bold mb-8 text-text-primary">
            The System
          </h2>
          <p className="text-body text-text-secondary max-w-3xl mx-auto mb-12">
            The Hub operates as an integrated system where strategic thinking and creative execution work in harmony. Each service connects to the others, creating a powerful ecosystem that drives brand success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <motion.div
            ref={textRef}
            className="bg-foreground p-8 rounded-lg"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-24 h-24 mb-6">
              <Suspense fallback={<div className="w-full h-full bg-gradient-to-br from-[#FF6250] to-[#00CED1] rounded-full"></div>}>
                <Scene3D model="compass" isActive={false} />
              </Suspense>
            </div>
            <h3 className="text-h2 font-bold mb-4 text-white">Advisory</h3>
            <p className="text-body text-gray-300">
              Strategic direction that guides your brand journey with expert insights and market intelligence.
            </p>
          </motion.div>

          <motion.div
            className="bg-foreground p-8 rounded-lg"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-24 h-24 mb-6">
              <Suspense fallback={<div className="w-full h-full bg-gradient-to-br from-[#00CED1] to-[#FF6250] rounded-full"></div>}>
                <Scene3D model="chess" isActive={false} />
              </Suspense>
            </div>
            <h3 className="text-h2 font-bold mb-4 text-white">Strategy IQ</h3>
            <p className="text-body text-gray-300">
              Data-driven planning that positions your brand for competitive advantage and market leadership.
            </p>
          </motion.div>

          <motion.div
            className="bg-foreground p-8 rounded-lg"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-24 h-24 mb-6">
              <Suspense fallback={<div className="w-full h-full bg-gradient-to-br from-[#FF6250] to-[#00CED1] rounded-full"></div>}>
                <Scene3D model="telescope" isActive={false} />
              </Suspense>
            </div>
            <h3 className="text-h2 font-bold mb-4 text-white">Scope IQ</h3>
            <p className="text-body text-gray-300">
              Comprehensive analysis and foresight that reveals opportunities before they become obvious.
            </p>
          </motion.div>

          <motion.div
            className="bg-foreground p-8 rounded-lg"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-24 h-24 mb-6">
              <Suspense fallback={<div className="w-full h-full bg-gradient-to-br from-[#00CED1] to-[#FF6250] rounded-full"></div>}>
                <Scene3D model="atom" isActive={false} />
              </Suspense>
            </div>
            <h3 className="text-h2 font-bold mb-4 text-white">Services</h3>
            <p className="text-body text-gray-300">
              End-to-end creative execution that brings your brand vision to life across all touchpoints.
            </p>
          </motion.div>
        </div>

        <div ref={imageRef} className="text-center">
          <h3 className="text-h2 font-bold mb-6 text-text-primary">
            Distributed from the Center
          </h3>
          <p className="text-body text-text-secondary max-w-3xl mx-auto">
            Like spokes radiating from a hub, each service extends outward while remaining connected to the core. This integrated approach ensures consistency, efficiency, and impact across your entire brand ecosystem.
          </p>
        </div>
      </div>
    </section>
  );
}
