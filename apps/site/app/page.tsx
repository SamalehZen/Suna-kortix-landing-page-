"use client";

import {
  ArrowRight,
  Check,
  Copy,
  Github,
  Menu,
  MoonIcon,
  SunIcon,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type Theme = "light" | "dark";

const installCommand =
  "git clone https://github.com/SamalehZen/HyperFix-Kanban";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "Workflow", href: "#workflow" },
  { label: "Open Source", href: "#open-source" },
  { label: "Deploy", href: "#deploy" },
];

const useCases = [
  {
    title: "Backlog planning",
    body: "Prioritize upcoming work before it enters the active board.",
  },
  {
    title: "Kanban execution",
    body: "Move tasks from To Do to Done with clear ownership and status.",
  },
  {
    title: "GitHub context",
    body: "Keep planning close to issues, pull requests, and release work.",
  },
  {
    title: "Self-hosted control",
    body: "Run the stack on your VPS and keep your project data yours.",
  },
];

const stats = [
  ["Backlog", "12"],
  ["To Do", "5"],
  ["In Progress", "3"],
  ["Done", "18"],
];

function FlickeringPixelGrid({ side }: { side: "left" | "right" }) {
  const cells = Array.from({ length: 228 }, (_, index) => index);

  return (
    <div
      className={`pointer-events-none absolute top-0 hidden h-[800px] w-1/3 overflow-hidden md:block ${
        side === "left" ? "left-0" : "right-0"
      }`}
    >
      <div
        className={`absolute inset-0 z-10 ${
          side === "left"
            ? "bg-gradient-to-r from-transparent via-transparent to-background"
            : "bg-gradient-to-l from-transparent via-transparent to-background"
        }`}
      />
      <div className="absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-background via-background/90 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 z-10 h-48 bg-gradient-to-t from-background via-background/90 to-transparent" />
      <div className="grid grid-cols-[repeat(19,4px)] gap-[5px] opacity-80">
        {cells.map((cell) => (
          <span
            key={cell}
            className="size-[4px] animate-pulse rounded-[1px] bg-[oklch(54.65%_0.246_262.87)]"
            style={{
              opacity: 0.08 + (cell % 5) * 0.05,
              animationDelay: `${(cell % 17) * 90}ms`,
              animationDuration: `${1100 + (cell % 7) * 180}ms`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("hyperfix-site-theme");
    const initial: Theme =
      stored === "light" || stored === "dark"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    setTheme(initial);
    applyTheme(initial);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    applyTheme(nextTheme);
    localStorage.setItem("hyperfix-site-theme", nextTheme);
  };

  return (
    <Button
      aria-label="Toggle theme"
      className="size-8 rounded-md"
      onClick={toggleTheme}
      size="icon"
      variant="ghost"
    >
      {mounted && theme === "dark" ? (
        <SunIcon className="size-4" />
      ) : (
        <MoonIcon className="size-4" />
      )}
    </Button>
  );
}

function LogoMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <Image
        src="/logo-dark.svg"
        alt="HyperFix"
        width={compact ? 180 : 260}
        height={compact ? 132 : 190}
        priority
        className={`${compact ? "h-12 md:h-14" : "h-20 md:h-24"} w-auto dark:hidden`}
      />
      <Image
        src="/logo-light.svg"
        alt="HyperFix"
        width={compact ? 180 : 260}
        height={compact ? 132 : 190}
        priority
        className={`${compact ? "h-12 md:h-14" : "h-20 md:h-24"} hidden w-auto dark:block`}
      />
    </span>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-4 z-50 flex justify-center px-4">
      <div
        className={`w-full transition-all duration-300 ${
          scrolled ? "max-w-[800px]" : "max-w-6xl"
        }`}
      >
        <div
          className={`rounded-2xl transition-all duration-300 ${
            scrolled
              ? "border border-border bg-background/75 px-3 shadow-sm backdrop-blur-lg"
              : "px-5"
          }`}
        >
          <div className="flex h-16 items-center justify-between gap-4">
            <a
              href="#hero"
              aria-label="HyperFix home"
              className="flex shrink-0 items-center"
            >
              <LogoMark compact />
            </a>

            <nav className="hidden items-center gap-1 rounded-full border border-border/60 bg-muted/30 p-1 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/SamalehZen/HyperFix-Kanban"
                target="_blank"
                rel="noreferrer"
                className="hidden h-8 items-center justify-center rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:flex"
              >
                <Github className="size-4" />
              </a>
              <ThemeToggle />
              <a
                href="https://coubeche.hypeer.cloud"
                className="hidden h-8 items-center rounded-full border border-white/[0.12] bg-[oklch(54.65%_0.246_262.87)] px-4 text-sm font-medium text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.25),0_3px_3px_-1.5px_rgba(16,24,40,0.06),0_1px_1px_rgba(16,24,40,0.08)] transition-transform active:scale-[0.98] md:flex"
              >
                Open Cloud
              </a>
              <button
                aria-label="Open menu"
                className="flex size-8 items-center justify-center rounded-md border border-border md:hidden"
                onClick={() => setOpen((value) => !value)}
                type="button"
              >
                {open ? <X className="size-4" /> : <Menu className="size-4" />}
              </button>
            </div>
          </div>

          {open && (
            <div className="border-t border-border py-3 md:hidden">
              <div className="grid gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="https://coubeche.hypeer.cloud"
                  className="mt-2 rounded-full bg-[oklch(54.65%_0.246_262.87)] px-3 py-2 text-center text-sm font-medium text-white"
                >
                  Open Cloud
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function HeroImage() {
  return (
    <div className="relative px-6 pb-16 pt-4 sm:mt-24">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
        <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-red-400" />
            <span className="size-2.5 rounded-full bg-amber-400" />
            <span className="size-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            hyperfix.board.preview
          </span>
        </div>
        <Image
          src="/images/hero.png"
          alt="HyperFix Kanban management interface"
          width={1600}
          height={1000}
          priority
          className="h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}

function HeroSection() {
  const [copied, setCopied] = useState(false);

  const copyInstall = async () => {
    await navigator.clipboard.writeText(installCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="hero" className="relative overflow-hidden px-6 pt-16">
      <FlickeringPixelGrid side="left" />
      <FlickeringPixelGrid side="right" />
      <div className="absolute inset-x-1/4 top-0 -z-20 h-[800px] rounded-b-xl bg-background" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
        <div className="pt-12">
          <LogoMark />
        </div>
        <div className="space-y-5">
          <h1 className="text-balance text-4xl font-medium tracking-tighter text-foreground sm:text-5xl md:text-6xl">
            <span className="text-[oklch(54.65%_0.246_262.87)]">HyperFix</span>
            <span>, your Kanban command center.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-balance text-base font-medium leading-relaxed text-muted-foreground md:text-lg">
            Plan tasks, run boards, sync GitHub work, and keep project execution
            simple.
          </p>
        </div>

        <div className="w-full max-w-3xl">
          <div className="rounded-3xl border border-border bg-sidebar p-1.5 shadow-sm">
            <button
              type="button"
              onClick={copyInstall}
              className="group flex min-h-[76px] w-full items-center justify-between gap-3 rounded-2xl bg-transparent px-4 text-left transition-colors hover:bg-muted/30"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">
                  Install HyperFix Kanban
                </p>
                <code className="mt-1 block truncate font-mono text-xs text-muted-foreground">
                  {installCommand}
                </code>
              </div>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[oklch(54.65%_0.246_262.87)] text-white">
                {copied ? (
                  <Check className="size-4" />
                ) : (
                  <Copy className="size-4" />
                )}
              </span>
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://coubeche.hypeer.cloud"
              className="inline-flex h-10 items-center rounded-full bg-[oklch(54.65%_0.246_262.87)] px-6 text-sm font-medium text-white shadow-sm transition-transform active:scale-[0.98]"
            >
              Open Cloud
              <ArrowRight className="ml-2 size-4" />
            </a>
            <a
              href="/docs/core"
              className="inline-flex h-10 items-center rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Read docs
            </a>
          </div>
        </div>
      </div>
      <HeroImage />
    </section>
  );
}

function UseCasesSection() {
  return (
    <section id="workflow" className="border-t border-border px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-medium tracking-tighter md:text-4xl">
            See HyperFix in action
          </h2>
          <p className="mt-3 text-balance font-medium text-muted-foreground">
            A clean system for planning, execution, ownership, and release work.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-border bg-accent p-5 shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <div className="mb-5 flex size-10 items-center justify-center rounded-full bg-[oklch(54.65%_0.246_262.87)]/10 text-[oklch(54.65%_0.246_262.87)]">
                <Check className="size-4" />
              </div>
              <h3 className="text-lg font-medium tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function OpenSourceSection() {
  return (
    <section id="open-source" className="border-t border-border px-6 py-20">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
        <article className="rounded-xl border border-border bg-[#F3F4F6] p-6 dark:bg-[#F9FAFB]/[0.02]">
          <div className="flex items-center gap-2 font-medium text-foreground">
            <Github className="size-5" />
            <span>SamalehZen/HyperFix-Kanban</span>
          </div>
          <h2 className="mt-6 text-2xl font-semibold tracking-tight md:text-3xl">
            Open source project management
          </h2>
          <p className="mt-3 text-muted-foreground">
            Fork it, self-host it, customize it, and keep your workflow
            transparent.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["TypeScript", "React", "PostgreSQL", "Docker"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[oklch(54.65%_0.246_262.87)]/20 bg-[oklch(54.65%_0.246_262.87)]/10 px-2.5 py-1 text-xs font-semibold text-[oklch(54.65%_0.246_262.87)]"
              >
                {item}
              </span>
            ))}
          </div>
          <a
            href="https://github.com/SamalehZen/HyperFix-Kanban"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex h-10 items-center rounded-full bg-[oklch(54.65%_0.246_262.87)] px-6 text-sm font-medium text-white"
          >
            View on GitHub
            <ArrowRight className="ml-2 size-4" />
          </a>
        </article>

        <article className="rounded-xl border border-border bg-[#F3F4F6] p-6 dark:bg-[#F9FAFB]/[0.02]">
          <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
            Workflow clarity without dashboard noise
          </h2>
          <p className="mt-3 text-muted-foreground">
            HyperFix keeps the essentials close: projects, tasks, boards,
            backlog, labels, priorities, and GitHub context.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {stats.map(([label, count]) => (
              <div
                key={label}
                className="rounded-xl border border-border bg-background p-4"
              >
                <div className="font-mono text-3xl tracking-tight text-foreground/80">
                  {count}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function DeploySection() {
  return (
    <section id="deploy" className="border-t border-border px-6 py-20">
      <div className="mx-auto max-w-4xl rounded-3xl border border-border bg-card p-8 text-center shadow-sm md:p-12">
        <LogoMark />
        <h2 className="mx-auto mt-8 max-w-2xl text-balance text-3xl font-medium tracking-tighter md:text-4xl">
          Clean planning. Focused execution. Your infrastructure.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Use the hosted cloud or deploy HyperFix Kanban on your own server with
          Docker.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="https://coubeche.hypeer.cloud"
            className="inline-flex h-10 items-center rounded-full bg-[oklch(54.65%_0.246_262.87)] px-6 text-sm font-medium text-white"
          >
            Open Cloud
            <ArrowRight className="ml-2 size-4" />
          </a>
          <a
            href="/docs/core/installation"
            className="inline-flex h-10 items-center rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground hover:bg-muted"
          >
            Install guide
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm text-muted-foreground md:flex-row md:text-left">
        <LogoMark compact />
        <p>Tout ce dont vous avez besoin. Rien de superflu.</p>
        <div className="flex gap-4">
          <a href="/docs/core" className="hover:text-foreground">
            Docs
          </a>
          <a
            href="https://github.com/SamalehZen/HyperFix-Kanban"
            className="hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="-mt-20 min-h-screen bg-background text-foreground">
        <HeroSection />
        <UseCasesSection />
        <OpenSourceSection />
        <DeploySection />
      </main>
      <Footer />
    </>
  );
}
