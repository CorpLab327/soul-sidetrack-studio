import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import kiweeImg from "@/assets/kiwee-hummingbird.png";

/**
 * Floating Kiwee the Tech-Hummingbird — follows the user down the page,
 * zipping near section headers and hovering beside the email input
 * in the Pre-Register (WaitlistCTA) section.
 */

type KiweeTarget = {
  x: number;
  y: number;
  settled: boolean; // true = gentle hover at email box
};

const SECTION_IDS = [
  // Add id attributes to sections you want Kiwee to zip near
  "early-access",
  "vibe-check",
  "thought-bubble",
  "waitlist-cta",
  "experience",
  "how-we-roll",
  "side-quest",
  "auto-vlog",
  "kiwee-section",
  "crew-section",
];

const FloatingKiwee = () => {
  const [target, setTarget] = useState<KiweeTarget>({ x: 48, y: 120, settled: false });
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();
  const rafRef = useRef<number | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Only show after scrolling past the hero
    if (latest < 400) {
      setVisible(false);
      return;
    }
    setVisible(true);

    // Debounce with rAF
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      computeTarget();
    });
  });

  const computeTarget = () => {
    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;

    // Check if WaitlistCTA email input is in view
    const emailInput = document.querySelector<HTMLElement>("#waitlist-cta input[type='email']");
    if (emailInput) {
      const rect = emailInput.getBoundingClientRect();
      // If the email box is visible in the viewport
      if (rect.top > 0 && rect.top < viewportH - 40) {
        setTarget({
          x: Math.min(rect.left - 52, viewportW - 80),
          y: rect.top - 8,
          settled: true,
        });
        return;
      }
    }

    // Otherwise, find the nearest visible section header and hover near it
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      // Section header roughly in the upper-middle viewport
      if (rect.top > -100 && rect.top < viewportH * 0.55) {
        // Position Kiwee to the right of the heading area
        const heading = el.querySelector("h2, h3");
        if (heading) {
          const hRect = heading.getBoundingClientRect();
          setTarget({
            x: Math.min(hRect.right + 12, viewportW - 80),
            y: hRect.top - 4,
            settled: false,
          });
        } else {
          setTarget({
            x: Math.min(rect.right - 40, viewportW - 80),
            y: rect.top + 20,
            settled: false,
          });
        }
        return;
      }
    }
  };

  // Cleanup
  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  // Hide on small screens — the floating mascot can be distracting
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
      className="fixed z-50 pointer-events-none"
      animate={{
        x: target.x,
        y: target.y,
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.6,
      }}
      transition={{
        type: "spring",
        stiffness: target.settled ? 120 : 60,
        damping: target.settled ? 18 : 14,
        mass: 0.8,
      }}
      style={{ top: 0, left: 0 }}
    >
      {/* Digital trail glow */}
      <motion.div
        className="absolute -inset-3 rounded-full opacity-40 blur-md"
        style={{
          background:
            "radial-gradient(circle, hsl(189 72% 73% / 0.6) 0%, hsl(24 100% 56% / 0.2) 60%, transparent 100%)",
        }}
        animate={{
          scale: target.settled ? [1, 1.15, 1] : [1, 1.3, 1],
          opacity: target.settled ? [0.4, 0.6, 0.4] : [0.3, 0.5, 0.3],
        }}
        transition={{ duration: target.settled ? 2 : 1.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Kiwee image */}
      <motion.img
        src={kiweeImg}
        alt="Kiwee the Tech-Hummingbird"
        className="w-12 h-12 object-contain drop-shadow-lg"
        animate={
          target.settled
            ? { y: [0, -4, 0], rotate: [0, 3, 0] }
            : { y: [0, -6, 0], rotate: [-8, 8, -8] }
        }
        transition={{
          duration: target.settled ? 2.5 : 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
};

export default FloatingKiwee;
