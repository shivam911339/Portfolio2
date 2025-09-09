import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profileImage from '@/assets/profile-hero.jpg';

const HeroSection = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Computer Science Student | Full-Stack Developer';

  useEffect(() => {
    let i = 0;
    const typeTimer = setInterval(() => {
      if (i < fullText.length) {
        setDisplayedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typeTimer);
      }
    }, 100);

    return () => clearInterval(typeTimer);
  }, []);

  const socialLinks = [
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/shivamx/',
      label: 'LinkedIn',
      color: 'hover:text-blue-600'
    },
    {
      icon: Github,
      href: 'https://github.com/shivam91339',
      label: 'GitHub',
      color: 'hover:text-gray-800'
    },
    {
      icon: Mail,
      href: 'mailto:shivamraj.tiwari7898@gmail.com',
      label: 'Email',
      color: 'hover:text-red-500'
    },
    {
      icon: Phone,
      href: 'tel:+919133499401',
      label: 'Phone',
      color: 'hover:text-green-500'
    }
  ];

  return (
    <section className="min-h-screen flex items-center justify-center gradient-hero relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-transparent"></div>
      
      <div className="container mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in-up">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 animate-bounce-in">
              Shivam Kumar Tiwari
            </h1>
            
            <div className="text-xl lg:text-2xl text-white/90 mb-8 h-8">
              <span className="inline-block border-r-2 border-white animate-blink">
                {displayedText}
              </span>
            </div>
            
            <p className="text-lg lg:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed">
              I am a passionate Computer Science student at Lovely Professional University, 
              specializing in full-stack development. I love solving real-world 
              problems through efficient code, clean design, and scalable systems.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-8">
              {/* Download Resume Button */}
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 transition-smooth bounce-in font-semibold"
                asChild
              >
                <a
                  href="/Shivam_Kumar_Tiwari_Resume.pdf"
                  download="Shivam_Kumar_Tiwari_Resume.pdf"
                  className="flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Resume
                </a>
              </Button>

              {/* Social Links */}
              <div className="flex justify-center lg:justify-start gap-3">
                {socialLinks.map((social, index) => (
                  <Button
                    key={social.label}
                    variant="outline"
                    size="lg"
                    className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary transition-smooth bounce-in"
                    style={{ animationDelay: `${(index + 1) * 0.1}s` }}
                    asChild
                  >
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <social.icon className="w-5 h-5" />
                      <span className="hidden sm:inline">{social.label}</span>
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="absolute -inset-4 gradient-primary rounded-3xl blur-lg opacity-75 group-hover:opacity-100 transition-smooth"></div>
              <img
                src={profileImage}
                alt="Shivam Kumar Tiwari"
                className="relative w-80 h-80 lg:w-96 lg:h-96 object-cover rounded-3xl shadow-elegant hover-lift"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;