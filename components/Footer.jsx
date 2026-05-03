"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Footer() {
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="relative bg-[var(--color-footer-bg)] mt-0">
      <div className="block leading-[0] overflow-hidden h-[60px]" aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" fill="var(--color-footer-wave)" />
        </svg>
      </div>

      <div className="pt-[56px] pb-0 px-0">
        <div className="mx-auto w-full max-w-[1160px] px-[clamp(20px,5vw,60px)]">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.6fr] gap-[36px] lg:gap-[48px] pb-[48px] border-b border-[rgba(255,255,255,0.07)]">
            
            <div className="flex flex-col gap-[16px] md:col-span-2 lg:col-span-1 lg:flex-col sm:flex-row flex-col flex-wrap lg:items-start items-start">
              <Link href="#hero" className="font-display text-[1.5rem] font-bold text-white tracking-[-0.02em] w-fit transition-opacity duration-200 hover:opacity-[0.8]" aria-label="Back to top">
                <span className="text-[var(--color-primary)]">&lt;</span>M<span className="text-[var(--color-primary)]">/&gt;</span>
              </Link>
              <p className="text-[0.88rem] text-[rgba(255,255,255,0.5)] leading-[1.7] max-w-full lg:max-w-[280px]">
                Front-End Developer based in Cairo, Egypt — crafting clean, modern web experiences with passion.
              </p>
              <div className="flex gap-[10px]">
                <a href="https://github.com/Mahmoud1854" target="_blank" rel="noopener" className="w-[38px] h-[38px] rounded-[10px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[0.9rem] text-[rgba(255,255,255,0.55)] transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] hover:-translate-y-[3px]" aria-label="GitHub">
                  <i className="fa-brands fa-github"></i>
                </a>
                <a href="https://www.linkedin.com/in/mahmoud-mohamed-b27bbb366?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener" className="w-[38px] h-[38px] rounded-[10px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[0.9rem] text-[rgba(255,255,255,0.55)] transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] hover:-translate-y-[3px]" aria-label="LinkedIn">
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>
                <a href="mailto:mahmoud14mansour28@gmail.com" className="w-[38px] h-[38px] rounded-[10px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[0.9rem] text-[rgba(255,255,255,0.55)] transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] hover:-translate-y-[3px]" aria-label="Email">
                  <i className="fa-solid fa-envelope"></i>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-0">
              <h4 className="font-display text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[rgba(255,255,255,0.35)] mb-[16px]">Navigate</h4>
              <ul className="flex flex-col gap-[2px]">
                {[{href:"#hero", icon:"fa-house", label:"Home"}, {href:"#about", icon:"fa-user", label:"About"}, {href:"#skills", icon:"fa-code", label:"Skills"}, {href:"#projects", icon:"fa-diagram-project", label:"Projects"}, {href:"#contact", icon:"fa-envelope", label:"Contact"}].map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="flex items-center gap-[9px] text-[0.88rem] text-[rgba(255,255,255,0.55)] py-[7px] transition-all duration-200 hover:text-white hover:gap-[13px] group">
                      <i className={`fa-solid ${l.icon} text-[0.75rem] text-[var(--color-primary)] opacity-[0.7] group-hover:opacity-100`}></i> {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-0">
              <h4 className="font-display text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[rgba(255,255,255,0.35)] mb-[16px]">Projects</h4>
              <ul className="flex flex-col gap-[2px]">
                {[{href:"#projects", icon:"fa-clock", label:"Prayer Time"}, {href:"#projects", icon:"fa-briefcase", label:"Portfolio v2"}, {href:"#projects", icon:"fa-mug-hot", label:"Coffee Shop"}, {href:"#projects", icon:"fa-circle-dot", label:"Tasbeeh App"}].map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="flex items-center gap-[9px] text-[0.88rem] text-[rgba(255,255,255,0.55)] py-[7px] transition-all duration-200 hover:text-white hover:gap-[13px] group">
                      <i className={`fa-solid ${l.icon} text-[0.75rem] text-[var(--color-primary)] opacity-[0.7] group-hover:opacity-100`}></i> {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-0">
              <h4 className="font-display text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[rgba(255,255,255,0.35)] mb-[16px]">Contact</h4>
              <ul className="flex flex-col gap-[14px]">
                <li className="flex items-start gap-[10px] text-[0.85rem] text-[rgba(255,255,255,0.55)]">
                  <i className="fa-solid fa-envelope text-[0.82rem] text-[var(--color-primary)] mt-[2px] shrink-0 w-[14px] text-center"></i>
                  <a href="mailto:mahmoud14mansour28@gmail.com" className="transition-colors duration-200 whitespace-nowrap hover:text-[var(--color-primary)]">
                    mahmoud14mansour28@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-[10px] text-[0.85rem] text-[rgba(255,255,255,0.55)]">
                  <i className="fa-solid fa-location-dot text-[0.82rem] text-[var(--color-primary)] mt-[2px] shrink-0 w-[14px] text-center"></i>
                  <span>Cairo, Egypt</span>
                </li>
                <li className="flex items-start gap-[10px] text-[0.85rem] text-[rgba(255,255,255,0.55)]">
                  <i className="fa-solid fa-phone text-[0.82rem] text-[var(--color-primary)] mt-[2px] shrink-0 w-[14px] text-center"></i>
                  <a href="tel:+201094386404" className="transition-colors duration-200 whitespace-nowrap hover:text-[var(--color-primary)]">
                    01094386404
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-[16px] py-[22px] pb-[28px] text-center sm:text-left">
            <p className="text-[0.82rem] text-[rgba(255,255,255,0.35)] flex items-center gap-[5px] flex-wrap justify-center sm:justify-start">
              &copy; <span>{year}</span> Mahmoud. Created with |Mahmoud|
            </p>
            <div className="flex items-center gap-[14px] justify-center flex-wrap">
              {[ {name:"HTML5", icon:"fa-html5"}, {name:"CSS3", icon:"fa-css3-alt"}, {name:"JavaScript", icon:"fa-js"}, {name:"React", icon:"fa-react"} ].map((t) => (
                <span key={t.name} className="flex items-center gap-[5px] text-[0.78rem] text-[rgba(255,255,255,0.3)] font-display font-semibold tracking-[0.04em]">
                  <i className={`fa-brands ${t.icon} text-[var(--color-primary)] opacity-[0.7]`}></i> {t.name}
                </span>
              ))}
              <Link href="#hero" className="ml-2 flex items-center gap-[6px] bg-[rgba(59,130,246,0.15)] border border-[rgba(59,130,246,0.25)] rounded-full py-[7px] pr-[14px] pl-[10px] text-[0.78rem] font-semibold text-[var(--color-accent)] font-display tracking-[0.04em] transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:bg-[var(--color-primary)] hover:text-white hover:-translate-y-[3px]" aria-label="Back to top" title="Back to top">
                <i className="fa-solid fa-chevron-up text-[0.75rem]"></i> <span>Top</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
