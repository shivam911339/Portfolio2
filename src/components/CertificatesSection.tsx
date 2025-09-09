import { Award, Code, Database, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CertificatesSection = () => {
  const certificates = [
    {
      title: 'MERN Stack',
      issuer: 'Apna College',
      icon: Code,
      color: 'from-blue-500 to-blue-600',
      description: 'Full-stack web development with MongoDB, Express.js, React, and Node.js'
    },
    {
      title: 'Data Structures & Algorithms',
      issuer: 'Udemy',
      icon: Database,
      color: 'from-purple-500 to-purple-600',
      description: 'Comprehensive course on DSA fundamentals and problem-solving techniques'
    },
    {
      title: 'Object-Oriented Programming (C++)',
      issuer: 'Udemy',
      icon: BookOpen,
      color: 'from-green-500 to-green-600',
      description: 'Advanced OOP concepts, design patterns, and C++ best practices'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50" id="certificates">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Certifications
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional certifications and learning achievements
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <Card
              key={cert.title}
              className="group cursor-pointer hover-lift gradient-card border-0 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardContent className="p-8 text-center">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${cert.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-smooth shadow-elegant`}>
                  <cert.icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-primary transition-smooth">
                  {cert.title}
                </h3>
                
                <Badge 
                  variant="secondary" 
                  className={`mb-4 bg-gradient-to-r ${cert.color} text-white border-0`}
                >
                  {cert.issuer}
                </Badge>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {cert.description}
                </p>

                <div className="mt-6">
                  <Award className={`w-6 h-6 mx-auto text-yellow-500 group-hover:animate-bounce`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;