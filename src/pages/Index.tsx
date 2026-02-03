import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ContentSection from '@/components/ContentSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: 'url(/hero.png)' }}
      />
      <div className="fixed inset-0 bg-background/70 z-0" />
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <ContentSection />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
