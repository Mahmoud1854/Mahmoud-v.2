"use client";

import Link from "next/link";
import useReveal from "../hooks/useReveal";

export default function Projects() {
  useReveal();

  const projects = [
    {
      title: "Prayer Time",
      desc: "A prayer times app that uses the Aladhan API and geolocation to display accurate daily prayer schedules, a live countdown timer to the next prayer, and hijri date support.",
      tech: [
        { name: "React", icon: "fa-brands fa-react" },
        { name: "JS", icon: "fa-brands fa-js" },
        { name: "API", icon: "fa-solid fa-plug" },
        { name: "Vercel", icon: "svg" },
      ],
      live: "https://prayers-time-flame.vercel.app/",
      github: "https://github.com/Mahmoud1854/prayer-times",
      icon: "fa-solid fa-clock",
      featured: true,
    },
    {
      title: "Portfolio v2",
      desc: "My first personal portfolio website — a clean, responsive showcase built with React featuring dark mode, smooth scroll animations, and a Formspree-powered contact form.",
      tech: [
        { name: "React", icon: "fa-brands fa-react" },
        { name: "CSS", icon: "fa-brands fa-css3-alt" },
        { name: "JS", icon: "fa-brands fa-js" },
        { name: "Vercel", icon: "svg" },
      ],
      live: "https://mahmoudportfolio-gamma.vercel.app/",
      github: "https://github.com/Mahmoud1854/Mahmoud",
      icon: "fa-solid fa-briefcase",
    },
    {
      title: "Coffee Shop",
      desc: "A warm, elegant landing page for a fictional coffee shop with an interactive menu, smooth scroll sections, and a stylish reservation form powered by Formspree.",
      tech: [
        { name: "HTML", icon: "fa-brands fa-html5" },
        { name: "CSS", icon: "fa-brands fa-css3-alt" },
        { name: "JS", icon: "fa-brands fa-js" },
        { name: "Vercel", icon: "svg" },
      ],
      live: "https://coffe-shop-4cny.vercel.app/",
      github: "https://github.com/Mahmoud1854/Coffee-Shop",
      icon: "fa-solid fa-mug-hot",
    },
    {
      title: "Tasbeeh App",
      desc: "A digital tasbeeh (dhikr counter) app with multiple counter types, vibration feedback, progress tracking, and persistent state saved via localStorage. Built with React.",
      tech: [
        { name: "React", icon: "fa-brands fa-react" },
        { name: "CSS", icon: "fa-brands fa-css3-alt" },
        { name: "JS", icon: "fa-brands fa-js" },
        { name: "Vercel", icon: "svg" },
      ],
      live: "https://tasbeeh-topaz.vercel.app/",
      github: "https://github.com/Mahmoud1854/Tasbeeh",
      icon: "fa-solid fa-circle-dot",
    },
  ];

  return (
    <section id="projects" className="relative py-[clamp(80px,10vw,140px)] bg-[var(--color-surface)]">
      <div className="mx-auto w-full max-w-[1160px] px-[clamp(20px,5vw,60px)]">
        
        <div className="reveal-init inline-flex items-center gap-[10px] font-display text-[0.72rem] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)] mb-[1.5rem] after:content-[''] after:block after:w-[36px] after:h-[1px] after:bg-[var(--color-primary)] after:opacity-[0.5]">
          <span className="text-[0.62rem] opacity-[0.45] font-normal">03</span> Projects
        </div>
        <h2 className="reveal-init font-display text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--color-text-main)] mb-[3rem] text-center">
          Selected <em className="not-italic text-[var(--color-primary)]">Work</em>
        </h2>

        <div className="reveal-init grid gap-[22px] [grid-template-columns:repeat(auto-fill,minmax(290px,1fr))]">
          {projects.map((project, idx) => (
            <article 
              key={idx} 
              className={`flex flex-col gap-[14px] relative overflow-hidden bg-[var(--color-bg)] border rounded-[20px] p-[26px] transition-all duration-350 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[6px] hover:shadow-[0_24px_60px_var(--color-shadow)] hover:border-[rgba(59,130,246,0.4)] group ${
                project.featured ? "border-[rgba(59,130,246,0.3)] shadow-[0_0_0_1px_rgba(59,130,246,0.1),0_8px_32px_var(--color-shadow)]" : "border-[var(--color-border-main)]"
              }`}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

              {project.featured && (
                <div className="absolute top-[16px] right-[16px] bg-[var(--color-primary)] text-white font-display text-[0.62rem] font-bold uppercase tracking-[0.1em] py-[4px] px-[10px] rounded-full flex items-center gap-[5px]">
                  <i className="fa-solid fa-star text-[0.58rem]"></i> Featured
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="w-[44px] h-[44px] bg-[rgba(59,130,246,0.12)] border border-[var(--color-border-main)] rounded-[10px] flex items-center justify-center text-[1.1rem] text-[var(--color-primary)]">
                  <i className={project.icon}></i>
                </div>
                <div className="flex gap-[7px]">
                  <Link href={project.live} target="_blank" rel="noopener" className="w-[32px] h-[32px] rounded-[7px] border border-[var(--color-border-main)] flex items-center justify-center text-[0.8rem] text-[var(--color-text-muted)] transition-all duration-200 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] hover:bg-[var(--color-glow)]" title="Live Demo">
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </Link>
                  <Link href={project.github} target="_blank" rel="noopener" className="w-[32px] h-[32px] rounded-[7px] border border-[var(--color-border-main)] flex items-center justify-center text-[0.8rem] text-[var(--color-text-muted)] transition-all duration-200 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] hover:bg-[var(--color-glow)]" title="GitHub">
                    <i className="fa-brands fa-github"></i>
                  </Link>
                </div>
              </div>

              <h3 className="font-display text-[1.1rem] font-bold text-[var(--color-text-main)]">{project.title}</h3>
              <p className="text-[0.87rem] text-[var(--color-text-muted)] leading-[1.65] flex-1">{project.desc}</p>

              <div className="flex flex-wrap gap-[7px]">
                {project.tech.map((t, index) => (
                  <span key={index} className="inline-flex items-center gap-[4px] bg-[rgba(59,130,246,0.08)] text-[var(--color-accent)] border border-[var(--color-border-main)] rounded-[6px] py-[3px] px-[10px] font-display text-[0.68rem] font-bold uppercase tracking-[0.06em]">
                    {t.icon === "svg" ? (
                      <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="0.85em" height="0.85em" style={{ verticalAlign: "-0.1em" }} aria-hidden="true"><path d="M256 48L496 464H16L256 48z"/></svg>
                    ) : (
                      <i className={`${t.icon} text-[0.68rem]`}></i>
                    )}
                    {t.name}
                  </span>
                ))}
              </div>

              <div className="flex gap-[9px] mt-auto pt-[2px]">
                <Link href={project.live} target="_blank" rel="noopener" className="inline-flex items-center gap-[8px] py-[8px] px-[18px] text-[0.8rem] rounded-[8px] font-display font-semibold tracking-[0.02em] bg-[var(--color-primary)] text-white shadow-[0_4px_20px_var(--color-glow)] hover:-translate-y-[2px] hover:bg-[var(--color-accent)] hover:shadow-[0_8px_32px_var(--color-glow)] active:translate-y-0 transition-all duration-250">
                  <i className="fa-solid fa-play text-[0.82rem]"></i> Live Demo
                </Link>
                <Link href={project.github} target="_blank" rel="noopener" className="inline-flex items-center gap-[8px] py-[8px] px-[18px] text-[0.8rem] rounded-[8px] font-display font-semibold tracking-[0.02em] bg-transparent text-[var(--color-text-main)] border-[1.5px] border-[var(--color-border-main)] hover:-translate-y-[2px] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-glow)] active:translate-y-0 transition-all duration-250">
                  <i className="fa-brands fa-github text-[0.82rem]"></i> GitHub
                </Link>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
