"use client";

import useReveal from "../hooks/useReveal";

export default function About() {
  useReveal();

  return (
    <section id="about" className="relative py-[clamp(80px,10vw,140px)] bg-[var(--color-surface)]">
      <div className="mx-auto w-full max-w-[1160px] px-[clamp(20px,5vw,60px)]">
        <div className="reveal-init inline-flex items-center gap-[10px] font-display text-[0.72rem] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)] mb-[1.5rem] after:content-[''] after:block after:w-[36px] after:h-[1px] after:bg-[var(--color-primary)] after:opacity-[0.5]">
          <span className="text-[0.62rem] opacity-[0.45] font-normal">01</span> About Me
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(40px,6vw,90px)] items-center md:text-left text-center">
          <div className="reveal-init flex flex-col">
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--color-text-main)] mb-[2.5rem]">
              Building the web,<br />
              <em className="not-italic text-[var(--color-primary)]">one pixel at a time.</em>
            </h2>
            <p className="text-[var(--color-text-muted)] text-[1.02rem] mb-[1.2rem] max-w-full md:max-w-[520px]">
              I&apos;m Mahmoud, a passionate Front-End Developer with a love for turning
              design concepts into living, breathing web experiences. I care deeply
              about clean code, performance, and the details that make interfaces
              feel <strong className="text-[var(--color-text-main)] font-semibold">truly great</strong>.
            </p>
            <p className="text-[var(--color-text-muted)] text-[1.02rem] mb-[1.2rem] max-w-full md:max-w-[520px]">
              When I&apos;m not pushing pixels, I&apos;m exploring new browser APIs,
              contributing to open-source projects, or experimenting with creative
              CSS techniques. I believe the best websites are the ones that users
              never have to think about — they just <em className="not-italic text-[var(--color-primary)]">work</em>.
            </p>

            <div className="flex flex-wrap gap-[28px] mt-[2.5rem] justify-center md:justify-start">
              <div className="flex flex-col items-center gap-[4px] text-center">
                <i className="fa-solid fa-folder-open text-[1.1rem] text-[var(--color-primary)] mb-[4px]"></i>
                <span className="font-display text-[1.9rem] font-bold text-[var(--color-primary)] leading-none">4+</span>
                <span className="text-[0.72rem] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">Projects Built</span>
              </div>
              <div className="flex flex-col items-center gap-[4px] text-center">
                <i className="fa-solid fa-calendar-days text-[1.1rem] text-[var(--color-primary)] mb-[4px]"></i>
                <span className="font-display text-[1.9rem] font-bold text-[var(--color-primary)] leading-none">2+</span>
                <span className="text-[0.72rem] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">Years Coding</span>
              </div>
              <div className="flex flex-col items-center gap-[4px] text-center">
                <i className="fa-solid fa-fire text-[1.1rem] text-[var(--color-primary)] mb-[4px]"></i>
                <span className="font-display text-[1.9rem] font-bold text-[var(--color-primary)] leading-none">100%</span>
                <span className="text-[0.72rem] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">Passion Driven</span>
              </div>
            </div>
          </div>

          <div className="reveal-init hidden md:flex items-center justify-center">
            <div className="relative w-[270px] h-[320px] group">
              <div className="absolute w-full h-full rounded-[20px] bg-[var(--color-surface-2)] rotate-[6deg] translate-y-[8px] opacity-[0.45]"></div>
              <div className="absolute w-full h-full rounded-[20px] bg-[var(--color-surface-2)] rotate-[3deg] translate-y-[4px] opacity-[0.75] border border-[var(--color-border-main)]"></div>
              <div className="absolute w-full h-full rounded-[20px] bg-[var(--color-surface)] border border-[var(--color-border-main)] shadow-[0_20px_60px_var(--color-shadow)] flex flex-col items-center justify-center gap-[12px] p-[28px] text-center transition-transform duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-[8px] group-hover:-rotate-[1deg]">
                <div className="w-[68px] h-[68px] rounded-full bg-[rgba(59,130,246,0.15)] border-[2px] border-[var(--color-border-main)] flex items-center justify-center text-[1.8rem] text-[var(--color-primary)]">
                  <i className="fa-solid fa-laptop-code"></i>
                </div>
                <h3 className="font-display text-[1.2rem] font-bold text-[var(--color-text-main)]">Mahmoud</h3>
                <p className="text-[var(--color-text-muted)] text-[0.82rem]">Front-End Developer</p>
                <div className="flex flex-wrap justify-center gap-[7px] mt-[6px]">
                  {["HTML", "CSS", "JS", "React"].map((tag, idx) => {
                    const icons = {
                      HTML: "fa-html5",
                      CSS: "fa-css3-alt",
                      JS: "fa-js",
                      React: "fa-react",
                    };
                    return (
                      <span key={tag} className="flex items-center gap-[4px] bg-[rgba(59,130,246,0.12)] text-[var(--color-primary)] border border-[var(--color-border-main)] rounded-full py-[3px] px-[10px] text-[0.68rem] font-semibold uppercase tracking-[0.06em]">
                        <i className={`fa-brands ${icons[tag]} text-[0.68rem]`}></i> {tag}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
