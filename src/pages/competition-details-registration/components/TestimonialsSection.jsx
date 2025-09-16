import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Alexandre Martin",
      role: "Lauréat 2023",
      specialty: "Police Nationale",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: `Ce concours m'a permis de démontrer mes compétences en RP et d'obtenir une reconnaissance dans la communauté. L'organisation était parfaite et les épreuves très bien conçues.`,
      rating: 5
    },
    {
      id: 2,
      name: "Sophie Dubois",
      role: "Participante 2023",
      specialty: "SAMU",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: `Une expérience enrichissante qui m'a poussée à me dépasser. Les modules d'évaluation sont variés et permettent de montrer différentes facettes de son RP.`,
      rating: 5
    },
    {
      id: 3,
      name: "Thomas Leroy",
      role: "Finaliste 2023",
      specialty: "Gendarmerie",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      content: `Le niveau était élevé mais c'est ce qui rend le concours si intéressant. J'ai appris beaucoup et je recommande vivement cette expérience.`,
      rating: 4
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={index < rating ? 'text-warning fill-current' : 'text-secondary-300'}
      />
    ));
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <h2 className="text-xl font-heading font-semibold text-text-primary mb-6">
        Témoignages des Participants
      </h2>
      
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-secondary-50 rounded-lg p-4 border border-secondary-100"
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.avatar}
                    alt={`Photo de ${testimonial.name}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-medium text-text-primary text-sm">
                      {testimonial.name}
                    </h3>
                    <div className="flex items-center space-x-2 text-xs text-text-secondary">
                      <span>{testimonial.role}</span>
                      <span>•</span>
                      <span>{testimonial.specialty}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                
                <blockquote className="text-text-secondary text-sm italic">
                  "{testimonial.content}"
                </blockquote>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Statistics */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary">4.8</div>
            <div className="text-sm text-text-secondary">Note moyenne</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">156</div>
            <div className="text-sm text-text-secondary">Participants 2023</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">92%</div>
            <div className="text-sm text-text-secondary">Satisfaction</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;