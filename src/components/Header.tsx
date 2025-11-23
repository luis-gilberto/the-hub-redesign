import { useState, useEffect } from 'react';
import { MenuIcon, XIcon, SunIcon, MoonIcon } from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from '@/components/ui/navigation-menu';
import { Button } from '@/components/ui/button';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setIsDarkMode(savedTheme === 'dark');
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = isDarkMode ? 'light' : 'dark';
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Work', id: 'work' },
    { label: 'Expertise', id: 'expertise' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-foreground/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
      style={{ minHeight: '64px' }}
    >
      <div className="max-w-screen-xl mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={() => scrollToSection('hero')}
            className="text-2xl font-bold text-primary-foreground hover:text-primary transition-colors cursor-pointer"
            aria-label="Go to home"
          >
            The Hub
          </button>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <NavigationMenu>
            <NavigationMenuList className="flex gap-8">
              {navLinks.map((link) => (
                <NavigationMenuItem key={link.id}>
                  <NavigationMenuLink asChild>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-primary-foreground hover:text-primary transition-colors cursor-pointer font-normal text-body"
                    >
                      {link.label}
                    </button>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="bg-transparent text-primary-foreground hover:bg-transparent hover:text-primary"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <SunIcon size={24} strokeWidth={1.5} /> : <MoonIcon size={24} strokeWidth={1.5} />}
          </Button>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="bg-transparent text-primary-foreground hover:bg-transparent hover:text-primary"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <SunIcon size={24} strokeWidth={1.5} /> : <MoonIcon size={24} strokeWidth={1.5} />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden bg-transparent text-primary-foreground hover:bg-transparent hover:text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <XIcon size={32} strokeWidth={1.5} /> : <MenuIcon size={32} strokeWidth={1.5} />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-foreground">
          <NavigationMenu className="w-full">
            <NavigationMenuList className="flex flex-col gap-4 p-8">
              {navLinks.map((link) => (
                <NavigationMenuItem key={link.id}>
                  <NavigationMenuLink asChild>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-primary-foreground hover:text-primary transition-colors cursor-pointer font-normal text-body w-full text-left"
                    >
                      {link.label}
                    </button>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      )}
    </header>
  );
}
