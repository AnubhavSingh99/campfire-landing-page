const attendees = [
  { role: 'Tech Student', desc: 'Building side projects' },
  { role: 'Event Organizer', desc: 'Creating experiences' },
  { role: 'Full-Stack Dev', desc: 'Shipping products' },
  { role: 'Startup Founder', desc: 'Scaling ventures' },
  { role: 'Content Creator', desc: 'Telling stories' },
  { role: 'Product Designer', desc: 'Crafting interfaces' },
  { role: 'Community Builder', desc: 'Connecting people' },
  { role: 'You', desc: 'Making history' },
];

const AttendeesSection = () => {
  return (
    <section id="attendees" className="py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="section-divider mb-12" />
        
        <h2 className="label-mono text-foreground/60 mb-8">
          WHO'S COMING?
        </h2>
        
        <p className="text-2xl md:text-3xl leading-relaxed font-light mb-16 max-w-xl">
          A curated circle of builders, dreamers, and doers.
        </p>
        
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-8">
          {attendees.map((attendee, index) => (
            <div 
              key={attendee.role}
              className={`flex items-center gap-6 py-4 ${
                index < attendees.length - 2 ? 'border-b border-border' : ''
              } ${attendee.role === 'You' ? 'text-accent' : ''}`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                attendee.role === 'You' 
                  ? 'bg-accent/20 border border-accent/50' 
                  : 'bg-secondary'
              }`}>
                {attendee.role.charAt(0)}
              </div>
              <div>
                <p className={`font-medium ${attendee.role === 'You' ? 'text-accent' : ''}`}>
                  {attendee.role}
                </p>
                <p className="text-sm text-foreground/50">{attendee.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AttendeesSection;
