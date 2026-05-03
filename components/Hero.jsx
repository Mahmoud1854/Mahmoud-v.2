"use client";

import Link from "next/link";
import useReveal from "../hooks/useReveal";

export default function Hero() {
  useReveal();

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-center py-[120px] pb-[80px] overflow-hidden"
    >
      <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true"></div>
      
      <div className="orb orb-1 absolute rounded-full blur-[90px] pointer-events-none animate-[var(--animate-float)] w-[520px] h-[520px] -top-[160px] -right-[80px] opacity-[0.18]" aria-hidden="true"></div>
      <div className="orb orb-2 absolute rounded-full blur-[90px] pointer-events-none animate-[var(--animate-float)] w-[360px] h-[360px] -bottom-[80px] -left-[60px] opacity-[0.12] [animation-delay:-4.5s]" aria-hidden="true"></div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-[clamp(40px,6vw,80px)] items-center max-w-[1160px] w-full px-[clamp(20px,5vw,60px)] mx-auto">
        
        {/* Text Column */}
        <div className="flex flex-col gap-[22px] items-center md:items-start text-center md:text-left">
          <p className="reveal-init inline-flex items-center gap-[8px] text-[0.76rem] font-semibold tracking-[0.12em] uppercase text-[var(--color-accent)] bg-[rgba(96,165,250,0.1)] border border-[rgba(96,165,250,0.3)] rounded-full py-[6px] px-[14px] w-fit">
            <span className="w-[7px] h-[7px] rounded-full bg-[var(--color-accent)] animate-[var(--animate-pulse-dot)]"></span>
            <i className="fa-solid fa-circle-check text-[0.7rem]"></i> Available for work
          </p>

          <h1 className="reveal-init flex flex-col font-display font-bold tracking-[-0.03em] leading-[1.05]">
            <span className="text-[clamp(1rem,2vw,1.3rem)] text-[var(--color-text-muted)] font-normal">Hello, I&apos;m</span>
            <span className="text-[clamp(3.2rem,8vw,6rem)] text-[var(--color-text-main)] relative inline-block">
              Mahmoud
              <span className="absolute bottom-[6px] left-0 w-full h-[5px] bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] rounded-[3px] opacity-[0.55] hidden md:block"></span>
            </span>
          </h1>

          <p className="reveal-init text-[clamp(1rem,1.7vw,1.2rem)] text-[var(--color-text-muted)] font-light leading-[1.55]">
            Front-End Developer crafting<br />
            <em className="not-italic text-[var(--color-accent)] font-medium">modern web experiences</em>
          </p>

          <div className="reveal-init flex flex-col sm:flex-row flex-wrap gap-[14px] mt-[6px] w-full sm:w-auto justify-center md:justify-start">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-[8px] py-[13px] px-[26px] rounded-lg font-display text-[0.88rem] font-semibold tracking-[0.02em] transition-all duration-[0.25s] ease-[cubic-bezier(0.34,1.56,0.64,1)] bg-[var(--color-primary)] text-white shadow-[0_4px_20px_var(--color-glow)] hover:-translate-y-[2px] hover:bg-[var(--color-accent)] hover:shadow-[0_8px_32px_var(--color-glow)] active:translate-y-0"
            >
              <i className="fa-solid fa-eye text-[0.82rem]"></i> View Projects
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-[8px] py-[13px] px-[26px] rounded-lg font-display text-[0.88rem] font-semibold tracking-[0.02em] transition-all duration-[0.25s] ease-[cubic-bezier(0.34,1.56,0.64,1)] bg-transparent text-[var(--color-text-main)] border-[1.5px] border-[var(--color-border-main)] hover:-translate-y-[2px] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-glow)] active:translate-y-0"
            >
              <i className="fa-solid fa-paper-plane text-[0.82rem]"></i> Contact Me
            </Link>
          </div>
        </div>

        {/* Visual Column */}
        <div className="reveal-init relative flex items-center justify-center -order-1 md:order-1">
          <div className="relative w-[clamp(250px,34vw,370px)]">
            <div className="absolute -inset-[16px] rounded-[20px] border-[1.5px] border-[var(--color-border-main)] animate-[var(--animate-ring-pulse)]"></div>
            <div className="bg-[var(--color-surface)] border border-[var(--color-border-main)] rounded-[16px] overflow-hidden shadow-[0_32px_80px_var(--color-shadow)] relative z-10">
              <div className="flex items-center gap-[6px] py-[10px] px-[14px] bg-[var(--color-surface-2)] border-b border-[var(--color-border-main)]">
                <span className="w-[10px] h-[10px] rounded-full bg-[#FF5F57]"></span>
                <span className="w-[10px] h-[10px] rounded-full bg-[#FFBD2E]"></span>
                <span className="w-[10px] h-[10px] rounded-full bg-[#28C840]"></span>
                <span className="ml-[8px] font-mono text-[0.72rem] text-[var(--color-text-muted)]">portfolio.js</span>
              </div>
              <pre className="font-mono text-[clamp(0.72rem,1.4vw,0.88rem)] leading-[2] py-[20px] px-[20px] pb-[24px] whitespace-pre overflow-hidden">
                <code>
                  <span className="text-[var(--color-accent-soft)]">const</span> <span className="text-[#A78BFA]">dev</span> = {"{\n"}
                  {"  "}name<span className="text-[var(--color-text-muted)]">:</span>   <span className="text-[#6EE7B7]">&quot;Mahmoud&quot;</span>,{"\n"}
                  {"  "}role<span className="text-[var(--color-text-muted)]">:</span>   <span className="text-[#6EE7B7]">&quot;Front-End&quot;</span>,{"\n"}
                  {"  "}specialist<span className="text-[var(--color-text-muted)]">:</span>  <span className="text-[#6EE7B7]">&quot;React&quot;</span>,{"\n"}
                  {"  "}status<span className="text-[var(--color-text-muted)]">:</span> <span className="text-[var(--color-primary)]">available</span> <span className="text-[var(--color-text-muted)] opacity-[0.55]">// ✓</span>{"\n"}
                  {"}"}
                </code>
              </pre>
            </div>
          </div>

          <div className="hidden md:flex absolute items-center gap-[7px] bg-[var(--color-surface)] border border-[var(--color-border-main)] rounded-full py-[8px] px-[14px] text-[0.76rem] font-semibold text-[var(--color-text-main)] shadow-[0_8px_24px_var(--color-shadow)] whitespace-nowrap animate-[var(--animate-badge-float)] -top-[22px] -left-[32px] [animation-delay:0s]" aria-hidden="true">
            <i className="fa-solid fa-bolt text-[var(--color-primary)] text-[0.8rem]"></i> Fast
          </div>
          <div className="hidden md:flex absolute items-center gap-[7px] bg-[var(--color-surface)] border border-[var(--color-border-main)] rounded-full py-[8px] px-[14px] text-[0.76rem] font-semibold text-[var(--color-text-main)] shadow-[0_8px_24px_var(--color-shadow)] whitespace-nowrap animate-[var(--animate-badge-float)] -bottom-[18px] -left-[18px] [animation-delay:-1.8s]" aria-hidden="true">
            <i className="fa-solid fa-palette text-[var(--color-primary)] text-[0.8rem]"></i> Creative
          </div>
          <div className="hidden md:flex absolute items-center gap-[7px] bg-[var(--color-surface)] border border-[var(--color-border-main)] rounded-full py-[8px] px-[14px] text-[0.76rem] font-semibold text-[var(--color-text-main)] shadow-[0_8px_24px_var(--color-shadow)] whitespace-nowrap animate-[var(--animate-badge-float)] top-[38%] -right-[28px] [animation-delay:-3.5s]" aria-hidden="true">
            <i className="fa-solid fa-mobile-screen text-[var(--color-primary)] text-[0.8rem]"></i> Responsive
          </div>
        </div>
      </div>

      <Link
        href="#about"
        className="absolute bottom-[36px] left-[50%] -translate-x-[50%] text-[var(--color-primary)] opacity-[0.7] text-[1rem] animate-[var(--animate-bounce-soft)]"
        aria-label="Scroll down"
      >
        <i className="fa-solid fa-chevron-down"></i>
      </Link>
    </section>
  );
}
