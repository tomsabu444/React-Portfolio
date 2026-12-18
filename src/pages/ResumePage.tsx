import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Check, Copy, Download, ExternalLink, FileText, AlertCircle } from "lucide-react";
import DotField from "@/components/ui/DotField/DotField";
import Footer from "@/components/Footer";
import { navigateTo } from "@/lib/navigation";
import { logResumeClick } from "@/services/firebase";

const RESUME_API_URL = (import.meta.env.VITE_RESUME_PDF_URL as string | undefined)?.trim() || "/api/resume";

function buildDownloadUrl(baseUrl: string): string {
  const separator = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${separator}download=1`;
}

function ResumePage() {
  const [copied, setCopied] = useState(false);
  const [availability, setAvailability] = useState<"checking" | "available" | "unavailable">("checking");

  const downloadUrl = buildDownloadUrl(RESUME_API_URL);
  const shareUrl =
    typeof window !== "undefined" ? `${window.location.origin}/resume` : "https://tomsabu.com/resume";

  // Set SPA document title and noindex robots meta while on /resume
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Resume | Tom Sabu";

    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const hadRobotsMeta = Boolean(robotsMeta);
    const previousRobotsContent = robotsMeta?.getAttribute("content") ?? "";

    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute("content", "noindex, nofollow");

    void logResumeClick("view");

    return () => {
      document.title = previousTitle;
      if (robotsMeta) {
        if (hadRobotsMeta) {
          robotsMeta.setAttribute("content", previousRobotsContent);
        } else {
          robotsMeta.remove();
        }
      }
    };
  }, []);

  // Probe the PDF endpoint cleanly so we can show a helpful fallback if not yet uploaded or in local dev
  useEffect(() => {
    const controller = new AbortController();

    async function checkPdf() {
      try {
        const res = await fetch(RESUME_API_URL, {
          method: "HEAD",
          signal: controller.signal,
        });
        const contentType = res.headers.get("content-type") ?? "";
        if (res.ok && contentType.toLowerCase().includes("application/pdf")) {
          setAvailability("available");
        } else {
          setAvailability("unavailable");
        }
      } catch {
        if (!controller.signal.aborted) {
          setAvailability("unavailable");
        }
      }
    }

    void checkPdf();
    return () => controller.abort();
  }, []);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <div className="pointer-events-none fixed inset-0 z-0 bg-background" aria-hidden="true">
        <DotField
          dotRadius={1}
          dotSpacing={15}
          cursorRadius={0}
          cursorForce={0}
          bulgeOnly={false}
          bulgeStrength={67}
          glowRadius={0}
          sparkle={false}
          waveAmplitude={0.7}
          gradientFrom="#303030"
          gradientTo="#303030"
          glowColor="#ffffff"
          interactive={false}
        />
      </div>

      {/* Top Sticky Action Header */}
      <header className="sticky top-0 z-40 px-3 sm:px-6 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="mx-auto max-w-6xl border-2 border-foreground bg-background px-4 py-2.5 sm:px-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] rounded-2xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigateTo("/")}
              className="min-h-10 inline-flex items-center gap-1.5 border-2 border-foreground bg-background px-3 py-1.5 font-tertiary text-xs font-bold uppercase tracking-wider text-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground hover:text-background transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              Portfolio
            </button>

            <div className="hidden sm:flex items-center gap-2">
              <span className="border-2 border-foreground bg-foreground px-2.5 py-0.5 font-heading text-lg text-background shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-1">
                TOM SABU.
              </span>
              <span className="font-tertiary text-[11px] font-bold uppercase tracking-widest text-foreground/80 border border-foreground px-2 py-0.5 bg-white">
                RESUME
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="min-h-10 inline-flex items-center gap-1.5 border-2 border-foreground bg-background px-3 py-1.5 font-tertiary text-xs font-bold uppercase tracking-wider text-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Link Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Copy Link
                </>
              )}
            </button>

            <a
              href={RESUME_API_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logResumeClick("view")}
              className="min-h-10 hidden sm:inline-flex items-center gap-1.5 border-2 border-foreground bg-background px-3 py-1.5 font-tertiary text-xs font-bold uppercase tracking-wider text-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              Open Tab
            </a>

            <a
              href={downloadUrl}
              download="Tom_Sabu_Resume_2026-Fullstack.pdf"
              onClick={() => logResumeClick("download")}
              className="min-h-10 inline-flex items-center gap-1.5 border-2 border-foreground bg-foreground px-3.5 py-1.5 font-tertiary text-xs font-bold uppercase tracking-wider text-background shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground/85 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col gap-6"
        >
          {/* Compact Page Title */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 border-2 border-foreground bg-foreground px-2.5 py-0.5 font-tertiary text-[11px] font-bold uppercase tracking-widest text-background shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-1 mb-2">
                <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                CURRICULUM VITAE
              </div>
              <h1 className="font-secondary text-4xl sm:text-5xl font-bold uppercase tracking-tight text-foreground">
                TOM SABU &mdash; RESUME
              </h1>
            </div>
            <p className="font-tertiary text-xs font-bold uppercase tracking-wider text-foreground/75">
              Full Stack Software Engineer &bull; Dubai, UAE
            </p>
          </div>

          {/* Mobile Friendly Resume Card (< md) */}
          <div className="md:hidden border-4 border-foreground bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <div className="border-2 border-foreground bg-foreground p-2.5 text-background shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shrink-0">
                <FileText className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-secondary text-2xl font-bold uppercase text-foreground">
                  Tom_Sabu_Resume_2026-Fullstack.pdf
                </h2>
                <p className="font-tertiary text-xs text-foreground/80 leading-relaxed mt-1">
                  Open the PDF in your mobile viewer or download a copy directly for offline viewing.
                </p>
              </div>
            </div>

            {availability === "unavailable" && (
              <div className="flex items-start gap-2 border-2 border-foreground bg-background p-3 font-tertiary text-xs text-foreground/85">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Resume PDF is currently being updated. Please check back shortly or email{" "}
                  <a
                    href="mailto:contact@tomsabu.com"
                    className="font-bold underline decoration-2 underline-offset-2"
                  >
                    contact@tomsabu.com
                  </a>
                  .
                </span>
              </div>
            )}

            <div className="flex flex-col gap-3">
              <a
                href={RESUME_API_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => logResumeClick("view")}
                className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-foreground bg-foreground px-4 py-2.5 font-tertiary text-xs font-bold uppercase tracking-wider text-background shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground/85 transition-colors"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                Open Resume PDF
              </a>

              <a
                href={downloadUrl}
                download="Tom_Sabu_Resume_2026-Fullstack.pdf"
                onClick={() => logResumeClick("download")}
                className="min-h-11 inline-flex items-center justify-center gap-2 border-2 border-foreground bg-background px-4 py-2.5 font-tertiary text-xs font-bold uppercase tracking-wider text-foreground shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground hover:text-background transition-colors"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </div>

          {/* Desktop Embedded PDF Viewer (>= md) */}
          <div className="hidden md:block border-4 border-foreground bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            {availability === "checking" && (
              <div className="flex min-h-[75vh] items-center justify-center p-8 font-tertiary text-sm font-bold uppercase tracking-widest text-foreground/70">
                Loading Resume PDF...
              </div>
            )}

            {availability === "available" && (
              <iframe
                src={`${RESUME_API_URL}#toolbar=1&navpanes=0`}
                title="Tom Sabu Resume PDF"
                className="w-full h-[80vh] min-h-[680px] border-0 bg-neutral-100"
              />
            )}

            {availability === "unavailable" && (
              <div className="flex min-h-[55vh] flex-col items-center justify-center gap-4 p-10 text-center">
                <div className="border-2 border-foreground bg-foreground p-3 text-background shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <AlertCircle className="w-8 h-8" aria-hidden="true" />
                </div>
                <h2 className="font-secondary text-3xl font-bold uppercase text-foreground">
                  Resume Preview Unavailable
                </h2>
                <p className="max-w-md font-tertiary text-sm text-foreground/80 leading-relaxed">
                  The resume PDF could not be loaded right now. Try opening it directly or reach out
                  at{" "}
                  <a
                    href="mailto:contact@tomsabu.com"
                    className="font-bold underline decoration-2 underline-offset-2"
                  >
                    contact@tomsabu.com
                  </a>
                  .
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={RESUME_API_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => logResumeClick("view")}
                    className="min-h-10 inline-flex items-center gap-2 border-2 border-foreground bg-background px-4 py-2 font-tertiary text-xs font-bold uppercase tracking-wider text-foreground shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground hover:text-background transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    Try Direct Link
                  </a>
                  <button
                    type="button"
                    onClick={() => navigateTo("/")}
                    className="min-h-10 inline-flex items-center gap-2 border-2 border-foreground bg-foreground px-4 py-2 font-tertiary text-xs font-bold uppercase tracking-wider text-background shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-foreground/85 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Back to Portfolio
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}

export default ResumePage;
