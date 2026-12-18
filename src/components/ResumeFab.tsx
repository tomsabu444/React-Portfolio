import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FileText } from "lucide-react";
import { useConsent } from "@/context/consent-context";
import ComicResumeBubble from "@/components/ComicResumeBubble";

export const OPEN_RESUME_EVENT = "portfolio:open-resume";

const INITIAL_DELAY_MS = 2500;
const VISIBLE_DURATION_MS = 8000;
const REPEAT_INTERVAL_MS = 12000;
const MAX_APPEARANCES = 3;

function ResumeFab() {
  const { consent } = useConsent();
  const prefersReducedMotion = useReducedMotion();
  const fabRef = useRef<HTMLAnchorElement>(null);
  const [isOverDark, setIsOverDark] = useState(false);
  const [bubbleTickVisible, setBubbleTickVisible] = useState(false);
  const [hasOpenedResume, setHasOpenedResume] = useState(false);

  // Avoid overlapping the full-width cookie consent banner on small screens while undecided
  const visibilityClass = consent === null ? "hidden sm:flex" : "flex";

  // Silence bubble permanently if visitor navigates directly to #resume
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash.toLowerCase() === "#resume") {
        setHasOpenedResume(true);
      }
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Periodic comic speech bubble cadence (2.5s initial -> 8s visible -> every 12s up to 3 peeks)
  useEffect(() => {
    if (hasOpenedResume) return;

    let showTimer = 0;
    let hideTimer = 0;
    let count = 0;
    let cancelled = false;

    const triggerPeek = () => {
      if (cancelled || count >= MAX_APPEARANCES) return;
      count += 1;
      setBubbleTickVisible(true);

      hideTimer = window.setTimeout(() => {
        if (cancelled) return;
        setBubbleTickVisible(false);

        if (count < MAX_APPEARANCES) {
          showTimer = window.setTimeout(triggerPeek, REPEAT_INTERVAL_MS);
        }
      }, VISIBLE_DURATION_MS);
    };

    showTimer = window.setTimeout(triggerPeek, INITIAL_DELAY_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [hasOpenedResume]);

  // Invert FAB & bubble contrast when overlapping the dark About section polygon on the right edge
  useEffect(() => {
    let rafId = 0;

    const updateContrast = () => {
      rafId = 0;
      const fabEl = fabRef.current;
      const aboutEl = document.querySelector("section#about");
      if (!fabEl || !aboutEl) {
        setIsOverDark(false);
        return;
      }

      const fabRect = fabEl.getBoundingClientRect();
      if (fabRect.height === 0) return;

      const aboutRect = aboutEl.getBoundingClientRect();
      const fabCenterY = fabRect.top + fabRect.height / 2;

      // Matches AboutPage's right-edge clipPath: top-right ~1-2%, bottom-right ~88-89%
      const darkTop = aboutRect.top + aboutRect.height * 0.02;
      const darkBottom = aboutRect.top + aboutRect.height * 0.89;

      setIsOverDark(fabCenterY >= darkTop && fabCenterY <= darkBottom);
    };

    const scheduleCheck = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateContrast);
      }
    };

    scheduleCheck();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    // Re-check once lazy-loaded AboutPage mounts into the DOM
    const observer = new MutationObserver(scheduleCheck);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      observer.disconnect();
    };
  }, []);

  const handleOpenResume = () => {
    setHasOpenedResume(true);
    setBubbleTickVisible(false);
    if (typeof window !== "undefined" && window.location.hash.toLowerCase() === "#resume") {
      window.dispatchEvent(new CustomEvent(OPEN_RESUME_EVENT));
    }
  };

  const showBubble = bubbleTickVisible && !hasOpenedResume;

  const colorClasses = isOverDark
    ? "border-background bg-background text-foreground shadow-[4px_4px_0px_0px_rgba(255,255,255,0.35)] focus-visible:outline-background"
    : "border-foreground bg-foreground text-background shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus-visible:outline-foreground";

  return (
    <div
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-6 sm:bottom-6 z-40 ${visibilityClass} items-center justify-end`}
    >
      <ComicResumeBubble
        visible={showBubble}
        isOverDark={isOverDark}
        onOpen={handleOpenResume}
      />

      <motion.a
        ref={fabRef}
        href="#resume"
        aria-label="Resume"
        onClick={handleOpenResume}
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : showBubble
              ? { opacity: 1, scale: [1, 0.88, 1.12, 1], rotate: [0, -10, 6, 0], y: 0 }
              : { opacity: 1, scale: 1, rotate: 0, y: 0 }
        }
        whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.15 }
            : showBubble
              ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
              : { type: "spring", stiffness: 420, damping: 24 }
        }
        className={`relative z-10 inline-flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-full border-2 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 ${colorClasses}`}
      >
        <motion.span
          animate={
            !prefersReducedMotion && showBubble
              ? { rotate: [0, -14, 10, -5, 0] }
              : { rotate: 0 }
          }
          transition={{ duration: 0.55, delay: 0.05, ease: "easeOut" }}
          className="inline-flex shrink-0"
        >
          <FileText className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </div>
  );
}

export default ResumeFab;
