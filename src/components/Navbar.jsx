import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "Projects", id: "projects" },
    { name: "About", id: "about" },
    { name: "Certifications", id: "certifications" },
    { name: "Contact", id: "contact" },
  ];

 const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (!section) return;

  setIsOpen(false); // close menu first

  setTimeout(() => {
    const navbarHeight = 80; // must match navbar height
    const sectionTop =
      section.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: sectionTop - navbarHeight,
      behavior: "smooth",
    });
  }, 300); // wait for mobile menu animation to finish
};


  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 overflow-x-hidden transition-all duration-500
        ${
          scrolled
            ? "bg-gray-900/95 backdrop-blur-xl py-4 border-b border-gray-800/30"
            : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* HEADER ROW */}
        <div className="flex items-center justify-between w-full">
          {/* LOGO */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection("home")}
            className="cursor-pointer flex items-center gap-2 shrink-0"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 blur-lg rounded-xl" />
              <div className="relative bg-gray-900 px-4 py-2 rounded-xl border border-gray-700">
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  PORTFOLIO
                </span>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-1">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles size={14} className="text-cyan-400" />
              </motion.div>
              <span className="text-xs text-gray-400">DEVELOPER</span>
            </div>
          </motion.div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.name}
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
                className="relative"
              >
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="relative z-10 px-4 py-2 text-gray-300 hover:text-white"
                >
                  {item.name}
                </button>

                {hoveredItem === item.name && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 bg-cyan-500/10 rounded-lg"
                  />
                )}
              </div>
            ))}
          </div>

          {/* MOBILE BUTTON (FIXED) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-gray-800 shrink-0"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-4 bg-gray-900 rounded-xl overflow-hidden"
            >
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="w-full px-4 py-4 text-left text-gray-300 hover:bg-gray-800"
                >
                  {item.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
