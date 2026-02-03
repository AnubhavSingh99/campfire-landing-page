import { Button } from '@/components/ui/button';
import { Flame } from 'lucide-react';

const Navbar = () => {
  const scrollToForm = () => {
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
      <div className="container max-w-6xl flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
          <Flame className="w-6 h-6 text-primary" />
          <span className="font-bold text-lg">Campfire</span>
        </a>
        
        <Button 
          variant="hero" 
          size="sm" 
          onClick={scrollToForm}
        >
          Register
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
