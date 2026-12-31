import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 28, stiffness: 280, mass: 0.4 });
  const sy = useSpring(y, { damping: 28, stiffness: 280, mass: 0.4 });
  const [hover, setHover] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setIsFinePointer(fine);
    if (!fine) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHover(!!t?.closest("a, button, [data-cursor='hover']"));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!isFinePointer) return null;

  return (
    <>
      <motion.div
        style={{ translateX: sx, translateY: sy, mixBlendMode: "difference" }}
        animate={{ width: hover ? 40 : 8, height: hover ? 40 : 8, backgroundColor: "#FFFFFF" }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="pointer-events-none fixed left-0 top-0 z-[300] -translate-x-1/2 -translate-y-1/2 rounded-full"
      />
      <motion.div
        style={{ translateX: sx, translateY: sy, mixBlendMode: "difference" }}
        animate={{
          width: 36,
          height: 36,
          borderColor: "#FFFFFF",
          opacity: hover ? 0 : 0.7,
          scale: hover ? 0.4 : 1,
        }}
        transition={{ type: "spring", stiffness: 180, damping: 20, mass: 0.6 }}
        className="pointer-events-none fixed left-0 top-0 z-[300] -translate-x-1/2 -translate-y-1/2 rounded-full border"
      />
    </>
  );
}
