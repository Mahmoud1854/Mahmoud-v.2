"use client";

import { useState } from "react";
import useReveal from "../hooks/useReveal";

export default function Contact() {
  useReveal();

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [statusMessage, setStatusMessage] = useState("");

  const isEmpty = (v) => v.trim() === "";
  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  const validateName = () => {
    if (isEmpty(formData.name)) {
      setErrors((prev) => ({ ...prev, name: "Please enter your name." }));
      return false;
    }
    if (formData.name.trim().length < 2) {
      setErrors((prev) => ({ ...prev, name: "Name must be at least 2 characters." }));
      return false;
    }
    setErrors((prev) => ({ ...prev, name: "" }));
    return true;
  };

  const validateEmail = () => {
    if (isEmpty(formData.email)) {
      setErrors((prev) => ({ ...prev, email: "Please enter your email address." }));
      return false;
    }
    if (!isValidEmail(formData.email)) {
      setErrors((prev) => ({ ...prev, email: "Please enter a valid email." }));
      return false;
    }
    setErrors((prev) => ({ ...prev, email: "" }));
    return true;
  };

  const validateMessage = () => {
    if (isEmpty(formData.message)) {
      setErrors((prev) => ({ ...prev, message: "Please enter your message." }));
      return false;
    }
    if (formData.message.trim().length < 10) {
      setErrors((prev) => ({ ...prev, message: "Message must be at least 10 characters." }));
      return false;
    }
    setErrors((prev) => ({ ...prev, message: "" }));
    return true;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleBlur = (e) => {
    if (e.target.name === "name") validateName();
    if (e.target.name === "email") validateEmail();
    if (e.target.name === "message") validateMessage();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMsgValid = validateMessage();

    if (!(isNameValid && isEmailValid && isMsgValid)) return;

    setStatus("loading");

    const action = "https://formspree.io/f/xwvwrkqy";

    try {
      const response = await fetch(action, {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        setStatusMessage("Message sent! I'll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        const json = await response.json();
        const errMsg = json.errors ? json.errors.map((err) => err.message).join(", ") : "Something went wrong. Please try again.";
        setStatus("error");
        setStatusMessage(errMsg);
      }
    } catch (err) {
      setStatus("error");
      setStatusMessage("Network error. Please check your connection.");
    }
  };

  return (
    <section id="contact" className="relative py-[clamp(80px,10vw,140px)] bg-[var(--color-bg)]">
      <div className="mx-auto w-full max-w-[1160px] px-[clamp(20px,5vw,60px)]">
        
        <div className="reveal-init inline-flex items-center gap-[10px] font-display text-[0.72rem] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)] mb-[1.5rem] after:content-[''] after:block after:w-[36px] after:h-[1px] after:bg-[var(--color-primary)] after:opacity-[0.5]">
          <span className="text-[0.62rem] opacity-[0.45] font-normal">04</span> Get In Touch
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-[clamp(40px,6vw,90px)] items-start">
          
          <div className="reveal-init flex flex-col md:text-left text-center">
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--color-text-main)] mb-[2.5rem]">
              Let&apos;s build<br /><em className="not-italic text-[var(--color-primary)]">something great.</em>
            </h2>
            <p className="text-[var(--color-text-muted)] text-[0.98rem] leading-[1.7] max-w-[400px] md:mx-0 mx-auto -mt-[0.8rem] mb-[2rem]">
              Have a project in mind or just want to say hi? Drop me a message and I&apos;ll get back to you within 24 hours.
            </p>

            <div className="flex flex-col gap-[18px] md:items-start items-center">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-[14px] text-center md:text-left group">
                <div className="w-[44px] h-[44px] rounded-[12px] bg-[rgba(59,130,246,0.1)] border border-[var(--color-border-main)] flex items-center justify-center text-[1rem] text-[var(--color-primary)] shrink-0 transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:bg-[rgba(59,130,246,0.2)] group-hover:scale-[1.08]">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="flex flex-col gap-[3px] pt-[2px]">
                  <span className="font-display text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">Email</span>
                  <a href="mailto:mahmoud14mansour28@gmail.com" className="text-[0.93rem] font-medium text-[var(--color-text-main)] break-all transition-colors duration-200 hover:text-[var(--color-primary)]">
                    mahmoud14mansour28@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-[14px] text-center md:text-left group">
                <div className="w-[44px] h-[44px] rounded-[12px] bg-[rgba(59,130,246,0.1)] border border-[var(--color-border-main)] flex items-center justify-center text-[1rem] text-[var(--color-primary)] shrink-0 transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:bg-[rgba(59,130,246,0.2)] group-hover:scale-[1.08]">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div className="flex flex-col gap-[3px] pt-[2px]">
                  <span className="font-display text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">Location</span>
                  <span className="text-[0.93rem] font-medium text-[var(--color-text-main)] break-all transition-colors duration-200">
                    Cairo, Egypt
                  </span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-[14px] text-center md:text-left group">
                <div className="w-[44px] h-[44px] rounded-[12px] bg-[rgba(59,130,246,0.1)] border border-[var(--color-border-main)] flex items-center justify-center text-[1rem] text-[var(--color-primary)] shrink-0 transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:bg-[rgba(59,130,246,0.2)] group-hover:scale-[1.08]">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div className="flex flex-col gap-[3px] pt-[2px]">
                  <span className="font-display text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">Phone</span>
                  <a href="tel:+201094386404" className="text-[0.93rem] font-medium text-[var(--color-text-main)] break-all transition-colors duration-200 hover:text-[var(--color-primary)]">
                    01094386404
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal-init bg-[var(--color-surface)] border border-[var(--color-border-main)] rounded-[20px] p-[clamp(22px,4vw,38px)]">
            <form className="flex flex-col gap-[18px]" onSubmit={handleSubmit} noValidate>
              
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="name" className="font-display text-[0.75rem] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)] flex items-center gap-[7px]">
                  <i className="fa-solid fa-user text-[0.72rem]"></i> Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                  className={`bg-[var(--color-bg)] border-[1.5px] border-[var(--color-border-main)] rounded-[10px] py-[12px] px-[15px] font-body text-[0.93rem] text-[var(--color-text-main)] transition-all duration-250 w-full placeholder:text-[var(--color-text-muted)] placeholder:opacity-[0.45] ${errors.name ? 'invalid' : ''}`}
                />
                <span className="text-[0.76rem] text-[#F87171] min-h-[1em]">{errors.name}</span>
              </div>

              <div className="flex flex-col gap-[6px]">
                <label htmlFor="email" className="font-display text-[0.75rem] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)] flex items-center gap-[7px]">
                  <i className="fa-solid fa-envelope text-[0.72rem]"></i> Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="your@email.com"
                  autoComplete="email"
                  required
                  className={`bg-[var(--color-bg)] border-[1.5px] border-[var(--color-border-main)] rounded-[10px] py-[12px] px-[15px] font-body text-[0.93rem] text-[var(--color-text-main)] transition-all duration-250 w-full placeholder:text-[var(--color-text-muted)] placeholder:opacity-[0.45] ${errors.email ? 'invalid' : ''}`}
                />
                <span className="text-[0.76rem] text-[#F87171] min-h-[1em]">{errors.email}</span>
              </div>

              <div className="flex flex-col gap-[6px]">
                <label htmlFor="message" className="font-display text-[0.75rem] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)] flex items-center gap-[7px]">
                  <i className="fa-solid fa-comment-dots text-[0.72rem]"></i> Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tell me about your project..."
                  rows="5"
                  required
                  className={`bg-[var(--color-bg)] border-[1.5px] border-[var(--color-border-main)] rounded-[10px] py-[12px] px-[15px] font-body text-[0.93rem] text-[var(--color-text-main)] transition-all duration-250 w-full resize-y placeholder:text-[var(--color-text-muted)] placeholder:opacity-[0.45] ${errors.message ? 'invalid' : ''}`}
                ></textarea>
                <span className="text-[0.76rem] text-[#F87171] min-h-[1em]">{errors.message}</span>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-[8px] py-[13px] px-[26px] rounded-lg font-display text-[0.88rem] font-semibold tracking-[0.02em] transition-all duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] bg-[var(--color-primary)] text-white shadow-[0_4px_20px_var(--color-glow)] hover:-translate-y-[2px] hover:bg-[var(--color-accent)] hover:shadow-[0_8px_32px_var(--color-glow)] active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                <span>{status === "loading" ? "Sending…" : "Send Message"}</span>
                <i className={`fa-solid ${status === "loading" ? "fa-spinner fa-spin" : "fa-paper-plane"} text-[0.82rem]`}></i>
              </button>

              {status === "success" && (
                <div className="flex justify-center items-center gap-[8px] bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.3)] rounded-[10px] py-[13px] px-[16px] text-[0.88rem] text-[var(--color-accent)] text-center animate-[fadeIn_0.4s_var(--ease)]">
                  <i className="fa-solid fa-circle-check"></i> {statusMessage}
                </div>
              )}
              {status === "error" && (
                <div className="flex justify-center items-center gap-[8px] bg-[rgba(248,113,113,0.1)] border border-[rgba(248,113,113,0.3)] rounded-[10px] py-[13px] px-[16px] text-[0.88rem] text-[#F87171] text-center animate-[fadeIn_0.4s_var(--ease)]">
                  <i className="fa-solid fa-circle-exclamation"></i> {statusMessage}
                </div>
              )}
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
