"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    // Theme init
    const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);

    // Scroll handlers
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Active section
      const sections = document.querySelectorAll("section[id]");
      const offset = 132; // nav height + padding
      let current = "";
      sections.forEach((sec) => {
        if (sec.offsetTop <= window.scrollY + offset) {
          current = sec.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
  };

  const navLinks = [
    { href: "#about", icon: "fa-user", label: "About" },
    { href: "#skills", icon: "fa-code", label: "Skills" },
    { href: "#projects", icon: "fa-diagram-project", label: "Projects" },
    { href: "#contact", icon: "fa-envelope", label: "Contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? "backdrop-blur-[14px] shadow-[0_1px_0_var(--color-border-main)]" : "bg-transparent"
        }`}
        style={{
          backgroundColor: scrolled
            ? theme === "light"
              ? "rgba(240,245,255,0.9)"
              : "rgba(6,13,31,0.9)"
            : undefined,
        }}
        id="navbar"
      >
        <div className="mx-auto w-full max-w-[1160px] px-[clamp(20px,5vw,60px)] py-[18px] flex items-center justify-between gap-6">
          <Link
            href="#hero"
            className="font-display text-[1.2rem] font-bold tracking-[-0.02em] text-[var(--color-text-main)] transition-colors duration-200 hover:text-[var(--color-primary)]"
            aria-label="Mahmoud home"
          >
            <span className="text-[var(--color-primary)]">&lt;</span>M
            <span className="text-[var(--color-primary)]">/&gt;</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-[6px] font-display text-[0.82rem] font-semibold tracking-[0.05em] uppercase transition-colors duration-200 hover:text-[var(--color-text-main)] group ${
                  activeSection === link.href.substring(1)
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-text-muted)]"
                }`}
              >
                <i className={`fa-solid ${link.icon} text-[0.75rem]`}></i> {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--color-primary)] rounded-[2px] transition-all duration-250 ease-out group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-[10px]">
            <button
              onClick={toggleTheme}
              className="w-[38px] h-[38px] rounded-lg border-[1.5px] border-[var(--color-border-main)] flex items-center justify-center text-[0.95rem] text-[var(--color-text-muted)] transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:border-[var(--color-primary)] hover:bg-[var(--color-glow)] hover:text-[var(--color-primary)] hover:scale-110"
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              <i className={`fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}`}></i>
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex md:hidden flex-col justify-center gap-[5px] w-[38px] h-[38px] p-[8px_6px] rounded-lg border-[1.5px] border-[var(--color-border-main)] transition-colors duration-200 hover:border-[var(--color-primary)]"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <span className={`block h-[2px] bg-[var(--color-text-main)] rounded-[2px] transition-all duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}></span>
              <span className={`block h-[2px] bg-[var(--color-text-main)] rounded-[2px] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}></span>
              <span className={`block h-[2px] bg-[var(--color-text-main)] rounded-[2px] transition-all duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}></span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <nav
          className={`flex-col p-[12px_clamp(20px,5vw,60px)] bg-[var(--color-surface)] border-t border-[var(--color-border-main)] gap-[2px] md:hidden ${
            menuOpen ? "flex" : "hidden"
          }`}
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-[10px] font-display font-semibold text-[0.82rem] uppercase tracking-[0.08em] py-[10px] border-b border-[var(--color-border-main)] last:border-b-0 transition-all duration-200 hover:text-[var(--color-primary)] hover:pl-2 ${
                activeSection === link.href.substring(1) ? "text-[var(--color-primary)]" : "text-[var(--color-text-muted)]"
              }`}
            >
              <i className={`fa-solid ${link.icon} text-[0.78rem]`}></i> {link.label}
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
}
