import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useInView } from "react-intersection-observer";

interface ImageGalleryProps {
  images: string[];
  accentColor: string;
}

export default function ImageGallery({ images, accentColor }: ImageGalleryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {/* Label */}
      <div className="flex items-center justify-between mb-6 px-1">
        <span className="text-xs font-mono text-white/30 uppercase tracking-widest">Image Gallery</span>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-all duration-200"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-all duration-200"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Horizontal scroll container */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {images.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex-none w-72 md:w-96 h-56 md:h-64 rounded-xl overflow-hidden snap-start group relative"
            style={{ border: `1px solid ${accentColor}20` }}
          >
            <img
              src={src}
              alt={`Gallery image ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: `linear-gradient(to top, ${accentColor}40, transparent)` }}
            />
            {/* Image number */}
            <div className="absolute bottom-3 right-3 text-xs font-mono text-white/60 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full">
              {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Scroll track */}
      <div className="h-px bg-white/5 mt-4 mx-1 relative overflow-hidden rounded-full">
        <motion.div
          className="h-full rounded-full"
          style={{ background: accentColor, width: `${(1 / images.length) * 100}%` }}
          animate={inView ? { x: [0, `${(images.length - 1) * 100}%`, 0] } : {}}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>
    </motion.div>
  );
}
