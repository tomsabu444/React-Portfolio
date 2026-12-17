import type { ComponentType } from "react";
import { motion } from "motion/react";
import JsIcon from "@iconify-react/mdi/language-javascript";
import TsIcon from "@iconify-react/mdi/language-typescript";
import ReactIcon from "@iconify-react/mdi/react";
import TailwindIcon from "@iconify-react/mdi/tailwind";
import PaletteIcon from "@iconify-react/mdi/palette";
import NodeIcon from "@iconify-react/mdi/nodejs";
import ServerNetworkIcon from "@iconify-react/mdi/server-network";
import PythonIcon from "@iconify-react/mdi/language-python";
import DatabaseIcon from "@iconify-react/mdi/database";
import DatabaseOutlineIcon from "@iconify-react/mdi/database-outline";
import ApiIcon from "@iconify-react/mdi/api";
import LayersIcon from "@iconify-react/mdi/layers-outline";
import GitIcon from "@iconify-react/mdi/git";
import AwsIcon from "@iconify-react/mdi/aws";
import DockerIcon from "@iconify-react/mdi/docker";
import SourceBranchIcon from "@iconify-react/mdi/source-branch";
import BitbucketIcon from "@iconify-react/mdi/bitbucket";
import LinuxIcon from "@iconify-react/mdi/linux";
import FirebaseIcon from "@iconify-react/mdi/firebase";
import SwapHorizontalIcon from "@iconify-react/mdi/swap-horizontal";
import VpnIcon from "@iconify-react/mdi/vpn";
import ShieldLockIcon from "@iconify-react/mdi/shield-lock-outline";
import IpNetworkIcon from "@iconify-react/mdi/ip-network-outline";
import BroadcastIcon from "@iconify-react/mdi/broadcast";
import ShieldIcon from "@iconify-react/mdi/shield-check-outline";
import ShieldBugIcon from "@iconify-react/mdi/shield-bug-outline";
import ShieldSearchIcon from "@iconify-react/mdi/shield-search";
import ShieldKeyIcon from "@iconify-react/mdi/shield-key-outline";
import BugIcon from "@iconify-react/mdi/bug-outline";
import RadarIcon from "@iconify-react/mdi/radar";
import LockCheckIcon from "@iconify-react/mdi/lock-check-outline";
import WebhookIcon from "@iconify-react/mdi/webhook";
import RobotIcon from "@iconify-react/mdi/robot-outline";
import InfinityIcon from "@iconify-react/mdi/infinity";
import PromptIcon from "@iconify-react/mdi/auto-fix";
import AutomationIcon from "@iconify-react/mdi/cog-sync";
import SyncCircleIcon from "@iconify-react/mdi/sync-circle";
import JiraIcon from "@iconify-react/mdi/jira";
import SlackIcon from "@iconify-react/mdi/slack";
import ExcelIcon from "@iconify-react/mdi/microsoft-excel";
import ProblemSolvingIcon from "@iconify-react/mdi/head-cog-outline";
import WebIcon from "@iconify-react/mdi/web";
import MonitorIcon from "@iconify-react/mdi/monitor";
import {
  ClaudeIcon,
  CloudflareIcon,
  CodexIcon,
  N8nIcon,
  NextJsIcon,
  NotionIcon,
  SupabaseIcon,
} from "@/components/icons/TechIcons";

interface SkillItem {
  name: string;
  icon: ComponentType<{ className?: string }>;
  bg: string;
  rotate: string;
}

interface SkillGroup {
  title: string;
  icon: ComponentType<{ className?: string }>;
  badgeClass: string;
  clipPath: string;
  delay: number;
  items: SkillItem[];
}

