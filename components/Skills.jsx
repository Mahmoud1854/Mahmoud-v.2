"use client";

import { useEffect } from "react";
import useReveal from "../hooks/useReveal";

export default function Skills() {
  useReveal();

  useEffect(() => {
    const fills = document.querySelectorAll(".skill-fill");
    if (!fills.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const fill = entry.target;
          requestAnimationFrame(() => {
            fill.style.width = (fill.getAttribute("data-width") || "0") + "%";
          });
          observer.unobserve(fill);
        });
      },
      { threshold: 0.3 }
    );

    fills.forEach((f) => observer.observe(f));

    return () => fills.forEach((f) => observer.unobserve(f));
  }, []);

  const skills = [
    {
      name: "C++",
      pct: 70,
      desc: "Systems programming & algorithms",
      icon: (
        <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="1em" height="1em" aria-hidden="true">
          <path d="M117.5 33.5l-53.1-30.7c-2.4-1.4-5.4-1.4-7.8 0L3.5 33.5c-2.4 1.4-3.9 4-3.9 6.8v61.4c0 2.8 1.5 5.4 3.9 6.8l53.1 30.7c2.4 1.4 5.4 1.4 7.8 0l53.1-30.7c2.4-1.4 3.9-4 3.9-6.8V40.3c0-2.8-1.5-5.4-3.9-6.8zM61.9 101.4c-19.5 0-35.3-15.8-35.3-35.3S42.4 30.8 61.9 30.8c8.9 0 17 3.3 23.3 8.7l-12 14c-3.1-2.6-7-4.2-11.3-4.2-9.2 0-16.7 7.5-16.7 16.7s7.5 16.7 16.7 16.7c4.3 0 8.2-1.6 11.3-4.2l12 14c-6.3 5.5-14.4 8.9-23.3 8.9zM98.5 73.1h-8.8v8.8h-8.8v-8.8h-8.8v-8.8h8.8v-8.8h8.8v8.8h8.8v8.8zm21.4-8.8h-8.8v8.8h-8.8v-8.8h-8.8v-8.8h8.8v-8.8h8.8v8.8h8.8v8.8z"/>
        </svg>
      )
    },
    { name: "OOP", pct: 75, desc: "Classes, inheritance & design patterns", icon: <i className="fa-solid fa-cubes"></i> },
    { name: "HTML5", pct: 90, desc: "Semantic markup & accessibility", icon: <i className="fa-brands fa-html5"></i> },
    { name: "CSS3", pct: 85, desc: "Flexbox, Grid & animations", icon: <i className="fa-brands fa-css3-alt"></i> },
    { name: "JavaScript", pct: 80, desc: "ES6+, DOM, async patterns", icon: <i className="fa-brands fa-js"></i> },
    { name: "React", pct: 75, desc: "Hooks, components & state", icon: <i className="fa-brands fa-react"></i> },
    {
      name: "Vercel",
      pct: 80,
      desc: "Deployment & CI/CD pipelines",
      icon: (
        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="1em" height="1em" aria-hidden="true">
          <path d="M256 48L496 464H16L256 48z"/>
        </svg>
      )
    },
    { name: "Netlify", pct: 78, desc: "Hosting, forms & serverless", icon: <i className="fa-solid fa-cloud-arrow-up"></i> },
    { name: "Git", pct: 75, desc: "Version control & branching", icon: <i className="fa-brands fa-git-alt"></i> },
    { name: "GitHub", pct: 78, desc: "Collaboration, open source & responsive", icon: <i className="fa-brands fa-github"></i> }
  ];

  return (
    <section id="skills" className="relative py-[clamp(80px,10vw,140px)] bg-[var(--color-bg)]">
      <div className="mx-auto w-full max-w-[1160px] px-[clamp(20px,5vw,60px)]">
        
        <div className="reveal-init inline-flex items-center gap-[10px] font-display text-[0.72rem] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)] mb-[1.5rem] after:content-[''] after:block after:w-[36px] after:h-[1px] after:bg-[var(--color-primary)] after:opacity-[0.5]">
          <span className="text-[0.62rem] opacity-[0.45] font-normal">02</span> Skills
        </div>
        <h2 className="reveal-init font-display text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--color-text-main)] mb-[3rem] text-center">
          My <em className="not-italic text-[var(--color-primary)]">Skills</em>
        </h2>

        <div className="reveal-init grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
          {skills.map((skill) => (
            <div key={skill.name} className="flex items-start gap-[16px] bg-[var(--color-surface)] border border-[var(--color-border-main)] rounded-[16px] p-[22px] transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_16px_40px_var(--color-shadow)] hover:border-[var(--color-primary)] group">
              
              <div className="w-[50px] h-[50px] bg-[rgba(59,130,246,0.1)] border border-[var(--color-border-main)] rounded-[12px] flex items-center justify-center text-[1.4rem] text-[var(--color-primary)] shrink-0 transition-colors duration-300 group-hover:bg-[rgba(59,130,246,0.22)]">
                {skill.icon}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-[10px]">
                  <h3 className="font-display text-[0.95rem] font-bold text-[var(--color-text-main)]">{skill.name}</h3>
                  <span className="font-display text-[0.78rem] font-bold text-[var(--color-primary)]">{skill.pct}%</span>
                </div>
                <div className="w-full h-[5px] bg-[var(--color-surface-2)] rounded-full overflow-hidden mb-[8px]">
                  <div className="skill-fill h-full rounded-full w-0 transition-all duration-[1.3s] ease-[cubic-bezier(0.16,1,0.3,1)]" data-width={skill.pct}></div>
                </div>
                <p className="text-[0.78rem] text-[var(--color-text-muted)]">{skill.desc}</p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
