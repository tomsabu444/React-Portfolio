import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";

interface ComicResumeBubbleProps {
  visible: boolean;
  isOverDark: boolean;
  onOpen: () => void;
}

const HALFTONE_DOTS: { cx: number; cy: number; r: number; opacity: number }[] = [
  // Top-right Ben-Day halftone cluster
  { cx: 160, cy: 15, r: 1.5, opacity: 0.7 },
  { cx: 172, cy: 13, r: 1.9, opacity: 0.85 },
  { cx: 184, cy: 12, r: 2.2, opacity: 0.9 },
  { cx: 196, cy: 11, r: 2.3, opacity: 0.95 },
  { cx: 208, cy: 10, r: 2.1, opacity: 0.9 },
  { cx: 220, cy: 10, r: 1.7, opacity: 0.75 },
  { cx: 232, cy: 11, r: 1.2, opacity: 0.55 },
  { cx: 242, cy: 15, r: 0.9, opacity: 0.4 },
  { cx: 234, cy: 23, r: 2.1, opacity: 0.85 },
  { cx: 244, cy: 25, r: 1.4, opacity: 0.6 },
  { cx: 234, cy: 35, r: 2.0, opacity: 0.85 },
  { cx: 244, cy: 37, r: 1.3, opacity: 0.55 },
  { cx: 233, cy: 47, r: 1.7, opacity: 0.75 },
  { cx: 243, cy: 49, r: 1.0, opacity: 0.45 },
  { cx: 232, cy: 59, r: 1.3, opacity: 0.6 },

  // Bottom-left Ben-Day halftone cluster
  { cx: 22, cy: 66, r: 1.4, opacity: 0.65 },
  { cx: 14, cy: 76, r: 1.1, opacity: 0.5 },
  { cx: 26, cy: 78, r: 2.1, opacity: 0.85 },
  { cx: 16, cy: 88, r: 1.4, opacity: 0.6 },
  { cx: 28, cy: 90, r: 2.3, opacity: 0.9 },
  { cx: 20, cy: 100, r: 1.7, opacity: 0.75 },
  { cx: 32, cy: 102, r: 2.4, opacity: 0.95 },
  { cx: 44, cy: 102, r: 2.3, opacity: 0.9 },
  { cx: 56, cy: 102, r: 2.2, opacity: 0.9 },
  { cx: 68, cy: 102, r: 2.0, opacity: 0.85 },
  { cx: 80, cy: 102, r: 1.7, opacity: 0.75 },
  { cx: 92, cy: 102, r: 1.3, opacity: 0.55 },
  { cx: 34, cy: 112, r: 1.7, opacity: 0.7 },
  { cx: 46, cy: 113, r: 1.8, opacity: 0.75 },
  { cx: 58, cy: 113, r: 1.6, opacity: 0.65 },
  { cx: 70, cy: 113, r: 1.3, opacity: 0.5 },
  { cx: 46, cy: 122, r: 1.1, opacity: 0.45 },
  { cx: 58, cy: 122, r: 1.0, opacity: 0.4 },
];

// Tail tip lands at x=230, y=152 -> aligns cleanly with the center of the bottom-right FAB (48px mobile / 56px desktop)
const BUBBLE_PATH =
  "M 32 34 L 226 20 L 224 92 L 206 92 L 222 108 L 208 111 L 230 152 L 188 114 L 202 110 L 180 92 L 40 92 Z";

const INNER_SHADE_PATH =
  "M 43 81 L 220 83 L 220 89 L 203 89 L 217 105 L 204 108 L 222 141 L 195 112 L 207 108 L 185 89 L 43 89 Z";

// Comic starburst spark rays around the FAB-to-tail docking junction
const JUNCTION_SPARKS = [
  "M 195 135 L 183 131",
  "M 234 127 L 244 121",
  "M 237 141 L 248 140",
];

const bubbleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.2, rotate: -14, y: 14 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 440,
      damping: 19,
      mass: 0.8,
      when: "beforeChildren",
      staggerChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.25,
    rotate: 8,
    y: 12,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

const reducedBubbleVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

const inkStrokeVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { type: "spring", bounce: 0.3, duration: 0.45 },
  },
};

const sparkVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: [0, 1, 1, 0],
    opacity: [0, 1, 0.9, 0],
    transition: {
      duration: 1.0,
      repeat: Infinity,
      repeatDelay: 0.65,
      ease: "easeOut",
    },
  },
};

const halftoneVariants: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 320, damping: 20 },
  },
};

function ComicResumeBubble({ visible, isOverDark, onOpen }: ComicResumeBubbleProps) {
  const prefersReducedMotion = useReducedMotion();

  const inkColor = "#151414";
  const halftoneColor = isOverDark ? "#F1F1F1" : "#151414";
  const accentColor = isOverDark ? "#F1F1F1" : "#151414";

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#resume"
          onClick={onOpen}
          aria-label="View resume here"
          variants={prefersReducedMotion ? reducedBubbleVariants : bubbleVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          whileHover={prefersReducedMotion ? undefined : { scale: 1.04, rotate: -1.5 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          style={{ transformOrigin: "88.5% 98%" }}
          className="absolute bottom-[calc(100%-10px)] right-0 z-0 w-[208px] sm:w-[240px] block cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { rotate: [0, -1.2, 0.8, 0] }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
            }
            style={{ transformOrigin: "88.5% 98%" }}
            className="relative w-full"
          >
            <svg
              viewBox="0 0 260 154"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto overflow-visible drop-shadow-[2px_3px_0px_rgba(0,0,0,0.22)]"
            >
              {/* Ben-Day Halftone Dot Clusters */}
              <motion.g
                fill={halftoneColor}
                variants={prefersReducedMotion ? undefined : halftoneVariants}
                style={{ transformOrigin: "130px 74px" }}
              >
                {HALFTONE_DOTS.map((dot, idx) => (
                  <circle
                    key={idx}
                    cx={dot.cx}
                    cy={dot.cy}
                    r={dot.r}
                    opacity={isOverDark ? dot.opacity * 0.85 : dot.opacity}
                  />
                ))}
              </motion.g>

              {/* Animated Outer Comic Speed-Line Accent (Top-Left) */}
              <motion.path
                d="M 23 56 L 19 25 L 128 18"
                stroke={accentColor}
                strokeWidth="3.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
                variants={prefersReducedMotion ? undefined : inkStrokeVariants}
              />

              {/* Comic Impact Spark Rays at the FAB Docking Junction */}
              {JUNCTION_SPARKS.map((d, idx) => (
                <motion.path
                  key={idx}
                  d={d}
                  stroke={accentColor}
                  strokeWidth="3"
                  strokeLinecap="round"
                  variants={prefersReducedMotion ? undefined : sparkVariants}
                />
              ))}

              {/* Subtle Light Halo when over dark About section so black frame stays sharp */}
              {isOverDark && (
                <path
                  d={BUBBLE_PATH}
                  fill="none"
                  stroke="#F1F1F1"
                  strokeWidth="9.5"
                  strokeLinejoin="miter"
                />
              )}

              {/* Main Comic Bubble Fill + Bold Ink Outline (physically docked into FAB) */}
              <path
                d={BUBBLE_PATH}
                fill="#FFFFFF"
                stroke={inkColor}
                strokeWidth="5.2"
                strokeLinejoin="miter"
              />

              {/* Subtle Inner Pop-Art Shading along bottom edge & lightning tail */}
              <path d={INNER_SHADE_PATH} fill="#E5E5E5" />

              {/* Top-Right Inner Comic Corner Accent */}
              <motion.path
                d="M 188 30 L 218 28 L 217 51"
                stroke={inkColor}
                strokeWidth="3"
                strokeLinecap="square"
                strokeLinejoin="miter"
                variants={prefersReducedMotion ? undefined : inkStrokeVariants}
              />
            </svg>

            {/* Comic Callout Text Positioned Inside the Skewed Frame */}
            <div className="pointer-events-none absolute inset-x-[15%] top-[19%] bottom-[41%] flex items-center justify-center -rotate-[3deg]">
              <span className="font-secondary text-[13px] sm:text-[15px] font-bold uppercase tracking-wider text-foreground leading-tight text-center">
                VIEW RESUME HERE!
              </span>
            </div>
          </motion.div>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

export default ComicResumeBubble;
