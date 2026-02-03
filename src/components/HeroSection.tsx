import { Button } from '@/components/ui/button';
import { MapPin, Calendar, Users } from 'lucide-react';
import FireParticles from './FireParticles';

const HeroSection = () => {
  const scrollToForm = () => {
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      <FireParticles />
      
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Main title */}
        <h1 className="hero-title text-foreground mb-6 opacity-0 animate-fade-in-up">
          Campfire
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in-up animation-delay-100">
          Informal conversations with India's top founders.
          <br className="hidden sm:block" />
          <span className="text-foreground font-medium">No pitches. Just real talk, fire, and connections.</span>
        </p>
        
        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10 opacity-0 animate-fade-in-up animation-delay-200">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Greater Noida</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Feb 2026</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Limited to 50 spots</span>
          </div>
        </div>
        
        {/* CTA */}
        <div className="opacity-0 animate-fade-in-up animation-delay-300">
          <Button 
            variant="hero" 
            size="xl" 
            onClick={scrollToForm}
          >
            Register Now
          </Button>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in-up animation-delay-500">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
