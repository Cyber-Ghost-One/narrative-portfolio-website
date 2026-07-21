import { useEffect, useState } from "react";

interface SectionColor {
  id: string;
  color: string;
}

function hexToRgb(hex: string): [number, number, number] {
  // Handle rgb() format too
  if (hex.startsWith("rgb")) {
    const match = hex.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (match) return [parseInt(match[1]), parseInt(match[2]), parseInt(match[3])];
  }
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return [8, 8, 8];
  return [
    parseInt(result[1], 16),
    parseInt(result[2], 16),
    parseInt(result[3], 16),
  ];
}

export function useScrollBackground(sections: SectionColor[]) {
  const [bgColor, setBgColor] = useState(sections[0]?.color ?? "#080808");

  useEffect(() => {
    if (sections.length === 0) return;

    let currentRgb: [number, number, number] = hexToRgb(sections[0].color);
    let targetRgb: [number, number, number] = [...currentRgb] as [number, number, number];
    let rafId: number;
    let lastColorStr = "";

    const getSectionColor = (): [number, number, number] => {
      const scrollY = window.scrollY;
      const windowH = window.innerHeight;
      const viewportMid = scrollY + windowH * 0.45;

      let activeColor = sections[0].color;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const el = document.getElementById(section.id);
        if (!el) continue;
        const elTop = el.offsetTop;
        const elBottom = elTop + el.offsetHeight;

        if (viewportMid >= elTop && viewportMid <= elBottom) {
          activeColor = section.color;
          break;
        }

        // If scrolled past the section top, use it (fallback for last visible)
        if (viewportMid >= elTop) {
          activeColor = section.color;
          break;
        }
      }

      return hexToRgb(activeColor);
    };

    const loop = () => {
      const dr = (targetRgb[0] - currentRgb[0]) * 0.04;
      const dg = (targetRgb[1] - currentRgb[1]) * 0.04;
      const db = (targetRgb[2] - currentRgb[2]) * 0.04;

      if (Math.abs(dr) > 0.3 || Math.abs(dg) > 0.3 || Math.abs(db) > 0.3) {
        currentRgb = [
          currentRgb[0] + dr,
          currentRgb[1] + dg,
          currentRgb[2] + db,
        ];
        const color = `rgb(${Math.round(currentRgb[0])}, ${Math.round(currentRgb[1])}, ${Math.round(currentRgb[2])})`;
        if (color !== lastColorStr) {
          lastColorStr = color;
          setBgColor(color);
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    const handleScroll = () => {
      targetRgb = getSectionColor();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check
    handleScroll();
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [sections.length]);

  return bgColor;
}
