const attendees = [
  { role: 'Tech Student', emoji: '🎓' },
  { role: 'Event Organizer', emoji: '🎪' },
  { role: 'Full-Stack Dev', emoji: '💻' },
  { role: 'Startup Founder', emoji: '🚀' },
  { role: 'Content Creator', emoji: '🎬' },
  { role: 'Product Designer', emoji: '🎨' },
  { role: 'Community Builder', emoji: '🤝' },
  { role: 'You!', emoji: '✨' },
];

const AttendeesSection = () => {
  return (
    <section className="py-24 px-4">
      <div className="container max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
          Who's Coming?
        </h2>
        <p className="text-muted-foreground text-center mb-16">
          A curated mix of builders, dreamers, and doers
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {attendees.map((attendee, index) => (
            <div 
              key={attendee.role}
              className={`group relative aspect-square rounded-xl overflow-hidden ${
                attendee.role === 'You!' ? 'bg-primary/20 border-2 border-primary' : 'bg-card border border-border'
              } flex flex-col items-center justify-center p-4 transition-all duration-300 hover:scale-105 hover:border-primary/50`}
            >
              {/* Blurred avatar placeholder */}
              <div className={`w-16 h-16 rounded-full mb-3 flex items-center justify-center text-3xl ${
                attendee.role === 'You!' ? 'bg-primary/30' : 'bg-muted'
              }`}>
                {attendee.emoji}
              </div>
              
              <span className={`text-sm font-medium text-center ${
                attendee.role === 'You!' ? 'text-primary' : 'text-foreground'
              }`}>
                {attendee.role}
              </span>
              
              {attendee.role === 'You!' && (
                <span className="absolute top-2 right-2 text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                  Apply
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AttendeesSection;
