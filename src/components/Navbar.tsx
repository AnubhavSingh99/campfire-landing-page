const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6">
      <div className="flex items-center justify-between">
        <a href="/" className="text-foreground font-medium text-sm tracking-wide">
          Campfire
        </a>
        
        <div className="flex items-center gap-8 text-sm">
          <a href="#about" className="text-foreground/70 hover:text-foreground transition-colors hidden md:block">
            About
          </a>
          <a href="#agenda" className="text-foreground/70 hover:text-foreground transition-colors hidden md:block">
            Agenda
          </a>
          <a href="#attendees" className="text-foreground/70 hover:text-foreground transition-colors hidden md:block">
            Attendees
          </a>
          <a 
            href="#register" 
            className="text-foreground hover:text-foreground/80 transition-colors"
          >
            Register →
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
