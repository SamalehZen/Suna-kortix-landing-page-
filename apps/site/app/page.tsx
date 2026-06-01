"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useCallback, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock3,
  Copy,
  GitBranch,
  Github,
  KanbanSquare,
  Layers3,
  Server,
  ShieldCheck,
  SquareDashedKanban,
} from "lucide-react";
import { AppPreview } from "@/components/landing/app-preview";
import { FadeIn } from "@/components/landing/fade-in";
import { Footer } from "@/components/landing/footer";
import { Logo } from "@/components/landing/logo";
import { Navbar } from "@/components/landing/navbar";
import { Button } from "@/components/ui/button";

const INSTALL_CMD = "git clone https://github.com/SamalehZen/HyperFix-Kanban";

const stack = [
  {
    icon: <KanbanSquare className="size-4" />,
    label: "Projects",
    sublabel: "workspace/project",
    details: "One clean place for your workspace, active projects, and delivery scope.",
  },
  {
    icon: <SquareDashedKanban className="size-4" />,
    label: "Board + Backlog",
    sublabel: "same source",
    details: "Plan in list view, execute in board view, and keep status in sync.",
  },
  {
    icon: <Layers3 className="size-4" />,
    label: "Labels + Priority",
    sublabel: "focus layer",
    details: "Group work by urgency, ownership, and initiative without dashboard noise.",
  },
  {
    icon: <GitBranch className="size-4" />,
    label: "GitHub Sync",
    sublabel: "issue flow",
    details: "Keep product planning close to development execution and release work.",
  },
];

const principles = [
  {
    title: "Focused planning",
    body: "Assign owners, dates, priorities, and statuses without forcing your team into a heavy process.",
  },
  {
    title: "Operational clarity",
    body: "The board shows what is next, what is moving, what is blocked, and what is already done.",
  },
  {
    title: "Self-hosted control",
    body: "Run it on your infrastructure, keep the data yours, and avoid opaque project-management lock-in.",
  },
];

function StackRow({
  icon,
  label,
  sublabel,
  details,
  isLast,
}: {
  icon: ReactNode;
  label: string;
  sublabel: string;
  details: string;
  isLast?: boolean;
}) {
  return (
    <div className="group relative">
      {!isLast && (
        <div className="absolute left-[42px] top-12 bottom-0 z-0 w-px bg-border/30 transition-colors group-hover:bg-border/60" />
      )}
      <div className="relative z-10 flex flex-col gap-4 p-5 transition-colors hover:bg-muted/20 sm:flex-row">
        <div className="flex min-w-[200px] items-start gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-muted/30 transition-colors group-hover:border-border">
            {icon}
          </div>
          <div className="flex flex-col pt-0.5">
            <span className="font-medium tracking-tight text-foreground">{label}</span>
            <span className="mt-1 font-mono text-xs text-muted-foreground/55">
              {sublabel}
            </span>
          </div>
        </div>
        <div className="flex items-center border-l border-border/0 pl-14 text-sm leading-relaxed text-muted-foreground sm:ml-4 sm:border-border/30 sm:pl-6">
          {details}
        </div>
      </div>
    </div>
  );
}

