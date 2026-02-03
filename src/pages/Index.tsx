import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ContentSection from '@/components/ContentSection';
import RegistrationForm from '@/components/RegistrationForm';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <ContentSection />
      <RegistrationForm />
      <Footer />
    </div>
  );
};

export default Index;
