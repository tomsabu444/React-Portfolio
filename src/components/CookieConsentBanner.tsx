import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Cookie } from "lucide-react";
import { useConsent } from "@/context/consent-context";

const AUTO_DISMISS_MS = 5000;

function CookieConsentBanner() {
  const { isNoticeVisible, isPrivacyOpen, dismissNotice, openPrivacyModal } = useConsent();
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isTimerPaused = isHovered || isFocused || isPrivacyOpen;

  useEffect(() => {
    if (!isNoticeVisible || isTimerPaused) return;

    const timerId = window.setTimeout(dismissNotice, AUTO_DISMISS_MS);
    return () => window.clearTimeout(timerId);
  }, [isNoticeVisible, isTimerPaused, dismissNotice]);

  return (
    <AnimatePresence>
      {isNoticeVisible && (
        <motion.aside
          aria-label="Cookie notice"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsFocused(false);
            }
          }}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-sm z-40 border-2 border-foreground bg-background text-foreground p-4 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex flex-col gap-3">
            <div className="inline-flex w-fit items-center gap-1.5 border-2 border-foreground bg-foreground px-2.5 py-0.5 font-tertiary text-[11px] font-bold uppercase tracking-widest text-background shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-1">
              <Cookie className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              COOKIE NOTICE
            </div>

            <p className="font-tertiary text-xs sm:text-sm leading-relaxed text-foreground/90">
              This site uses Google Analytics cookies to understand visits and project clicks.{" "}
              <button
                type="button"
                onClick={openPrivacyModal}
                className="inline font-bold underline decoration-2 underline-offset-2 hover:text-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground cursor-pointer"
              >
                Privacy &amp; Opt-Out
              </button>
            </p>

            <div className="flex items-center justify-end pt-1">
              <button
                type="button"
                onClick={dismissNotice}
                className="min-h-10 px-4 py-1.5 border-2 border-foreground bg-foreground font-tertiary text-xs font-bold uppercase tracking-wider text-background shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground/85 active:translate-x-[1px] active:translate-y-[1px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                Got it
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export default CookieConsentBanner;
