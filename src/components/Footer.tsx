import { ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-16 px-6 md:px-12 border-t border-border">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="font-gothic text-3xl mb-4">Campfire</p>
            <p className="text-foreground/60 text-sm">
              Organized by The Builder Community
            </p>
          </div>
          
          <div className="space-y-4 md:text-right">
            <p className="label-mono text-foreground/60 text-xs">GREATER NOIDA, INDIA</p>
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noopener noreferrer"
              className="link-arrow text-sm inline-flex"
            >
              Questions? WhatsApp us <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-xs text-foreground/40">
            © 2026 Campfire. Built with fire for builders, by builders.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
