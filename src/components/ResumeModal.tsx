import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Check, Copy, Download, ExternalLink, FileText, X } from "lucide-react";
import { logResumeClick } from "@/services/firebase";
import { OPEN_RESUME_EVENT } from "@/components/ResumeFab";
import Loading from "@/components/ui/Loading";
import {
  RESUME_DOWNLOAD_URL,
  RESUME_FILENAME,
  RESUME_PREVIEW_URL,
  RESUME_VIEW_URL,
} from "@/config/resume";

function isResumeHash(): boolean {
  if (typeof window === "undefined") return false;
  return window.location.hash.toLowerCase() === "#resume";
}

function ResumeModal() {
  const [isOpen, setIsOpen] = useState<boolean>(() => isResumeHash());
  const [isFrameLoading, setIsFrameLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Listen for URL hash changes (#resume) and explicit open events
  useEffect(() => {
    const syncFromHash = () => {
      const open = isResumeHash();
      if (open) setIsFrameLoading(true);
      setIsOpen(open);
    };
    const openModal = () => {
      setIsFrameLoading(true);
      setIsOpen(true);
    };

    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener(OPEN_RESUME_EVENT, openModal);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener(OPEN_RESUME_EVENT, openModal);
    };
  }, []);

  // Open/close native <dialog> and track view event when opened
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      void logResumeClick("view");
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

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

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setIsFrameLoading(true);
    if (typeof window !== "undefined" && isResumeHash()) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  const handleCopyLink = async () => {
    try {
      const url = `${window.location.origin}/#resume`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleClose}
      {...({ closedby: "any" } as Record<string, unknown>)}
      className="m-auto w-[min(calc(100%-1.5rem),56rem)] max-h-[90dvh] overflow-y-auto border-4 border-foreground bg-background text-foreground p-0 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
    >
      <div className="flex flex-col">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-foreground bg-white px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 border-2 border-foreground bg-foreground px-2.5 py-0.5 font-tertiary text-[11px] font-bold uppercase tracking-widest text-background shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-1">
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              CV
            </div>
            <h1 id={titleId} className="font-secondary text-2xl sm:text-3xl font-bold uppercase tracking-wide">
              Tom Sabu &mdash; Resume
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="min-h-9 inline-flex items-center gap-1.5 border-2 border-foreground bg-background px-3 py-1 font-tertiary text-xs font-bold uppercase tracking-wider text-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Copy Link
                </>
              )}
            </button>

            <a
              href={RESUME_VIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logResumeClick("view")}
              className="min-h-9 hidden sm:inline-flex items-center gap-1.5 border-2 border-foreground bg-background px-3 py-1 font-tertiary text-xs font-bold uppercase tracking-wider text-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Open Tab
            </a>

            <a
              href={RESUME_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logResumeClick("download")}
              className="min-h-9 inline-flex items-center gap-1.5 border-2 border-foreground bg-foreground px-3 py-1 font-tertiary text-xs font-bold uppercase tracking-wider text-background shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground/85 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Download
            </a>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close resume"
              className="min-h-9 min-w-9 flex items-center justify-center border-2 border-foreground bg-background text-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground hover:text-background transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop Embedded PDF Preview (>= md) */}
        <div className="relative hidden md:block bg-background h-[76vh] min-h-[540px]">
          {isOpen && isFrameLoading && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-background">
              <Loading />
            </div>
          )}
          {isOpen && (
            <iframe
              src={RESUME_PREVIEW_URL}
              title="Tom Sabu Resume PDF"
              allow="autoplay"
              onLoad={() => setIsFrameLoading(false)}
              className={`w-full h-full border-0 bg-neutral-100 transition-opacity duration-200 ${
                isFrameLoading ? "opacity-0" : "opacity-100"
              }`}
            />
          )}
        </div>

        {/* Mobile Friendly Preview Card (< md) */}
        <div className="md:hidden p-5 flex flex-col gap-4 bg-background">
          <div className="border-2 border-foreground bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-2">
            <p className="font-secondary text-xl font-bold uppercase text-foreground break-all">
              {RESUME_FILENAME}
            </p>
            <p className="font-tertiary text-xs text-foreground/80 leading-relaxed">
              View the resume in Google Drive or download a PDF copy directly.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={RESUME_VIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logResumeClick("view")}
              className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-foreground bg-foreground px-4 py-2 font-tertiary text-xs font-bold uppercase tracking-wider text-background shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground/85 transition-colors"
            >
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              View PDF in Google Drive
            </a>

            <a
              href={RESUME_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logResumeClick("download")}
              className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-foreground bg-background px-4 py-2 font-tertiary text-xs font-bold uppercase tracking-wider text-foreground shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground hover:text-background transition-colors"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default ResumeModal;
