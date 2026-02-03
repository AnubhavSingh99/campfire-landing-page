const agendaItems = [
  {
    time: '7:00 PM',
    title: 'Fire Lit, Introductions',
    description: 'The circle forms. Everyone shares their story in 60 seconds.',
  },
  {
    time: '8:00 PM',
    title: 'Founder Stories',
    description: 'Deep dive sessions with featured builders. The failures, the pivots, the breakthroughs.',
  },
  {
    time: '9:00 PM',
    title: 'Open Campfire',
    description: 'Unstructured conversations. The best ideas happen here.',
  },
  {
    time: '10:00 PM',
    title: 'Networking',
    description: 'Exchange contacts. Find your co-founder. Plan your next move.',
  },
];

const AgendaSection = () => {
  return (
    <section id="agenda" className="py-32 px-6 md:px-12 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="section-divider mb-12" />
        
        <h2 className="label-mono text-foreground/60 mb-16">
          THE EVENING
        </h2>
        
        <div className="space-y-0">
          {agendaItems.map((item, index) => (
            <div 
              key={item.time}
              className={`grid md:grid-cols-[140px_1fr] gap-4 md:gap-12 py-8 ${
                index !== agendaItems.length - 1 ? 'border-b border-border' : ''
              }`}
            >
              <p className="label-mono text-accent">{item.time}</p>
              <div>
                <h3 className="text-xl md:text-2xl font-light mb-2">{item.title}</h3>
                <p className="text-foreground/60">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgendaSection;