function SkillsPage() {
  const skillGroups: SkillGroup[] = [
    {
      title: "FULL-STACK ENGINEERING",
      icon: WebIcon,
      badgeClass: "left-4 -rotate-1 bg-foreground text-background",
      clipPath: "polygon(0% 0%, 100% 2%, 98% 98%, 2% 100%)",
      delay: 0,
      items: [
        { name: "TypeScript", icon: TsIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "JavaScript", icon: JsIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "React", icon: ReactIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "Next.js", icon: NextJsIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "Node.js", icon: NodeIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "Express.js", icon: ServerNetworkIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "REST APIs", icon: ApiIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "Microservices", icon: LayersIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "PostgreSQL", icon: DatabaseIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "Prisma", icon: DatabaseOutlineIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "MongoDB", icon: DatabaseIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "Supabase", icon: SupabaseIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "Tailwind CSS", icon: TailwindIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "shadcn/ui", icon: PaletteIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
      ],
    },
    {
      title: "CLOUD, INFRA & DEVOPS",
      icon: MonitorIcon,
      badgeClass: "right-4 rotate-2 bg-background text-foreground",
      clipPath: "polygon(2% 0%, 100% 1%, 98% 100%, 0% 99%)",
      delay: 0.08,
      items: [
        { name: "AWS", icon: AwsIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "Docker", icon: DockerIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "GitHub Actions", icon: SourceBranchIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "Nginx", icon: ServerNetworkIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "Cloudflare", icon: CloudflareIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "Reverse Proxy", icon: SwapHorizontalIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "VPN", icon: VpnIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "Zero Trust", icon: ShieldLockIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "Subnetting", icon: IpNetworkIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "MediaMTX", icon: BroadcastIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "Linux", icon: LinuxIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "Git", icon: GitIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "Bitbucket", icon: BitbucketIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "Firebase", icon: FirebaseIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
      ],
    },
    {
      title: "APP & API SECURITY",
      icon: ShieldIcon,
      badgeClass: "left-4 -rotate-1 bg-foreground text-background",
      clipPath: "polygon(1% 0%, 100% 1%, 99% 99%, 0% 100%)",
      delay: 0.12,
      items: [
        { name: "Web/API VAPT", icon: ShieldBugIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "OWASP Top 10", icon: ShieldSearchIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "API Security", icon: ShieldIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "Keycloak IAM", icon: ShieldKeyIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "RBAC", icon: LockCheckIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "Burp Suite", icon: BugIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "OWASP ZAP", icon: ShieldSearchIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "Nessus", icon: RadarIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "Semgrep", icon: LockCheckIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "Snyk", icon: ShieldIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "Dependency-Track", icon: LayersIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "SonarQube", icon: RadarIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "Kali Linux", icon: ShieldLockIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
      ],
    },
    {
      title: "AI, AUTOMATION & WORKFLOW",
      icon: RobotIcon,
      badgeClass: "right-4 rotate-2 bg-background text-foreground",
      clipPath: "polygon(0% 1%, 99% 0%, 100% 99%, 1% 100%)",
      delay: 0.16,
      items: [
        { name: "Claude Code", icon: ClaudeIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "Codex", icon: CodexIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "MCP", icon: WebhookIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "Agentic Pipelines", icon: RobotIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "Loop Engineering", icon: InfinityIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "Prompt Engineering", icon: PromptIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "n8n", icon: N8nIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "Python Scripting", icon: PythonIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "Workflow Automation", icon: AutomationIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "Agile / Scrum", icon: SyncCircleIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "Jira", icon: JiraIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
        { name: "Notion", icon: NotionIcon, bg: "bg-foreground text-background", rotate: "rotate-2" },
        { name: "Slack", icon: SlackIcon, bg: "bg-background text-foreground", rotate: "-rotate-2" },
        { name: "Microsoft Excel", icon: ExcelIcon, bg: "bg-foreground text-background", rotate: "rotate-1" },
        { name: "Problem Solving", icon: ProblemSolvingIcon, bg: "bg-background text-foreground", rotate: "-rotate-1" },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="relative flex min-h-[60vh] w-full flex-col items-center justify-start py-6 text-foreground"
    >
      <div className="relative flex w-full max-w-7xl flex-col items-center px-4 md:px-8">
        {/* Main Section Header Banner */}
        <div className="relative mb-12 flex flex-col items-center text-center">
          <motion.div
            className="border-4 border-foreground bg-foreground px-8 py-4 text-background shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-1"
            style={{ clipPath: "polygon(2% 0%, 100% 1%, 98% 100%, 0% 99%)" }}
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="font-secondary text-5xl font-bold uppercase tracking-tight md:text-7xl">
              SKILLS &amp; TOOLS
            </h2>
          </motion.div>

          <div className="mt-3 inline-block rotate-1 border-2 border-foreground bg-background px-4 py-1 font-tertiary text-xs font-bold tracking-widest text-foreground shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] uppercase">
            TECHNICAL LOADOUT // STACK
          </div>
        </div>

        {/* Equal-Height 2x2 Skills Grid */}
        <div className="w-full">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 items-stretch">
            {skillGroups.map((group) => {
              const GroupIcon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  className="relative pt-3 flex flex-col h-full"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: group.delay }}
                >
                  <div
                    className={`absolute -top-3 z-10 border-2 border-foreground px-4 py-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${group.badgeClass}`}
                  >
                    <h3 className="font-secondary text-xl font-bold uppercase tracking-wider flex items-center gap-2">
                      <GroupIcon className="w-5 h-5 shrink-0" />
                      {group.title}
                    </h3>
                  </div>

                  <div
                    className="flex-1 border-4 border-foreground bg-white p-6 pt-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                    style={{ clipPath: group.clipPath }}
                  >
                    <div className="mt-4 flex flex-wrap gap-3">
                      {group.items.map((skill) => {
                        const Icon = skill.icon;
                        return (
                          <motion.div
                            key={skill.name}
                            className={`flex items-center gap-2 border-2 border-foreground p-2.5 ${skill.bg} ${skill.rotate} shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer`}
                            whileHover={{ scale: 1.08, rotate: 0 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Icon className="w-6 h-6 shrink-0" />
                            <span className="font-tertiary text-xs font-bold uppercase tracking-wider">
                              {skill.name}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsPage;
