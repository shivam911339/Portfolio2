import { Calendar, Code, Database, MessageCircle, BookOpen, UtensilsCrossed } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const ProjectsSection = () => {
  const projects = [
    {
      title: 'Chit-Chat – Real-Time Chat Application',
      timeline: 'Sept 2025',
      description: 'Built a real-time messaging app using Socket.IO with JWT authentication & encrypted passwords for security. Designed RESTful APIs in Node.js + MongoDB with a clean Bootstrap-based UI.',
      techStack: ['Socket.IO', 'Node.js', 'MongoDB', 'JWT', 'Bootstrap'],
      impact: 'Improved user engagement by 30%',
      icon: MessageCircle,
      color: 'from-blue-500 to-blue-600',
      animation: 'card-flip'
    },
    {
      title: 'Library Management System',
      timeline: 'Feb 2025',
      description: 'Applied OOP concepts: classes, objects, inheritance, exception handling. Implemented file handling & vectors for efficient storage. Features: manage books, users, and transactions.',
      techStack: ['C++', 'OOP', 'File Handling', 'Vectors'],
      impact: 'Reduced manual errors and improved efficiency',
      icon: BookOpen,
      color: 'from-purple-500 to-purple-600',
      animation: 'slide-in-left'
    },
    {
      title: 'Restaurant Application',
      timeline: 'May 2024',
      description: 'Interactive food ordering UI/UX with dynamic menu pages. Error handling & form validation for inputs (phone, email). Optimized MongoDB queries (response time ↓ 87%).',
      techStack: ['MongoDB', 'UI/UX', 'Form Validation', 'Query Optimization'],
      impact: 'Faster ordering and better customer experience',
      icon: UtensilsCrossed,
      color: 'from-green-500 to-green-600',
      animation: 'zoom-in'
    }
  ];

  return (
    <section className="py-20 bg-white" id="projects">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcase of my recent work and technical achievements
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className={`group cursor-pointer hover-lift gradient-card border-0 overflow-hidden animate-${project.animation}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="pb-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${project.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth`}>
                  <project.icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  {project.timeline}
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary transition-smooth">
                  {project.title}
                </h3>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-gray-100 text-gray-700 hover:bg-primary hover:text-white transition-smooth"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className={`p-4 rounded-lg bg-gradient-to-r ${project.color} bg-opacity-10`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color}`}></div>
                    <span className="font-semibold text-gray-800">Impact:</span>
                  </div>
                  <p className="text-gray-700 mt-1">{project.impact}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;