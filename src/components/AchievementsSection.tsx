import { Trophy, Medal, Star, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const AchievementsSection = () => {
  const achievements = [
    {
      title: '2nd Prize – Science Exhibition',
      description: 'Class 8th',
      icon: Trophy,
      color: 'from-yellow-500 to-yellow-600',
      rank: '2nd'
    },
    {
      title: '3rd Prize – Singing Competition',
      description: 'Inter-school competition',
      icon: Medal,
      color: 'from-orange-500 to-orange-600',
      rank: '3rd'
    },
    {
      title: 'Top 20 Students at LPU',
      description: '1st Semester Academic Excellence',
      icon: Star,
      color: 'from-purple-500 to-purple-600',
      rank: 'Top 20'
    }
  ];

  return (
    <section className="py-20 bg-white" id="achievements">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Achievements & Recognition
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Milestones and accolades earned throughout my academic journey
          </p>
        </div>

        {/* Timeline Style Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-primary via-purple-500 to-primary"></div>

          <div className="space-y-12">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.title}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${achievement.color} shadow-lg`}></div>
                </div>

                {/* Achievement Card */}
                <Card
                  className={`w-full max-w-md hover-lift gradient-card border-0 animate-slide-in-left ${
                    index % 2 === 1 ? 'mr-auto ml-8' : 'ml-auto mr-8'
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${achievement.color} flex items-center justify-center shadow-elegant`}>
                        <achievement.icon className="w-8 h-8 text-white" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Award className="w-4 h-4 text-yellow-500" />
                          <span className={`text-sm font-bold bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent`}>
                            {achievement.rank}
                          </span>
                        </div>
                        
                        <h3 className="text-lg font-bold text-gray-800 mb-1">
                          {achievement.title}
                        </h3>
                        
                        <p className="text-gray-600 text-sm">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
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

export default AchievementsSection;