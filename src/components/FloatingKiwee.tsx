import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import kiweeImg from "@/assets/kiwee-hummingbird.png";

/**
 * Floating Kiwee mascot — anchored to a consistent bottom-right corner on desktop
 * so it never overlaps section content. Gently hovers beside the waitlist email
 * input when that section is in view.
 */

type KiweeTarget = {
  x: number;
  y: number;
  settled: boolean;
};

const FloatingKiwee = () => {
  const [target, setTarget] = useState<KiweeTarget>({ x: 0, y: 0, settled: false });
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();
  const rafRef = useRef<number | null>(null);

  const computeTarget = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Hover near email input when waitlist section is on screen
    const emailInput = document.querySelector<HTMLElement>("#waitlist-cta input[type='email']");
    if (emailInput) {
      const rect = emailInput.getBoundingClientRect();
      if (rect.top > 40 && rect.top < vh - 40) {
        setTarget({
          x: Math.min(Math.max(rect.left - 64, 16), vw - 80),
          y: rect.top - 16,
          settled: true,
        });
        return;
      }
    }

    // Default: fixed bottom-right corner — out of content's way
    setTarget({
      x: vw - 96,
      y: vh - 112,
      settled: false,
    });
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest < 400) {
      setVisible(false);
      return;
    }
    setVisible(true);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(computeTarget);
  });

  useEffect(() => {
    const onResize = () => computeTarget();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (isMobile) return null;

  return (
    <motion.div
      className="fixed z-40 pointer-events-none"
      animate={{
        x: target.x,
        y: target.y,
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.6,
      }}
      transition={{
        type: "spring",
        stiffness: target.settled ? 120 : 70,
        damping: target.settled ? 18 : 16,
        mass: 0.8,
      }}
      style={{ top: 0, left: 0 }}
    >
      <motion.div
        className="absolute -inset-3 rounded-full opacity-40 blur-md"
        style={{
          background:
            "radial-gradient(circle, hsl(189 72% 73% / 0.6) 0%, hsl(24 100% 56% / 0.2) 60%, transparent 100%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={kiweeImg}
        alt="Kiwee the mascot"
        className="w-16 h-16 object-contain drop-shadow-lg"
        animate={{ y: [0, -5, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
};

export default FloatingKiwee;
