import { motion } from "framer-motion";

const items = [
  "UX Design", "•", "Frontend Engineering", "•", "Design Systems", "•",
  "Brand Identity", "•", "Product Strategy", "•", "Motion Design", "•",
  "React / TypeScript", "•", "User Research", "•", "Prototyping", "•",
];

export default function MarqueeBanner({ direction = 1 }: { direction?: 1 | -1 }) {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-white/5 py-4 my-8">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: direction === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`text-sm font-mono tracking-wide shrink-0 ${
              item === "•" ? "text-white/20" : "text-white/40"
            }`}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
