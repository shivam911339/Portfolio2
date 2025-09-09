import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const EducationSection = () => {
  const education = [
    {
      degree: 'B.Tech in CSE',
      institution: 'Lovely Professional University',
      location: 'Punjab, India',
      period: '2023 – Present',
      status: 'Current',
      color: 'from-blue-500 to-blue-600'
    },
    {
      degree: 'Intermediate',
      institution: 'Nezamia Public School',
      location: 'Bihar, India',
      period: '2021 – 2022',
      status: 'Completed',
      color: 'from-purple-500 to-purple-600'
    },
    {
      degree: 'Matriculation',
      institution: 'Krishna Public School',
      location: 'Bihar, India',
      period: '2018',
      status: 'Completed',
      color: 'from-green-500 to-green-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50" id="education">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Education
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            My academic journey and educational background
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 h-full w-0.5 bg-gradient-to-b from-primary via-purple-500 to-green-500"></div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={edu.degree} className="relative flex items-start gap-8">
                {/* Timeline Dot */}
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${edu.color} flex items-center justify-center shadow-elegant animate-bounce-in`}
                       style={{ animationDelay: `${index * 0.2}s` }}>
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Education Card */}
                <Card
                  className="flex-1 hover-lift gradient-card border-0 animate-slide-in-left"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-800 mb-2 md:mb-0">
                        {edu.degree}
                      </h3>
                      
                      <Badge 
                        variant={edu.status === 'Current' ? 'default' : 'secondary'}
                        className={edu.status === 'Current' 
                          ? `bg-gradient-to-r ${edu.color} text-white border-0` 
                          : 'bg-gray-100 text-gray-700'
                        }
                      >
                        {edu.status}
                      </Badge>
                    </div>

                    <h4 className="text-lg font-semibold text-primary mb-3">
                      {edu.institution}
                    </h4>

                    <div className="flex flex-col sm:flex-row gap-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                    </div>

                    {edu.status === 'Current' && (
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-800 font-medium">
                          🎯 Currently pursuing Computer Science and engineering.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;