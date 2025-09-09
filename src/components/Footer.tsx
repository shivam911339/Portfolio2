import { Github, Linkedin, Mail, Phone, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/shivamx/',
      label: 'LinkedIn'
    },
    {
      icon: Github,
      href: 'https://github.com/shivam91339',
      label: 'GitHub'
    },
    {
      icon: Mail,
      href: 'mailto:shivamraj.tiwari7898@gmail.com',
      label: 'Email'
    },
    {
      icon: Phone,
      href: 'tel:+919133499401',
      label: 'Phone'
    }
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Let's Connect!</h3>
          <p className="text-gray-300 mb-8 max-w-md mx-auto">
            Feel free to reach out for collaborations, opportunities, or just to say hello!
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mb-8">
            {socialLinks.map((social) => (
              <Button
                key={social.label}
                variant="outline"
                size="lg"
                className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-gray-900 transition-smooth"
                asChild
              >
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <social.icon className="w-5 h-5" />
                  {social.label}
                </a>
              </Button>
            ))}
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-8">
            <p className="text-gray-400 flex items-center justify-center gap-2">
              © {currentYear} Shivam Kumar Tiwari. Made with 
              <Heart className="w-4 h-4 text-red-500 animate-pulse" /> 
              in India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;