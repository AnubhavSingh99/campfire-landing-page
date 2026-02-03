import { Flame, Users, Lightbulb } from 'lucide-react';

const AboutSection = () => {
  return (
    <section className="py-24 px-4">
      <div className="container max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center">
          What is <span className="text-gradient">Campfire</span>?
        </h2>
        
        <p className="text-lg md:text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto leading-relaxed">
          Think Artifact meets Blueprint — but for Indian builders. Gather around the fire, 
          share war stories, and spark ideas that might just change everything.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Flame className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Real Stories</h3>
            <p className="text-muted-foreground text-sm">
              Past guests include Machao founders, tech interns who became CEOs. Unfiltered insights only.
            </p>
          </div>
          
          <div className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Curated Circle</h3>
            <p className="text-muted-foreground text-sm">
              50 handpicked founders, creators, and builders. Quality over quantity, always.
            </p>
          </div>
          
          <div className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Lightbulb className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Deep Dives</h3>
            <p className="text-muted-foreground text-sm">
              Next up: Full-stack dev, event building, and startup lessons from the trenches.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
