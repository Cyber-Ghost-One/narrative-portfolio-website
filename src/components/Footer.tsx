import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import profileImg from "../profile.png";

export default function Footer() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 px-6 md:px-12 py-12">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center gap-3">
          <img
            src={profileImg}
            alt="Alex Mercer"
            className="w-7 h-7 rounded-full object-cover border border-white/10"
          />
          <span className="text-white/40 text-sm">Alex Mercer</span>
        </div>

        <div className="text-white/25 text-xs font-mono text-center">
          © {year} Alex Mercer · Designed & Built with ♥ in San Francisco
        </div>

        <div className="flex items-center gap-6">
          {["Privacy", "Work", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-xs text-white/30 hover:text-white/70 transition-colors font-mono">
              {item}
            </a>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}
