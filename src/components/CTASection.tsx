import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MailIcon, LinkedinIcon, InstagramIcon } from 'lucide-react';

export function CTASection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="py-32 px-8 bg-foreground"
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-h1 md:text-5xl font-bold mb-8 text-white">
            Let's Build Something Beautiful Together
          </h2>
          <p className="text-body text-gray-300 mb-8">
            Ready to elevate your brand with precision-crafted digital experiences? Get in touch and let's create something extraordinary.
          </p>

          <div className="flex justify-center gap-6 mb-12">
            <a
              href="mailto:hello@thehub.com"
              className="text-primary-foreground hover:text-primary transition-colors cursor-pointer"
              aria-label="Email us"
            >
              <MailIcon size={32} strokeWidth={1.5} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground hover:text-primary transition-colors cursor-pointer"
              aria-label="Visit our LinkedIn"
            >
              <LinkedinIcon size={32} strokeWidth={1.5} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground hover:text-primary transition-colors cursor-pointer"
              aria-label="Visit our Instagram"
            >
              <InstagramIcon size={32} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
          <div>
            <Label htmlFor="name" className="text-white font-bold text-caption mb-2 block">
              Name
            </Label>
            <Input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
              className="bg-background text-text-primary border-border focus:ring-primary"
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-white font-bold text-caption mb-2 block">
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="bg-background text-text-primary border-border focus:ring-primary"
            />
          </div>

          <div>
            <Label htmlFor="message" className="text-white font-bold text-caption mb-2 block">
              Message
            </Label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="bg-background text-text-primary border-border focus:ring-primary"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary hover:opacity-80 font-normal py-6 text-body"
          >
            Send Message
          </Button>
        </form>
      </div>
    </section>
  );
}
