import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const scrollToForm = () => {
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 py-32 overflow-hidden grid-pattern">
      {/* Ember glows */}
      <div className="ember-glow top-1/4 left-1/4" />
      <div className="ember-glow bottom-1/4 right-1/4" style={{ animationDelay: '2s' }} />
      
      <div className="relative z-10 max-w-4xl">
        {/* Meet the founders link */}
        <a 
          href="#attendees" 
          className="link-arrow text-sm mb-12 inline-flex opacity-0 animate-fade-in-up"
        >
          Meet the builders of Campfire <ArrowRight className="w-4 h-4" />
        </a>
        
        {/* Main title - Gothic blackletter style */}
        <h1 className="hero-title font-gothic text-foreground mb-8 opacity-0 animate-fade-in-up animation-delay-100">
          Campfire
        </h1>
        
        {/* Labels */}
        <p className="label-mono text-foreground/80 mb-16 opacity-0 animate-fade-in-up animation-delay-200">
          FOUNDERS • FEB 2026 — GREATER NOIDA
        </p>
        
        {/* Description */}
        <div className="max-w-xl space-y-6 opacity-0 animate-fade-in-up animation-delay-300">
          <p className="text-lg md:text-xl leading-relaxed">
            Before there were startups, there were campfires.
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/80">
            Before the unicorns, before the pitch decks, before the term sheets… 
            founders sat together sharing stories, trading lessons, 
            making connections that would shape their journeys.
          </p>
        </div>
        
        {/* CTA */}
        <div className="mt-16 opacity-0 animate-fade-in-up animation-delay-400">
          <Button 
            variant="hero" 
            size="xl" 
            onClick={scrollToForm}
            className="group"
          >
            Register Now
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
