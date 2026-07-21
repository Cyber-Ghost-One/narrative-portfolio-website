import { motion, useScroll } from "framer-motion";
import { useState, useEffect } from "react";
import profileImg from "../profile.png";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (v) => setScrolled(v > 60));
  }, [scrollY]);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
    >
      {/* Background blur */}
      <motion.div
        className="absolute inset-0 backdrop-blur-md border-b border-white/5"
        animate={{ opacity: scrolled ? 1 : 0, backgroundColor: scrolled ? "rgba(8,8,8,0.85)" : "transparent" }}
        transition={{ duration: 0.4 }}
      />

      {/* Logo */}
      <a href="#" className="relative z-10 flex items-center gap-2 group">
        <img
          src={profileImg}
          alt="Alex Mercer"
          className="w-8 h-8 rounded-full object-cover border border-white/10"
        />
        <span className="text-white font-semibold tracking-tight text-sm hidden sm:block">
          Alex Mercer
        </span>
      </a>

      {/* Desktop Links */}
      <div className="relative z-10 hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="text-white/60 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200 relative group"
          >
            {item.label}
            <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
          </a>
        ))}
        <a
          href="#contact"
          className="ml-4 px-4 py-2 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white hover:text-black transition-all duration-300"
        >
          Hire Me
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="relative z-10 md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
        <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>

      {/* Mobile Menu */}
      <motion.div
        className="fixed inset-0 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
        initial={{ opacity: 0, pointerEvents: "none" }}
        animate={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "all" : "none" }}
        transition={{ duration: 0.3 }}
      >
        {navItems.map((item, i) => (
          <motion.a
            key={item.label}
            href={item.href}
            className="text-white text-4xl font-bold"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: menuOpen ? 0 : 20, opacity: menuOpen ? 1 : 0 }}
            transition={{ delay: menuOpen ? i * 0.07 : 0, duration: 0.4 }}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </motion.a>
        ))}
      </motion.div>
    </motion.nav>
  );
}
