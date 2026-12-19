import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, FileText } from "lucide-react";
import { OPEN_RESUME_EVENT } from "@/components/ResumeFab";

type OpportunityItem = {
  kind: "opportunity";
  id: string;
  stamp: string;
  missionLabel: string;
  title: string;
  rotation: number;
  shadowDirection: "left" | "right";
};

type JobItem = {
  kind: "job";
  id: string;
  stamp: string;
  missionLabel: string;
  title: string;
  company: string;
  period: string;
  type: string;
  rotation: number;
  shadowDirection: "left" | "right";
};

type TimelineItem = OpportunityItem | JobItem;

const TIMELINE_ITEMS: TimelineItem[] = [
  {
    kind: "opportunity",
    id: "open-to-opportunities",
    stamp: "AVAILABLE_NOW",
    missionLabel: "NEXT_MISSION",
    title: "OPEN TO OPPORTUNITIES",
    rotation: -2,
    shadowDirection: "right",
  },
  {
    kind: "job",
    id: "thopps-technologies",
    stamp: "MISSION_COMPLETE",
    missionLabel: "MISSION_02",
    title: "FULL STACK SOFTWARE ENGINEER",
    company: "THOPPS TECHNOLOGIES",
    period: "MAY 2025 – DEC 2026",
    type: "FULL-TIME",
    rotation: 2,
    shadowDirection: "left",
  },
  {
    kind: "job",
    id: "hult-infotech",
    stamp: "MISSION_COMPLETE",
    missionLabel: "MISSION_01",
    title: "FREELANCE DEVELOPER",
    company: "HULT INFOTECH",
    period: "OCT 2024 – AUG 2025",
    type: "PART-TIME",
    rotation: -2,
    shadowDirection: "right",
  },
];

