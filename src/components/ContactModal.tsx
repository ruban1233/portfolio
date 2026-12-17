"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail, Phone, Send, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SocialIcon } from "./SocialIcon";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async (text: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.assign(
      `mailto:${portfolioConfig.contact.emailAddress}?subject=${subject}&body=${body}`
    );
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030609]/88 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#76222D] bg-[#080E15] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4 border-b border-[#164659]/50 pb-3.5">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF3045]">
              Direct Collaboration Channel
            </span>
            <h2
              id="contact-modal-title"
              className="mt-1 text-2xl font-bold text-[#F5F7FA]"
            >
              Let’s Build Something{" "}
              <span className="text-[#FF172C]">Together</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact modal"
            className="flex h-8 w-8 items-center justify-center rounded border border-[#164659] text-[#B9C7D3] transition-colors hover:border-[#FF172C] hover:text-[#F5F7FA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Direct Email & Phone Channels */}
        <div className="mb-4 space-y-2.5">
          <div className="flex items-center justify-between gap-3 rounded-lg border border-[#164659] bg-[#071B29]/70 px-3.5 py-2.5">
            <a
              href={`mailto:${portfolioConfig.contact.emailAddress}`}
              className="flex min-w-0 items-center gap-2.5 text-sm text-[#F5F7FA] hover:text-[#39D8FF]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#00B9ED]" />
              <span className="truncate font-mono text-xs sm:text-sm">
                {portfolioConfig.contact.emailAddress}
              </span>
            </a>
            <button
              type="button"
              onClick={() =>
                handleCopy(portfolioConfig.contact.emailAddress, "email")
              }
              className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#164659] bg-[#080E15] px-2.5 py-1 font-mono text-xs text-[#B9C7D3] transition-colors hover:border-[#39D8FF] hover:text-[#F5F7FA]"
            >
              {copiedField === "email" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#39D8FF]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-lg border border-[#164659] bg-[#071B29]/70 px-3.5 py-2.5">
            <a
              href={portfolioConfig.contact.phoneHref}
              className="flex items-center gap-2.5 text-sm text-[#F5F7FA] hover:text-[#39D8FF]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#00B9ED]" />
              <span className="font-mono text-xs sm:text-sm">
                {portfolioConfig.contact.phoneDisplay}
              </span>
            </a>
            <button
              type="button"
              onClick={() => handleCopy("6379275416", "phone")}
              className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#164659] bg-[#080E15] px-2.5 py-1 font-mono text-xs text-[#B9C7D3] transition-colors hover:border-[#39D8FF] hover:text-[#F5F7FA]"
            >
              {copiedField === "phone" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#39D8FF]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Connected Profiles */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {portfolioConfig.contact.socialLinks
              .filter((s) => s.id !== "email" && s.href)
              .map((s) => (
                <a
                  key={s.id}
                  href={s.href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#76222D]/70 bg-[#030609]/80 px-3 py-1.5 font-mono text-xs text-[#B9C7D3] transition-colors hover:border-[#FF3045] hover:text-[#F5F7FA]"
                >
                  <SocialIcon id={s.id} className="h-3.5 w-3.5" />
                  <span>{s.displayValue}</span>
                </a>
              ))}
            <a
              href={portfolioConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#76222D]/70 bg-[#030609]/80 px-3 py-1.5 font-mono text-xs text-[#B9C7D3] transition-colors hover:border-[#FF3045] hover:text-[#F5F7FA]"
            >
              <span className="text-[#FF3045]">IG</span>
              <span>{portfolioConfig.contact.instagramHandle}</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1 block text-xs font-medium text-[#B9C7D3]"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Mercer"
              className="w-full rounded-md border border-[#164659] bg-[#030609] px-3.5 py-2 text-sm text-[#F5F7FA] placeholder:text-[#8293A1]/60 focus:border-[#00B9ED] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1 block text-xs font-medium text-[#B9C7D3]"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full rounded-md border border-[#164659] bg-[#030609] px-3.5 py-2 text-sm text-[#F5F7FA] placeholder:text-[#8293A1]/60 focus:border-[#00B9ED] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1 block text-xs font-medium text-[#B9C7D3]"
            >
              Project Brief
            </label>
            <textarea
              id="contact-message"
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about what we're building..."
              className="w-full rounded-md border border-[#164659] bg-[#030609] px-3.5 py-2 text-sm text-[#F5F7FA] placeholder:text-[#8293A1]/60 focus:border-[#00B9ED] focus:outline-none"
            />
          </div>

          {submitted && (
            <p className="rounded-md border border-[#164659] bg-[#071B29] px-3 py-2 font-mono text-xs text-[#39D8FF]">
              Mail draft opened for {portfolioConfig.contact.emailAddress}.
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#164659] px-4 py-2 text-sm font-medium text-[#B9C7D3] transition-colors hover:text-[#F5F7FA]"
            >
              Close
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-[#FF172C] px-5 py-2 text-sm font-semibold text-[#F5F7FA] shadow-[0_0_20px_rgba(255,23,44,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#FF3045]"
            >
              <span>Send Message</span>
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
