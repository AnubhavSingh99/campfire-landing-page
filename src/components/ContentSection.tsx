import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ContentSection = () => {
  const navigate = useNavigate();

  const goToRegister = () => {
    navigate('/register');
  };

  return (
    <section className="px-6 md:px-12 lg:px-20 pb-32">
      <div className="max-w-4xl mx-auto w-full space-y-32">
        
        {/* Intro paragraphs */}
        <div className="space-y-8">
          <p className="prose-camp text-foreground/90">
            Before there were startups, there were campfires.
          </p>
          <p className="prose-camp text-foreground/70">
            Before the pitch decks, before the term sheets, before the LinkedIn posts... 
            people sat together in open spaces, sharing stories, trading lessons, 
            making connections that would shape their journeys.
          </p>
          <p className="prose-camp text-foreground/70">
            Most meetups feel transactional. Campfire is designed to feel human.
          </p>
        </div>

        {/* What is Campfire */}
        <div className="space-y-8">
          <p className="label-mono text-foreground/50">WHAT IS CAMPFIRE?</p>
          <p className="prose-camp text-foreground/90">
            Builder's Space Campfire Series is a real-world, open-air meetup format — 
            not a conference, not a workshop — but a picnic-style gathering where 
            builders, founders, creators, and curious minds come together in nature.
          </p>
          <div className="space-y-4 text-foreground/70 prose-camp-sm">
            <p>Talk about ideas & projects</p>
            <p>Play games & do fun activities</p>
            <p>Meet people without networking pressure</p>
            <p>Share stories around a "campfire vibe"</p>
          </div>
          <p className="prose-camp text-foreground/90">
            It's about community before clout, conversations before pitches, 
            and connection before content.
          </p>
        </div>

        {/* Lodhi Garden Edition */}
        <div className="space-y-8">
          <p className="label-mono text-foreground/50">CAMPFIRE #1 — LODHI GARDEN</p>
          <p className="prose-camp text-foreground/90">
            Our first Campfire is happening in one of Delhi's most beautiful 
            open spaces — Lodhi Garden.
          </p>
          <p className="prose-camp text-foreground/70">
            Expect a relaxed afternoon with chill group conversations, 
            ice-breaker games, builder intros & project sharing. 
            Picnic energy + community vibes.
          </p>
          <p className="prose-camp text-foreground/90">
            No stage. No mic. No pressure.
          </p>
          <p className="prose-camp text-foreground/90">
            Just people, ideas, and good energy.
          </p>
        </div>

        {/* Who Should Come */}
        <div id="who" className="space-y-8">
          <p className="label-mono text-foreground/50">WHO SHOULD COME?</p>
          <div className="space-y-4 prose-camp text-foreground/90">
            <p>Builders & developers</p>
            <p>Startup founders & solopreneurs</p>
            <p>Designers, creators & community people</p>
            <p>Anyone with an idea — or curiosity</p>
          </div>
          <p className="prose-camp text-foreground/70">
            Whether you're building something or just thinking about it — you belong here.
          </p>
        </div>

        {/* Flow */}
        <div className="space-y-8">
          <p className="label-mono text-foreground/50">FLOW OF THE MEETUP</p>
          <div className="space-y-6">
            <div className="flex gap-8">
              <span className="label-mono text-foreground/50 w-32 shrink-0">12:00 PM</span>
              <span className="prose-camp-sm text-foreground/90">Arrival & casual intros</span>
            </div>
            <div className="flex gap-8">
              <span className="label-mono text-foreground/50 w-32 shrink-0">12:20 PM</span>
              <span className="prose-camp-sm text-foreground/90">Icebreakers + fun games</span>
            </div>
            <div className="flex gap-8">
              <span className="label-mono text-foreground/50 w-32 shrink-0">12:50 PM</span>
              <span className="prose-camp-sm text-foreground/90">Builder circle — ideas, stories, projects</span>
            </div>
            <div className="flex gap-8">
              <span className="label-mono text-foreground/50 w-32 shrink-0">1:30 PM</span>
              <span className="prose-camp-sm text-foreground/90">Free networking, photos, chill</span>
            </div>
          </div>
          <p className="text-foreground/50 text-sm">
            (Flexible, vibe-based — not rigid.)
          </p>
        </div>

        {/* What to Bring */}
        <div className="space-y-8">
          <p className="label-mono text-foreground/50">WHAT TO BRING</p>
          <div className="space-y-4 prose-camp-sm text-foreground/70">
            <p>A mat / cloth to sit on</p>
            <p>Water bottle</p>
            <p>Snacks (optional, sharing welcome)</p>
            <p>Your ideas, curiosity, and good energy</p>
          </div>
        </div>

        {/* Why */}
        <div className="space-y-8">
          <p className="label-mono text-foreground/50">WHY WE'RE DOING THIS</p>
          <p className="prose-camp text-foreground/90">
            Most meetups feel transactional.
          </p>
          <p className="prose-camp text-foreground/90">
            Campfire is designed to feel human.
          </p>
          <div className="space-y-4 prose-camp text-foreground/70">
            <p>We want builders to feel seen.</p>
            <p>Feel relaxed.</p>
            <p>Feel part of something.</p>
          </div>
          <p className="prose-camp text-foreground/90">
            This isn't about pitching. It's about belonging.
          </p>
        </div>

        {/* Event Details */}
        <div className="space-y-8 border-t border-border pt-16">
          <p className="label-mono text-foreground/50">EVENT DETAILS</p>
          <div className="space-y-4">
            <div className="flex gap-8">
              <span className="label-mono text-foreground/50 w-24">NAME</span>
              <span className="prose-camp-sm text-foreground/90">Builder's Space — Campfire Series #1</span>
            </div>
            <div className="flex gap-8">
              <span className="label-mono text-foreground/50 w-24">LOCATION</span>
              <span className="prose-camp-sm text-foreground/90">Lodhi Garden, Delhi</span>
            </div>
            <div className="flex gap-8">
              <span className="label-mono text-foreground/50 w-24">DATE</span>
              <span className="prose-camp-sm text-foreground/90">22 February</span>
            </div>
            <div className="flex gap-8">
              <span className="label-mono text-foreground/50 w-24">TIME</span>
              <span className="prose-camp-sm text-foreground/90">12:00 PM – 2:00 PM</span>
            </div>
          </div>
          
          <div className="pt-8">
            <Button 
              variant="hero" 
              size="xl" 
              onClick={goToRegister}
              className="group"
            >
              Register Now
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContentSection;
