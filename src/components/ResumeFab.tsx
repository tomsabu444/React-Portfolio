import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FileText } from "lucide-react";
import { useConsent } from "@/context/consent-context";

export const OPEN_RESUME_EVENT = "portfolio:open-resume";

function ResumeFab() {
  const { consent } = useConsent();
  const prefersReducedMotion = useReducedMotion();
  const fabRef = useRef<HTMLAnchorElement>(null);
  const [isOverDark, setIsOverDark] = useState(false);

  // Avoid overlapping the full-width cookie consent banner on small screens while undecided
  const visibilityClass = consent === null ? "hidden sm:inline-flex" : "inline-flex";

  // Invert FAB colors when overlapping the dark About section polygon on the right edge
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

  const handleClick = () => {
    if (typeof window !== "undefined" && window.location.hash.toLowerCase() === "#resume") {
      window.dispatchEvent(new CustomEvent(OPEN_RESUME_EVENT));
    }
  };

  const colorClasses = isOverDark
    ? "border-background bg-background text-foreground shadow-[4px_4px_0px_0px_rgba(255,255,255,0.35)] hover:bg-foreground hover:text-background focus-visible:outline-background"
    : "border-foreground bg-foreground text-background shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-background hover:text-foreground focus-visible:outline-foreground";

  return (
    <motion.a
      ref={fabRef}
      href="#resume"
      aria-label="Resume"
      onClick={handleClick}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-6 sm:bottom-6 z-40 ${visibilityClass} items-center justify-center h-12 min-w-12 px-[12px] sm:h-14 sm:min-w-14 sm:px-[14px] rounded-full border-2 active:translate-x-[1px] active:translate-y-[1px] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 ${colorClasses}`}
    >
      <span className="hidden sm:inline-block overflow-hidden whitespace-nowrap max-w-0 opacity-0 mr-0 transition-all duration-300 ease-out motion-reduce:transition-none group-hover:max-w-24 group-hover:opacity-100 group-hover:mr-2 group-focus-visible:max-w-24 group-focus-visible:opacity-100 group-focus-visible:mr-2 font-tertiary text-xs font-bold uppercase tracking-widest">
        Resume
      </span>
      <FileText className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true" />
    </motion.a>
  );
}

export default ResumeFab;
