"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, GitFork, Link, Mail } from "lucide-react";

const featuredProjects = [
  {
    title: "YaarPay",
    summary:
      "A payment-focused product ecosystem with separate client and backend repositories for cleaner scaling and deployment.",
    stack: [".NET", "JavaScript", "REST APIs", "SQL"],
    impact: "Demonstrates full-stack ownership from API design to client experience in fintech workflows.",
    links: [
      { label: "Frontend Repo", href: "https://github.com/AbdurRehmanBhatti/YaarPay" },
      { label: "Backend Repo", href: "https://github.com/AbdurRehmanBhatti/YaarPay_Backend" },
    ],
  },
  {
    title: "Gulak",
    summary:
      "A payment and pooling platform built with a .NET Core backend, Flutter client app, Firebase notifications, and Azure-based backend deployment.",
    stack: [".NET Core", "Flutter", "Firebase Notifications", "Azure"],
    impact: "Shows practical implementation of transaction-centric UX and modular frontend structure.",
    links: [{ label: "Repository", href: "https://github.com/AbdurRehmanBhatti/PayPool" }],
  },
  {
    title: "TWIPay + TWIBags Suite",
    summary:
      "A connected set of payment and commerce products spanning customer-facing apps and backend services.",
    stack: ["ASP.NET Core", "Angular", "Azure"],
    impact: "Highlights multi-repo system design, API layering, and domain-driven product development.",
    links: [
      { label: "TWIPay", href: "https://github.com/AbdurRehmanBhatti/TWIPay" },
      { label: "TWIBags", href: "https://github.com/AbdurRehmanBhatti/TWIBags" },
      { label: "TWIBags Backend", href: "https://github.com/AbdurRehmanBhatti/TWIBagsBackend" },
    ],
  },
];

const timelineItems = [
  {
    period: "Jun 2024 - Present",
    role: "Software Engineer L2 · Celoks",
    note: "Working on production-grade software systems with a focus on scalability, maintainability, and delivery speed.",
  },
  {
    period: "Jan 2023 - May 2024",
    role: "Associate Software Engineer · Cyber Soft Vantage",
    note: "Built and maintained business applications, collaborating across teams to ship reliable features and integrations.",
  },
];

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeCurve } },
};

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-page">
      <div className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(16,185,129,0.28),_transparent_66%)]" />
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 bg-[radial-gradient(circle,_rgba(251,146,60,0.18),_transparent_62%)]" />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-20 pt-8 md:px-10">
        <motion.nav
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <motion.p variants={item} className="text-sm font-semibold tracking-[0.2em] text-ink-muted">
            ABDUR REHMAN
          </motion.p>
          <motion.div variants={item} className="flex items-center gap-3 text-sm text-ink-muted">
            <a href="#projects" className="hover:text-ink">Projects</a>
            <a href="#experience" className="hover:text-ink">Experience</a>
            <a href="#contact" className="hover:text-ink">Contact</a>
          </motion.div>
        </motion.nav>

        <motion.section
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end"
        >
          <motion.div variants={item} className="space-y-6">
            <p className="inline-flex rounded-full border border-surface-border bg-surface-soft px-3 py-1 text-xs tracking-[0.16em] text-ink-muted">
              FULL-STACK ENGINEER · FINTECH & PRODUCT SYSTEMS
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-6xl">
              I design and ship payment and product platforms that scale.
            </h1>
            <p className="max-w-xl text-base leading-8 text-ink-muted sm:text-lg">
              I build production-grade applications across web and backend, with emphasis on clean architecture, reliability, and product usability.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-page transition-transform hover:-translate-y-0.5"
              >
                See my work
                <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-surface-border px-5 py-3 text-sm font-medium text-ink"
              >
                Let us collaborate
              </a>
            </div>
          </motion.div>

          <motion.div variants={item} className="rounded-3xl border border-surface-border bg-surface p-6 shadow-[0_18px_50px_-30px_rgba(26,30,28,0.35)]">
            <p className="text-xs tracking-[0.14em] text-ink-muted">CURRENT FOCUS</p>
            <p className="mt-4 text-2xl font-semibold text-ink">Fintech, portals, and multi-repo product ecosystems</p>
            <p className="mt-4 text-sm leading-7 text-ink-muted">
              Turning business ideas into deployable applications with maintainable codebases and practical engineering decisions.
            </p>
          </motion.div>
        </motion.section>

        <motion.section id="projects" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.18 }}>
          <motion.h2 variants={item} className="text-2xl font-semibold text-ink sm:text-3xl">
            Featured Projects
          </motion.h2>
          <motion.div variants={container} className="mt-8 grid gap-5 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <motion.article
                key={project.title}
                variants={item}
                className="group rounded-3xl border border-surface-border bg-surface p-6 transition-transform hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold text-ink">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-muted">{project.summary}</p>
                <p className="mt-4 text-sm font-medium text-ink">{project.impact}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-xs text-ink-muted">
                  {project.stack.map((tech) => (
                    <li key={tech} className="rounded-full bg-surface-soft px-3 py-1">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.links.map((repo) => (
                    <a
                      key={repo.href}
                      href={repo.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-surface-border px-3 py-1 text-xs text-ink transition-colors hover:bg-surface-soft"
                    >
                      {repo.label}
                    </a>
                  ))}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="experience"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 md:grid-cols-[0.7fr_1.3fr]"
        >
          <motion.h2 variants={item} className="text-2xl font-semibold text-ink sm:text-3xl">
            Experience
          </motion.h2>
          <motion.div variants={container} className="space-y-4">
            {timelineItems.map((entry) => (
              <motion.div key={entry.period} variants={item} className="rounded-2xl border border-surface-border bg-surface p-5">
                <p className="text-xs tracking-[0.14em] text-ink-muted">{entry.period}</p>
                <p className="mt-2 text-lg font-semibold text-ink">{entry.role}</p>
                <p className="mt-2 text-sm leading-7 text-ink-muted">{entry.note}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="contact"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-3xl border border-surface-border bg-surface p-8"
        >
          <motion.h2 variants={item} className="text-2xl font-semibold text-ink sm:text-3xl">
            Let us build something meaningful.
          </motion.h2>
          <motion.p variants={item} className="mt-3 max-w-xl text-sm leading-7 text-ink-muted">
            Open to software engineering roles, freelance product builds, and teams solving meaningful fintech or platform problems.
          </motion.p>
          <motion.div variants={item} className="mt-6 flex flex-wrap gap-3">
            <a href="mailto:abdurrehman1a3@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-surface-border px-4 py-2 text-sm text-ink">
              <Mail size={16} />
              abdurrehman1a3@gmail.com
            </a>
            <a href="https://github.com/AbdurRehmanBhatti" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-surface-border px-4 py-2 text-sm text-ink">
              <GitFork size={16} />
              GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-surface-border px-4 py-2 text-sm text-ink">
              <Link size={16} />
              LinkedIn (update)
            </a>
          </motion.div>
        </motion.section>
      </main>
    </div>
  );
}
