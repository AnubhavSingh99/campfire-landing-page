import { Flame, Mic, MessageCircle, Users } from 'lucide-react';

const agendaItems = [
  {
    time: '7 PM',
    title: 'Fire Lit, Intros',
    description: 'Circle forms, everyone shares their story in 60 seconds',
    icon: Flame,
  },
  {
    time: '8 PM',
    title: 'Founder Stories',
    description: 'Deep dive sessions with featured builders',
    icon: Mic,
  },
  {
    time: '9 PM',
    title: 'Open Campfire Chats',
    description: 'Unstructured conversations, real connections',
    icon: MessageCircle,
  },
  {
    time: '10 PM',
    title: 'Networking',
    description: 'Exchange contacts, find your next co-founder',
    icon: Users,
  },
];

const AgendaSection = () => {
  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="container max-w-3xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
          The Night
        </h2>
        <p className="text-muted-foreground text-center mb-16">
          One evening. Four acts. Zero fluff.
        </p>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
          
          {agendaItems.map((item, index) => (
            <div 
              key={item.time}
              className={`relative flex items-start gap-6 mb-12 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 mt-5 glow-primary" />
              
              {/* Content */}
              <div className={`ml-10 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                <div className={`inline-flex items-center gap-2 mb-2 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <span className="text-primary font-bold text-lg">{item.time}</span>
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgendaSection;
