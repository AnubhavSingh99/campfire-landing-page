import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import AgendaSection from '@/components/AgendaSection';
import AttendeesSection from '@/components/AttendeesSection';
import RegistrationForm from '@/components/RegistrationForm';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <AgendaSection />
      <AttendeesSection />
      <RegistrationForm />
      <Footer />
    </div>
  );
};

export default Index;