function ProjectFlowCard() {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/40 p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-xs text-muted-foreground/60">project.workflow</span>
        <span className="rounded-full border border-border/60 px-2 py-1 font-mono text-[10px] text-muted-foreground">
          live
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          ["Backlog", "12"],
          ["To Do", "5"],
          ["In Progress", "3"],
          ["Done", "18"],
        ].map(([label, count]) => (
          <div key={label} className="rounded-xl border border-border/50 bg-muted/20 p-4">
            <div className="font-mono text-2xl tracking-tight text-foreground/80">{count}</div>
            <div className="mt-2 text-xs text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-border/40 bg-background/50 p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium">
          <Clock3 className="size-4 text-muted-foreground" />
          Release checklist
        </div>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center justify-between">
            <span>Review sprint scope</span>
            <span className="text-foreground/70">owner set</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Sync GitHub issues</span>
            <span className="text-foreground/70">ready</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Ship release notes</span>
            <span className="text-muted-foreground/60">next</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [copied, setCopied] = useState(false);

  const copyInstall = useCallback(() => {
    navigator.clipboard.writeText(INSTALL_CMD);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground">
        <section className="sticky top-0 z-0 flex min-h-[100dvh] items-center overflow-hidden px-4 pt-20 pb-8 sm:px-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.10),transparent_34%),linear-gradient(to_bottom,var(--background),var(--background))]" />
          <div className="absolute inset-x-0 bottom-0 top-[30%] opacity-35 blur-[1px] dark:opacity-45">
            <Image
              src="/images/hero.png"
              alt="HyperFix Kanban board interface"
              fill
              priority
              className="object-cover object-top [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_72%,transparent)]"
            />
          </div>
          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <FadeIn>
              <div className="mb-8 flex justify-center">
                <Logo />
              </div>
              <h1 className="text-balance text-4xl font-medium leading-[1.04] tracking-tight sm:text-5xl md:text-6xl">
                Project management that stays out of the way.
              </h1>
            </FadeIn>
            <FadeIn delay={100}>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                HyperFix gives teams a clean board, a focused backlog, and full ownership from plan to release.
              </p>
            </FadeIn>
            <FadeIn delay={180}>
              <div className="mt-8 flex flex-col items-center gap-4">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Button
                    size="lg"
                    className="h-12 rounded-full px-8 text-sm shadow-lg shadow-primary/5 transition-all hover:shadow-primary/10"
                    onClick={() => {
                      window.location.href = "https://coubeche.hypeer.cloud";
                    }}
                  >
                    Open Cloud
                    <ArrowRight className="ml-1.5 size-3.5" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full px-7 text-sm"
                    onClick={() => {
                      window.location.href = "/docs/core";
                    }}
                  >
                    Read docs
                  </Button>
                </div>
                <button
                  type="button"
                  onClick={copyInstall}
                  className="group flex h-10 max-w-[calc(100vw-2rem)] cursor-pointer items-center gap-3 overflow-hidden rounded-xl border border-border bg-muted/40 px-4 shadow-sm backdrop-blur-md transition-all hover:bg-muted/60"
                >
                  <span className="select-none font-mono text-xs text-muted-foreground/60">$</span>
                  <code className="truncate font-mono text-xs text-foreground/90">
                    {INSTALL_CMD}
                  </code>
                  <div className="border-l border-foreground/10 pl-3 text-muted-foreground">
                    {copied ? (
                      <Check className="size-3.5 text-success" />
                    ) : (
                      <Copy className="size-3.5 opacity-50 transition-opacity group-hover:opacity-100" />
                    )}
                  </div>
                </button>
              </div>
            </FadeIn>
          </div>
        </section>

        <section className="relative z-10 rounded-t-[24px] border-t border-border/50 bg-background">
          <div className="flex justify-center pt-5 pb-3">
            <div className="h-[3px] w-8 rounded-full bg-muted-foreground/15" />
          </div>

          <div className="mx-auto max-w-5xl px-4 pt-12 pb-20 sm:px-6 sm:pt-20 sm:pb-28">
            <FadeIn>
              <div className="mb-20">
                <p className="mb-6 text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
                  HyperFix is a self-hosted workspace for real project execution.
                </p>
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  It keeps the essentials close: projects, tasks, backlog, board view, owners, labels, priorities, and GitHub context.
                </p>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="mb-24 overflow-hidden rounded-3xl border border-border/60 bg-card/30 p-2 shadow-2xl shadow-black/5">
                <AppPreview />
              </div>
            </FadeIn>

            <FadeIn>
              <div className="mb-28">
                <div className="mb-8 flex items-center justify-between">
                  <h2 className="font-medium text-sm uppercase tracking-widest text-muted-foreground/60">
                    The Workspace
                  </h2>
                </div>
                <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/25">
                  {stack.map((item, index) => (
                    <StackRow key={item.label} {...item} isLast={index === stack.length - 1} />
                  ))}
                </div>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground/60">
                  Built for teams that want execution clarity without turning project management into another project.
                </p>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="mb-28 grid items-start gap-12 md:grid-cols-2">
                <div className="md:sticky md:top-28">
                  <h2 className="mb-6 font-medium text-sm uppercase tracking-widest text-muted-foreground/60">
                    Board And Backlog
                  </h2>
                  <h3 className="mb-4 text-2xl font-medium text-foreground">
                    One source of truth for planning and execution.
                  </h3>
                  <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                    Start with upcoming work in the backlog, move it into the board, then track ownership and status until release.
                  </p>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    No bloated dashboard theater. Just the workflow your team actually checks every day.
                  </p>
                </div>
                <ProjectFlowCard />
              </div>
            </FadeIn>

            <FadeIn>
              <div className="mb-28 grid gap-4 sm:grid-cols-3">
                {principles.map((principle) => (
                  <div
                    key={principle.title}
                    className="rounded-2xl border border-border/50 bg-card/30 p-5 transition-colors hover:bg-muted/20"
                  >
                    <h3 className="mb-3 text-sm font-medium text-foreground">{principle.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{principle.body}</p>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn>
              <div className="mb-28 grid items-center gap-10 md:grid-cols-2">
                <div className="rounded-2xl border border-border/50 bg-card/30 p-8 sm:p-10">
                  <div className="mb-4 flex items-center gap-3 text-sm font-medium text-foreground">
                    <ShieldCheck className="size-4" />
                    Privacy first
                  </div>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Minimal analytics, transparent architecture, and a deployment model that lets teams keep control of their data.
                  </p>
                </div>
                <div className="rounded-2xl border border-border/50 bg-card/30 p-8 sm:p-10">
                  <div className="mb-4 flex items-center gap-3 text-sm font-medium text-foreground">
                    <Server className="size-4" />
                    Self-hosted by default
                  </div>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Deploy with Docker, run your own infrastructure, and keep planning close to the systems your team already owns.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="mb-20 text-center">
                <h2 className="mb-6 text-2xl font-medium text-foreground sm:text-3xl">
                  Built because project tools became heavier than the projects.
                </h2>
                <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground">
                  HyperFix is intentionally small: every feature exists to make ownership, progress, and release work clearer.
                </p>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="mb-10 rounded-3xl border border-border/60 bg-card/30 p-8 text-center sm:p-12">
                <Logo />
                <p className="mx-auto mt-6 max-w-xl text-xl font-medium leading-relaxed text-foreground">
                  Clean planning. Focused execution. Your infrastructure.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button
                    className="h-11 rounded-full px-7"
                    onClick={() => {
                      window.location.href = "https://coubeche.hypeer.cloud";
                    }}
                  >
                    Open Cloud
                    <ArrowRight className="ml-1.5 size-3.5" />
                  </Button>
                  <Button
                    className="h-11 rounded-full px-7"
                    variant="outline"
                    onClick={() => {
                      window.location.href = "https://github.com/SamalehZen/HyperFix-Kanban";
                    }}
                  >
                    <Github className="mr-1.5 size-4" />
                    GitHub
                  </Button>
                </div>
              </div>
            </FadeIn>

            <div className="flex items-center justify-center gap-4 pb-4">
              <div className="h-px w-12 bg-border/30" />
              <p className="text-center text-sm text-muted-foreground/45">
                All you need. Nothing you do not.
              </p>
              <div className="h-px w-12 bg-border/30" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
