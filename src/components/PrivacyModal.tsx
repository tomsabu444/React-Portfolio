import { useEffect, useId, useRef } from "react";
import { ShieldCheck, X } from "lucide-react";
import { useConsent } from "@/context/consent-context";

function PrivacyModal() {
  const {
    isAnalyticsEnabled,
    isPrivacyOpen,
    dismissNotice,
    acceptConsent,
    declineConsent,
    closePrivacyModal,
  } = useConsent();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Open/close native <dialog> in sync with React state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isPrivacyOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isPrivacyOpen && dialog.open) {
      dialog.close();
    }
  }, [isPrivacyOpen]);

  // Light-dismiss fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const statusLabel = isAnalyticsEnabled ? "Enabled" : "Opted Out";

  const handleEnable = () => {
    if (isAnalyticsEnabled) {
      dismissNotice();
    } else {
      acceptConsent();
    }
    closePrivacyModal();
  };

  const handleOptOut = () => {
    declineConsent();
    closePrivacyModal();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={closePrivacyModal}
      {...({ closedby: "any" } as Record<string, unknown>)}
      className="m-auto w-[min(calc(100%-2rem),32rem)] max-h-[85dvh] overflow-y-auto border-2 border-foreground bg-background text-foreground p-0 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
    >
      <div className="flex flex-col gap-4 p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-foreground pb-3">
          <div className="flex flex-col gap-1.5">
            <div className="inline-flex w-fit items-center gap-1.5 border-2 border-foreground bg-foreground px-2.5 py-0.5 font-tertiary text-[11px] font-bold uppercase tracking-widest text-background shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-1">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              PRIVACY &amp; COOKIES
            </div>
            <h1 id={titleId} className="font-secondary text-2xl sm:text-3xl tracking-wide uppercase">
              Privacy Policy
            </h1>
          </div>

          <button
            type="button"
            onClick={closePrivacyModal}
            aria-label="Close privacy policy"
            className="min-h-9 min-w-9 flex items-center justify-center border-2 border-foreground bg-background text-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground hover:text-background transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Current Preference Status */}
        <div className="flex items-center justify-between gap-2 border-2 border-foreground bg-white px-3 py-2 font-tertiary text-xs">
          <span className="font-bold uppercase tracking-wider text-foreground/80">
            Analytics Status
          </span>
          <span className="border border-foreground bg-background px-2 py-0.5 font-bold uppercase tracking-wider">
            {statusLabel}
          </span>
        </div>

        {/* Policy Details */}
        <div className="flex flex-col gap-3 font-tertiary text-xs sm:text-sm leading-relaxed text-foreground/90">
          <section className="flex flex-col gap-1">
            <h2 className="font-bold uppercase tracking-wider text-foreground">
              1. What is collected
            </h2>
            <p>
              This portfolio uses Google Analytics (setting first-party{" "}
              <code className="font-mono text-xs">_ga</code> cookies) by default to measure
              anonymous usage such as section views, project demo clicks, resume views, and social
              link clicks.
            </p>
          </section>

          <section className="flex flex-col gap-1">
            <h2 className="font-bold uppercase tracking-wider text-foreground">
              2. What is never collected
            </h2>
            <p>
              No advertising or remarketing cookies are used, and no personal data is sold or shared
              with third-party advertisers. Your analytics preference is stored locally in your
              browser&apos;s <code className="font-mono text-xs">localStorage</code>.
            </p>
          </section>

          <section className="flex flex-col gap-1">
            <h2 className="font-bold uppercase tracking-wider text-foreground">
              3. Your choices &amp; opt-out
            </h2>
            <p>
              You can opt out of analytics at any time below. Opting out stops further collection
              and removes existing <code className="font-mono text-xs">_ga</code> cookies. You can
              re-enable analytics whenever you like, or reach out with privacy questions at{" "}
              <a
                href="mailto:contact@tomsabu.com"
                className="font-bold underline decoration-2 underline-offset-2 hover:text-foreground/70"
              >
                contact@tomsabu.com
              </a>
              .
            </p>
          </section>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t-2 border-foreground pt-4">
          <button
            type="button"
            onClick={handleOptOut}
            className={`min-h-10 px-4 py-1.5 border-2 border-foreground font-tertiary text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${
              !isAnalyticsEnabled
                ? "bg-foreground/15 text-foreground"
                : "bg-background text-foreground hover:bg-foreground/10"
            }`}
          >
            Opt Out
          </button>
          <button
            type="button"
            onClick={handleEnable}
            className="min-h-10 px-4 py-1.5 border-2 border-foreground bg-foreground font-tertiary text-xs font-bold uppercase tracking-wider text-background shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground/85 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Enable Analytics
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default PrivacyModal;
