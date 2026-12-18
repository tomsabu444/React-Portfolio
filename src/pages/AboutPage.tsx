import { motion } from "motion/react";
import FlagVariantIcon from "@iconify-react/mdi/flag-variant";
import GoogleGamepadIcon from "@iconify-react/mdi/google-gamepad";
import IdeaIcon from "@iconify-react/mdi/idea";

function AboutPage() {
  const hobbies = [
    {
      title: "Esports",
      icon: GoogleGamepadIcon,
      description:
        "I’m truly passionate about esports and the energy of competitive gaming. The thrill of competition and the community around it always keep me excited and inspired.",
    },
    {
      title: "CTF Player",
      icon: FlagVariantIcon,
      description:
        "I enjoy playing Capture The Flag challenges on platforms like TryHackMe to sharpen my offensive security, web exploitation, and problem-solving skills.",
    },
    {
      title: "New Innovations",
      icon: IdeaIcon,
      description:
        "I enjoy exploring emerging technologies and creative ideas. From gadgets to futuristic tools, I’m always curious about what’s next.",
    },
  ];

  return (
    <section
      id="about"
      className="relative z-10 w-full bg-foreground text-background -mt-24 pt-36 pb-28 md:-mt-32 md:pt-44 md:pb-36"
      style={{
        clipPath:
          "polygon(0 12%, 35% 6%, 70% 10%, 100% 0%, 100% 88%, 65% 94%, 30% 90%, 0 100%)",
      }}
    >
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-12 px-6 md:px-12 lg:flex-row lg:items-start">
        {/* Left Column: About Me */}
        <motion.div
          className="flex w-full flex-col items-center text-center lg:w-1/2 lg:items-start lg:text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-4 inline-block -rotate-2 border-2 border-background bg-background px-3 py-1 font-tertiary text-xs font-bold uppercase tracking-widest text-foreground shadow-[3px_3px_0px_0px_rgba(255,255,255,0.3)]">
            OPERATIVE PROFILE
          </div>

          <h2 className="font-secondary text-5xl font-bold uppercase text-background md:text-7xl">
            About Me
          </h2>

          {/* <div className="mt-4 inline-flex items-center gap-2 border-2 border-background/80 bg-background/10 px-3 py-1 font-tertiary text-[11px] font-bold uppercase tracking-widest text-background shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)]">
            <span className="h-2 w-2 rounded-full bg-background" aria-hidden="true" />
            DUBAI, UAE &bull; OPEN TO OPPORTUNITIES
          </div> */}

          <div className="mt-6 flex flex-col gap-4 font-tertiary text-base font-medium leading-relaxed text-background/90 md:text-lg">
            <p>
              B.Tech Computer Science and Engineering graduate based in Dubai,
              UAE, specializing in full-stack development, cloud infrastructure,
              and cybersecurity. I build scalable, high-performance web
              applications with React, Next.js, Node.js, PostgreSQL, and
              AWS&mdash;backed by hands-on experience in CI/CD pipelines, DevOps,
              and SecOps workflows.
            </p>
            <p>
              Beyond web applications, I focus on practical problem solving and
              workflow automation&mdash;connecting tools and eliminating manual
              bottlenecks with n8n, Python scripting, Cloudflare, and Excel. In
              the AI-assisted engineering era, I combine solid software
              fundamentals with modern AI workflows to architect, debug, and
              ship reliable production solutions faster.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Hobbies & Passion */}
        <motion.div
          className="flex w-full flex-col items-center text-center lg:w-1/2 lg:items-start lg:text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="mb-4 inline-block rotate-1 border-2 border-background bg-background px-3 py-1 font-tertiary text-xs font-bold uppercase tracking-widest text-foreground shadow-[3px_3px_0px_0px_rgba(255,255,255,0.3)]">
            PERSONAL LOG
          </div>

          <h2 className="font-secondary text-5xl font-bold uppercase text-background md:text-7xl">
            Hobbies
          </h2>

          <div className="mt-6 flex w-full flex-col divide-y divide-background/20">
            {hobbies.map((hobby) => {
              const Icon = hobby.icon;

              return (
                <div
                  key={hobby.title}
                  className="flex items-start gap-4 py-5 text-left"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-background bg-background/10 p-2 text-background shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)]">
                    <Icon className="h-7 w-7 text-background" />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-secondary text-2xl font-bold uppercase text-background">
                      {hobby.title}
                    </h3>

                    <p className="mt-1 font-tertiary text-xs sm:text-sm md:text-base leading-relaxed text-background/80">
                      {hobby.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutPage;
