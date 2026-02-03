const AboutSection = () => {
  return (
    <section id="about" className="py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="section-divider mb-12" />
        
        <h2 className="label-mono text-foreground/60 mb-8">
          WHAT IS CAMPFIRE?
        </h2>
        
        <div className="space-y-8 max-w-2xl">
          <p className="text-2xl md:text-3xl leading-relaxed font-light">
            Think Artifact meets Blueprint — but for Indian builders.
          </p>
          
          <p className="text-lg text-foreground/70 leading-relaxed">
            Gather around the fire, share war stories, and spark ideas that might just change everything. 
            No pitches. No investors. Just founders helping founders.
          </p>
          
          <p className="text-lg text-foreground/70 leading-relaxed">
            Past guests include Machao founders, tech interns who became CEOs, and builders who shipped 
            products that millions now use daily.
          </p>
          
          <p className="text-lg leading-relaxed">
            This February: Deep dives on full-stack development, event building, and startup lessons 
            from the trenches.
          </p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 pt-12 border-t border-border">
          <div>
            <p className="text-4xl md:text-5xl font-light mb-2">50</p>
            <p className="label-mono text-foreground/60 text-xs">SPOTS</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-light mb-2">1</p>
            <p className="label-mono text-foreground/60 text-xs">NIGHT</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-light mb-2">∞</p>
            <p className="label-mono text-foreground/60 text-xs">CONNECTIONS</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
