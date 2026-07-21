import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

interface MetricCounterProps {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  accentColor: string;
  index: number;
}

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const isDecimal = target % 1 !== 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [target, duration, active]);

  return count;
}

export default function MetricCounter({ value, suffix, prefix, label, accentColor, index }: MetricCounterProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const count = useCountUp(value, 2, inView);
  const isDecimal = value % 1 !== 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative group p-6 rounded-2xl border border-white/10 bg-white/3 backdrop-blur-sm overflow-hidden hover:border-white/20 transition-all duration-300"
    >
      {/* Glow behind */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl"
        style={{ background: `radial-gradient(ellipse at center, ${accentColor}25 0%, transparent 70%)` }}
      />

      {/* Top accent line */}
      <motion.div
        className="absolute top-0 left-0 h-0.5 rounded-full"
        style={{ background: accentColor }}
        initial={{ width: 0 }}
        animate={inView ? { width: "100%" } : {}}
        transition={{ duration: 1.2, delay: index * 0.12 + 0.3, ease: "easeOut" }}
      />

      <div className="relative">
        <div
          className="text-4xl md:text-5xl font-black tracking-tight mb-2"
          style={{ fontFamily: "'Space Mono', monospace", color: accentColor }}
        >
          {prefix ?? ""}
          {isDecimal ? count.toFixed(1) : count.toLocaleString()}
          <span className="text-2xl md:text-3xl ml-1 opacity-80">{suffix}</span>
        </div>
        <div className="text-sm text-white/50 font-medium uppercase tracking-wide">{label}</div>
      </div>
    </motion.div>
  );
}
