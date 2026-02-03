const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-20 py-6">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <span className="text-foreground text-sm tracking-wide">
          Builder's Space
        </span>
        
        <a 
          href="#register" 
          className="text-foreground text-sm hover:opacity-70 transition-opacity"
        >
          Register →
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
