const Footer = () => {
  return (
    <footer className="py-16 px-6 md:px-12 lg:px-20 border-t border-border">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between gap-8">
        <div>
          <p className="font-gothic text-2xl mb-2">Campfire</p>
          <p className="text-foreground/50 text-sm">
            by Builder's Space
          </p>
        </div>
        
        <div className="text-sm text-foreground/50 md:text-right space-y-1">
          <p>Lodhi Garden, Delhi</p>
          <p>22 February, 12 PM</p>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto mt-16 pt-8 border-t border-border">
        <p className="text-xs text-foreground/30">
          © 2025 Builder's Space
        </p>
      </div>
    </footer>
  );
};

export default Footer;
