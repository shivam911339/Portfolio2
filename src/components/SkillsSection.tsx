import { Code, Database, Settings, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: Code,
      skills: ['C', 'C++', 'Python'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Frameworks',
      icon: Settings,
      skills: ['HTML', 'CSS', 'Bootstrap', 'Node.js'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Tools & Platforms',
      icon: Database,
      skills: ['MySQL', 'MongoDB', 'Postman'],
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Soft Skills',
      icon: Users,
      skills: ['Problem Solving', 'Team Player', 'Project Management', 'Adaptability'],
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50" id="skills">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and competencies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <Card
              key={category.title}
              className="group cursor-pointer hover-lift gradient-card border-0 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {category.title}
                </h3>
                
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skill}
                      className="flex items-center justify-between group-hover:translate-x-1 transition-smooth"
                      style={{ transitionDelay: `${skillIndex * 50}ms` }}
                    >
                      <span className="text-gray-600">{skill}</span>
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-2 h-2 rounded-full ${
                              i < 4 
                                ? `bg-gradient-to-r ${category.color}` 
                                : 'bg-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;