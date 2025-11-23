import { MailIcon, LinkedinIcon, InstagramIcon } from 'lucide-react';

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Work', id: 'work' },
    { label: 'Expertise', id: 'expertise' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <footer className="bg-foreground border-t border-border py-16 px-8">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-h2 font-bold mb-4 text-white">The Hub</h3>
            <p className="text-body text-gray-300">
              Precision-crafted digital experiences at the intersection of art and technology.
            </p>
          </div>

          <div>
            <h4 className="text-body font-bold mb-4 text-white">Navigation</h4>
            <nav className="space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block text-body text-gray-300 hover:text-primary transition-colors cursor-pointer hover:underline"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-body font-bold mb-4 text-white">Connect</h4>
            <div className="flex gap-4">
              <a
                href="mailto:hello@thehub.com"
                className="text-gray-300 hover:text-primary transition-colors cursor-pointer"
                aria-label="Email us"
              >
                <MailIcon size={32} strokeWidth={1.5} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                aria-label="Visit our LinkedIn"
              >
                <LinkedinIcon size={32} strokeWidth={1.5} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                aria-label="Visit our Instagram"
              >
                <InstagramIcon size={32} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center">
          <p className="text-caption text-gray-400">
            © {new Date().getFullYear()} The Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
