import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { LayersIcon, SparklesIcon, ZapIcon } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const expertiseItems = [
  {
    icon: LayersIcon,
    title: 'Strategic Foundation',
    description: 'Advisory and Strategy IQ work together to establish clear direction and positioning for your brand.',
  },
  {
    icon: SparklesIcon,
    title: 'Market Intelligence',
    description: 'Scope IQ provides the insights and foresight needed to make informed decisions and stay ahead of trends.',
  },
  {
    icon: ZapIcon,
    title: 'Creative Execution',
    description: 'Services brings strategy to life with comprehensive creative solutions across all brand touchpoints.',
  },
];

export function ExpertiseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current && cardsRef.current) {
      const cards = cardsRef.current.children;
      gsap.from(cards, {
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 50%',
        },
      });
    }
  }, []);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="py-32 px-8 bg-background"
    >
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-h1 md:text-5xl font-bold mb-8 text-center text-text-primary">
          The Hub Advantage
        </h2>
        <p className="text-body text-text-secondary text-center max-w-3xl mx-auto mb-16">
          When all four services work in concert, you get more than individual solutions—you get a complete brand ecosystem that's greater than the sum of its parts.
        </p>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {expertiseItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                className="text-center"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 flex items-center justify-center">
                    <Icon size={64} strokeWidth={1} className="text-primary" />
                  </div>
                </div>
                <h3 className="text-h2 font-bold mb-4 text-text-primary">{item.title}</h3>
                <p className="text-body text-text-secondary">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
