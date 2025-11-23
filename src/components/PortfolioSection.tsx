import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  role: string;
  client: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Immersive Brand Experience',
    subtitle: 'CGI & Motion Design',
    image: 'https://c.animaapp.com/miameq56suIc6O/img/ai_3.png',
    description: 'A cutting-edge brand experience combining real-time CGI with interactive storytelling to create an unforgettable digital journey.',
    role: 'Lead Visual Designer',
    client: 'Global Tech Brand',
  },
  {
    id: 2,
    title: 'Architectural Visualization',
    subtitle: '3D Rendering & Animation',
    image: 'https://c.animaapp.com/miameq56suIc6O/img/ai_4.png',
    description: 'Photorealistic architectural visualization showcasing future urban development through advanced rendering techniques and atmospheric lighting.',
    role: 'Creative Director',
    client: 'Architecture Firm',
  },
  {
    id: 3,
    title: 'Product Launch Campaign',
    subtitle: 'Digital Art Direction',
    image: 'https://c.animaapp.com/miameq56suIc6O/img/ai_5.png',
    description: 'A comprehensive digital campaign featuring abstract CGI elements and dynamic compositions to elevate product storytelling.',
    role: 'Art Director',
    client: 'Consumer Electronics',
  },
];

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (sectionRef.current && cardsRef.current) {
      const cards = cardsRef.current.children;
      gsap.from(cards, {
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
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
      id="work"
      ref={sectionRef}
      className="py-32 px-8 bg-foreground"
    >
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-h1 md:text-5xl font-bold mb-8 text-center text-white">
          How It Works
        </h2>
        <p className="text-body text-gray-300 text-center max-w-3xl mx-auto mb-16">
          The Hub's integrated system ensures that strategy informs creativity, and execution delivers on strategic vision. Here's how our services work together to power your brand.
        </p>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="relative overflow-hidden cursor-pointer group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative aspect-[4/3]">
                <img
                  src={project.image}
                  alt={`Placeholder alt tag for asset ai_${project.id + 2}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-h2 font-bold mb-2">{project.title}</h3>
                <p className="text-body text-gray-300">{project.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Dialog */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl bg-background text-text-primary">
          <DialogHeader>
            <DialogTitle className="text-h1 font-bold text-text-primary">{selectedProject?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <img
              src={selectedProject?.image}
              alt={selectedProject?.title}
              className="w-full h-auto object-cover"
            />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-caption font-bold text-text-secondary mb-2">Role</p>
                <p className="text-body text-text-primary">{selectedProject?.role}</p>
              </div>
              <div>
                <p className="text-caption font-bold text-text-secondary mb-2">Client</p>
                <p className="text-body text-text-primary">{selectedProject?.client}</p>
              </div>
            </div>
            <div>
              <p className="text-caption font-bold text-text-secondary mb-2">Description</p>
              <p className="text-body text-text-primary">{selectedProject?.description}</p>
            </div>
          </div>
          <Button
            onClick={() => setSelectedProject(null)}
            className="absolute top-4 right-4 bg-transparent text-text-primary hover:bg-transparent hover:text-primary"
            size="icon"
            aria-label="Close dialog"
          >
            <XIcon size={32} strokeWidth={1.5} />
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  );
}
