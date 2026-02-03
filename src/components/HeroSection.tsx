import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section 
      className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 pt-24 pb-32 relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url(/hero.png)' }}
    >
      <div className="absolute inset-0 bg-background/70" />
      <div className="max-w-4xl mx-auto w-full relative z-10">
        {/* Top link */}
        <a 
          href="#who" 
          className="link-arrow text-sm mb-16 inline-flex opacity-0 animate-fade-in-up"
        >
          Meet the builders of Campfire <ArrowRight className="w-4 h-4" />
        </a>
        
        {/* Main title */}
        <h1 className="hero-title font-gothic text-foreground mb-8 opacity-0 animate-fade-in-up animation-delay-100">
          Campfire
        </h1>
        
        {/* Meta labels */}
        <p className="label-mono text-foreground/70 mb-20 opacity-0 animate-fade-in-up animation-delay-200">
          BUILDERS • 22 FEB • LODHI GARDEN
        </p>
        
        {/* Tagline */}
        <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-snug max-w-2xl opacity-0 animate-fade-in-up animation-delay-300">
          Picnic. People. Projects.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
