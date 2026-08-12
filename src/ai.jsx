import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUp, Code2, Database, Github, Globe2, Layers3,
  Linkedin, Mail, Menu, Monitor, Server, Sparkles, X, Zap
} from "lucide-react";
// import "./index.css";

const skills = [
  ["HTML", "Semantic, accessible markup", Code2],
  ["CSS", "Responsive & modern UI", Layers3],
  ["JavaScript", "Interactive web experiences", Zap],
  ["React", "Component-driven interfaces", Monitor],
  ["Tailwind CSS", "Fast design systems", Sparkles],
  ["Node.js", "Scalable backend services", Server],
  ["Express.js", "REST APIs & middleware", Globe2],
  ["PHP", "Server-side applications", Code2],
  ["MySQL", "Relational data modeling", Database],
  ["Git / GitHub", "Version control & workflow", Github]
];

const projects = [
  { title: "Real Estate Platform", category: "Real Estate", desc: "Search, filtering and property discovery experience for buyers and renters.", tags: ["React", "Tailwind", "PHP"], img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85" },
  { title: "E-Commerce Experience", category: "E-Commerce", desc: "Premium storefront with product browsing, cart flows and responsive layouts.", tags: ["React", "Node.js", "MySQL"], img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85" },
  { title: "Sports Reservation", category: "Booking System", desc: "Reservation interface for choosing dates, time slots and managing bookings.", tags: ["React", "PHP", "MySQL"], img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=85" },
  { title: "Analytics Dashboard", category: "Dashboard", desc: "Clean data dashboard focused on hierarchy, quick scanning and insights.", tags: ["React", "JavaScript", "CSS"], img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85" },
  { title: "Personal Portfolio", category: "Portfolio", desc: "Dark, editorial portfolio with motion, case studies and a strong visual identity.", tags: ["React", "Tailwind", "Framer Motion"], img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" },
  { title: "Full-Stack Web App", category: "Web Application", desc: "End-to-end application architecture connecting a polished frontend to APIs and data.", tags: ["React", "Express", "MySQL"], img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85" }
];

const fade = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: .65, ease: "easeOut" } }
};

function SectionTitle({ eyebrow, title, text }) {
  return (
    <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} className="max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[.25em] text-accent">{eyebrow}</p>
      <h2 className="display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-base leading-7 text-slate-400">{text}</p>}
    </motion.div>
  );
}

function Ai() {
  const [open, setOpen] = useState(false);
  const nav = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <div className="min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10 grid-bg" />

      <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 shadow-glow sm:px-5">
          <a href="#home" className="display text-lg font-bold tracking-tight">
            AM<span className="text-accent">.</span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-slate-400 transition hover:text-white">
                {item}
              </a>
            ))}
            <a href="#contact" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-accent">
              Let&apos;s Talk
            </a>
          </div>

          <button onClick={() => setOpen(!open)} className="rounded-xl border border-white/10 p-2 md:hidden" aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {open && (
          <div className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden">
            {nav.map((item) => (
              <a onClick={() => setOpen(false)} key={item} href={`#${item.toLowerCase()}`} className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/5">
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative mx-auto flex min-h-screen max-w-6xl items-center px-5 pb-16 pt-32 sm:px-6">
          <div className="grid w-full items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
            <motion.div initial="hidden" animate="show" variants={fade}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.03] px-3 py-2 text-xs text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_14px_#5ee7ff]" />
                Available for freelance projects
              </div>
              <p className="mb-3 text-lg text-slate-400">Hello, I&apos;m <span className="text-white">Alex Morgan</span></p>
              <h1 className="display max-w-4xl text-5xl font-bold leading-[.98] tracking-[-.045em] sm:text-7xl">
                Full-Stack Developer <span className="text-gradient">&amp; Creative Problem Solver.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
                I build fast, thoughtful digital products where clean engineering meets purposeful design — from polished frontends to reliable backend systems.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#projects" className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-ink transition hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(94,231,255,.2)]">
                  View My Projects <ArrowDownRight size={17} className="transition group-hover:rotate-[-45deg]" />
                </a>
                <a href="/Alex-Morgan-CV.pdf" download className="rounded-xl border border-white/10 bg-white/[.03] px-5 py-3 text-sm font-semibold transition hover:border-accent/40 hover:bg-white/[.06]">
                  Download CV
                </a>
              </div>
              <div className="mt-10 flex items-center gap-5 text-slate-500">
                <span className="text-xs uppercase tracking-[.2em]">Based in Afghanistan</span>
                <span className="h-px w-14 bg-white/10" />
                <a href="https://github.com/" target="_blank" rel="noreferrer" className="transition hover:text-white"><Github size={18}/></a>
                <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="transition hover:text-white"><Linkedin size={18}/></a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }} className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-10 rounded-full bg-accent/10 blur-3xl" />
              <div className="glass relative aspect-square overflow-hidden rounded-[2rem] p-3">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(94,231,255,.18),transparent_35%),linear-gradient(135deg,rgba(139,124,255,.12),transparent_55%)]" />
                <div className="absolute inset-7 rounded-[1.5rem] border border-white/10 bg-black/30" />
                <div className="absolute left-10 top-10 rounded-xl border border-accent/20 bg-black/40 px-3 py-2 font-mono text-xs text-accent">{"<developer />"}</div>
                <div className="absolute bottom-10 right-8 rounded-xl border border-white/10 bg-black/50 px-4 py-3 font-mono text-xs text-slate-300">
                  <span className="text-violet">const</span> ideas = <span className="text-accent">build</span>()
                </div>
                <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20 shadow-[0_0_100px_rgba(94,231,255,.12)]">
                  <div className="absolute inset-6 rounded-full border border-white/10" />
                  <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_40px_#5ee7ff]" />
                </div>
                <div className="absolute bottom-10 left-8 flex items-center gap-2 text-xs text-slate-500"><span className="h-2 w-2 rounded-full bg-accent" /> clean code · clear thinking</div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-5 py-28 sm:px-6">
          <SectionTitle eyebrow="About me" title="Engineering with a designer's eye." text="I enjoy turning complex requirements into interfaces that feel simple, intentional and easy to use. My focus is building dependable web products without sacrificing the details users notice." />
          <div className="mt-14 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} className="glass relative min-h-[390px] overflow-hidden rounded-3xl">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=85" alt="Developer portrait" className="h-full w-full object-cover opacity-80 grayscale-[20%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="font-semibold">Alex Morgan</p>
                <p className="mt-1 text-sm text-slate-400">Full-Stack Developer</p>
              </div>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2">
              {[
                ["4+", "Years Experience", "Across design, frontend and full-stack development."],
                ["25+", "Projects Completed", "Web experiences built for real-world use cases."],
                ["10+", "Technologies", "A practical toolkit across frontend and backend."],
                ["24/7", "Curious Mindset", "Always learning, testing and improving."],
              ].map(([n,t,d], i) => (
                <motion.div key={t} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} transition={{ delay: i * .06 }} className="glass rounded-3xl p-7">
                  <div className="text-4xl font-bold text-gradient">{n}</div>
                  <h3 className="mt-4 font-semibold">{t}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{d}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-6xl px-5 py-28 sm:px-6">
          <SectionTitle eyebrow="Toolkit" title="Tools I use to ship." text="A focused stack for building responsive interfaces, APIs and data-driven applications." />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {skills.map(([name, desc, Icon], i) => (
              <motion.div key={name} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, amount: .1 }} transition={{ delay: i * .03 }} className="glass group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-white/[.06]">
                <Icon size={21} className="text-accent transition group-hover:scale-110" />
                <h3 className="mt-5 text-sm font-semibold">{name}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">{desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl px-5 py-28 sm:px-6">
          <SectionTitle eyebrow="Selected work" title="Projects built to make an impact." text="A selection of interfaces and applications combining thoughtful UX, clean frontend architecture and practical backend development." />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((project, i) => (
              <motion.article key={project.title} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, amount: .1 }} transition={{ delay: i * .05 }} className="glass group overflow-hidden rounded-3xl">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={project.img} alt={project.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-70" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[11px] font-semibold text-slate-200 backdrop-blur">{project.category}</span>
                  <div className="absolute bottom-5 right-5 flex translate-y-2 gap-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <a href="https://github.com/" target="_blank" rel="noreferrer" className="rounded-lg bg-white p-2 text-ink"><Github size={16}/></a>
                    <a href="#contact" className="rounded-lg bg-accent p-2 text-ink"><Globe2 size={16}/></a>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="display text-xl font-semibold">{project.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{project.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map(tag => <span key={tag} className="rounded-lg border border-white/10 px-2.5 py-1 text-[11px] text-slate-400">{tag}</span>)}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-5 py-28 sm:px-6">
          <div className="glass overflow-hidden rounded-[2rem]">
            <div className="grid lg:grid-cols-[.8fr_1.2fr]">
              <div className="relative p-8 sm:p-12">
                <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
                <p className="relative text-sm font-semibold uppercase tracking-[.25em] text-accent">Get in touch</p>
                <h2 className="display relative mt-4 text-4xl font-bold sm:text-5xl">Have an idea? Let&apos;s build it.</h2>
                <p className="relative mt-5 max-w-md leading-7 text-slate-400">Tell me what you&apos;re working on. I&apos;ll help turn the idea into a clear, scalable and polished web experience.</p>
                <div className="relative mt-10 space-y-4 text-sm">
                  <a href="mailto:hello@example.com" className="flex items-center gap-3 text-slate-300 hover:text-white"><Mail size={17} className="text-accent"/> hello@example.com</a>
                  <div className="flex items-center gap-3 text-slate-300"><Globe2 size={17} className="text-accent"/> Kabul, Afghanistan</div>
                </div>
              </div>
              <form onSubmit={(e) => e.preventDefault()} className="border-t border-white/10 bg-black/10 p-8 sm:p-12 lg:border-l lg:border-t-0">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm text-slate-400">Name<input required className="mt-2 w-full rounded-xl border border-white/10 bg-white/[.03] px-4 py-3 text-white placeholder:text-slate-600 focus:border-accent/50" placeholder="Your name" /></label>
                  <label className="text-sm text-slate-400">Email<input required type="email" className="mt-2 w-full rounded-xl border border-white/10 bg-white/[.03] px-4 py-3 text-white placeholder:text-slate-600 focus:border-accent/50" placeholder="you@example.com" /></label>
                </div>
                <label className="mt-5 block text-sm text-slate-400">Message<textarea required rows="6" className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[.03] px-4 py-3 text-white placeholder:text-slate-600 focus:border-accent/50" placeholder="Tell me about your project..." /></label>
                <button className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-ink transition hover:-translate-y-1 hover:bg-accent">Send Message <ArrowDownRight size={17}/></button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div>
            <a href="#home" className="display text-xl font-bold">AM<span className="text-accent">.</span></a>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">Full-Stack Developer crafting modern, useful and memorable digital experiences.</p>
            <div className="mt-5 flex gap-3">
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white"><Github size={17}/></a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white"><Linkedin size={17}/></a>
              <a href="mailto:hello@example.com" className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white"><Mail size={17}/></a>
            </div>
          </div>
          <div className="flex items-center justify-between gap-8 md:items-end">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[.2em] text-slate-600">Navigate</p>
              <div className="flex flex-wrap gap-5 text-sm text-slate-500">
                {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white">{item}</a>)}
              </div>
              <p className="mt-7 text-xs text-slate-600">© 2026 Alex Morgan. All rights reserved.</p>
            </div>
            <a href="#home" aria-label="Back to top" className="rounded-xl border border-white/10 p-3 text-slate-400 transition hover:-translate-y-1 hover:text-white"><ArrowUp size={18}/></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Ai;
