const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur border-b z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-lg font-semibold tracking-wide">Himanshu</h1>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a
            href="#projects"
            className="text-gray-700 hover:text-black transition"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="text-gray-700 hover:text-black transition"
          >
            Contact
          </a>

          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noreferrer"
            className="border px-4 py-2 rounded-lg hover:bg-black hover:text-white transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