function ExperiencePage() {
  const prefersReducedMotion = useReducedMotion();

  const handleOpenResume = () => {
    window.dispatchEvent(new CustomEvent(OPEN_RESUME_EVENT));
  };

  return (
    <section
      id="experience"
      className="relative flex min-h-[60vh] w-full flex-col items-center justify-start py-6 text-foreground"
    >
      <div className="relative flex w-full max-w-7xl flex-col items-center px-4 md:px-8">
        {/* Main Section Header Banner */}
        <div className="relative mb-12 flex flex-col items-center text-center">
          <motion.div
            className="border-4 border-foreground bg-foreground px-8 py-4 text-background shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -rotate-2"
            style={{ clipPath: "polygon(2% 0%, 100% 1%, 98% 100%, 0% 99%)" }}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.4 }}
          >
            <h2 className="font-secondary text-5xl font-bold uppercase tracking-tight md:text-7xl">
              EXPERIENCE
            </h2>
          </motion.div>

          <div className="mt-3 inline-block -rotate-1 border-2 border-foreground bg-background px-4 py-1 font-tertiary text-xs font-bold tracking-widest text-foreground shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] uppercase">
            CAREER JOURNEY // CHRONOLOGY
          </div>
        </div>

        {/* Career Journey Timeline */}
        <div className="w-full">
          <div className="relative flex w-full flex-col items-center justify-center py-6">
            {/* Vertical Axis Line (Mobile & Tablet) */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-y-0 left-1/2 block w-1 -translate-x-1/2 rounded-full bg-foreground lg:hidden"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%, 50% 100%)",
                transformOrigin: "top",
              }}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scaleY: 0 }}
              whileInView={{ opacity: 1, scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.4 }}
            />

            {/* Triangle Indicator at Left End (Desktop) */}
            <motion.div
              aria-hidden="true"
              className="absolute left-0 top-1/2 hidden -translate-y-1/2 -translate-x-3 lg:flex items-center justify-center border-2 border-foreground bg-background p-1.5 shadow-[-3px_0px_0px_0px_rgba(0,0,0,1)] rounded-full z-10"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.3,
                delay: prefersReducedMotion ? 0 : 0.2,
              }}
            >
              <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-b-[9px] border-l-transparent border-r-transparent border-b-foreground -rotate-90" />
            </motion.div>

            {/* Triangle Indicator at Top End (Mobile & Tablet) */}
            <motion.div
              aria-hidden="true"
              className="absolute top-0 left-1/2 flex lg:hidden -translate-x-1/2 -translate-y-3 items-center justify-center border-2 border-foreground bg-background p-1.5 shadow-[0px_-3px_0px_0px_rgba(0,0,0,1)] rounded-full z-10"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.3,
                delay: prefersReducedMotion ? 0 : 0.2,
              }}
            >
              <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-b-[9px] border-l-transparent border-r-transparent border-b-foreground" />
            </motion.div>

            {/* Horizontal Axis Line (Desktop) */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 hidden h-1 -translate-y-1/2 rounded-full bg-foreground lg:block"
              style={{
                clipPath: "polygon(0 100%, 0 0, 100% 50%, 100% 50%)",
                transformOrigin: "right",
              }}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.4 }}
            />

            <div className="relative flex w-full max-w-6xl flex-col items-center justify-around gap-10 px-2 lg:flex-row lg:gap-8 xl:gap-10">
              {TIMELINE_ITEMS.map((item, index) => {
                const isOpportunity = item.kind === "opportunity";

                return (
                  <motion.div
                    key={item.id}
                    className={`group relative flex w-full max-w-sm flex-col items-center lg:flex-1 ${
                      index % 2 === 0 ? "lg:mb-16" : "lg:mt-16"
                    }`}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -6 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.15 }
                        : {
                            duration: 0.3,
                            type: "spring",
                            stiffness: 280,
                            damping: 20,
                          }
                    }
                  >
                    <motion.div
                      className={`w-full border-4 ${
                        isOpportunity
                          ? "rounded-[50%] border-dashed border-foreground bg-white/95 px-10 py-8 text-center sm:px-12 sm:py-9"
                          : "border-foreground bg-white p-6"
                      } ${
                        item.shadowDirection === "right"
                          ? "shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                          : "shadow-[-8px_8px_0px_0px_rgba(0,0,0,1)]"
                      }`}
                      animate={{ rotate: item.rotation }}
                      whileHover={prefersReducedMotion ? undefined : { rotate: 0, scale: 1.02 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                    >
                      {isOpportunity ? (
                        <div className="flex flex-col items-center justify-center gap-3">
                          <div className="flex flex-col items-center gap-1">
                            <span className="font-tertiary text-[10px] font-bold tracking-widest text-foreground/60 uppercase">
                              {item.missionLabel}
                            </span>
                            <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground bg-foreground px-3 py-0.5 font-tertiary text-[11px] font-bold uppercase text-background">
                              <span
                                aria-hidden="true"
                                className="relative flex h-2 w-2 shrink-0"
                              >
                                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-background opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-background" />
                              </span>
                              <span>{item.stamp}</span>
                            </div>
                          </div>

                          <h3 className="font-secondary text-2xl font-bold leading-tight text-foreground md:text-3xl">
                            {item.title}
                          </h3>

                          <button
                            type="button"
                            onClick={handleOpenResume}
                            className="group/cta inline-flex min-h-10 items-center justify-center gap-2 rounded-full border-2 border-foreground bg-foreground px-5 py-2 font-tertiary text-xs font-bold uppercase tracking-wider text-background shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-colors hover:bg-background hover:text-foreground cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                          >
                            <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>VIEW RESUME</span>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover/cta:translate-x-1"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-1.5 border-2 border-foreground bg-foreground px-2 py-0.5 font-tertiary text-[11px] font-bold uppercase text-background">
                              <span>{item.stamp}</span>
                            </div>
                            <span className="font-tertiary text-[10px] font-bold tracking-widest text-foreground/60 uppercase">
                              {item.missionLabel}
                            </span>
                          </div>

                          <h3 className="font-secondary text-2xl font-bold text-foreground md:text-3xl">
                            {item.title}
                          </h3>

                          <p className="mt-1 font-tertiary text-sm font-semibold uppercase text-foreground/80">
                            @{item.company}
                          </p>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-foreground/20 pt-3">
                            <p className="font-tertiary text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/60">
                              {item.period}
                            </p>
                            {item.type && (
                              <span className="border-2 border-foreground bg-background px-2 py-0.5 font-tertiary text-[10px] font-bold uppercase tracking-wider text-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                {item.type}
                              </span>
                            )}
                          </div>
                        </>
                      )}
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperiencePage;
