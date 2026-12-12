"use client";

import { FormEvent, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Loader2,
  Mail,
  Send,
  User,
  X,
} from "lucide-react";
import { PORTFOLIO_INFO } from "@/data/portfolio";
import SocialLinks from "./SocialLinks";

interface ToastState {
  type: "success" | "error";
  message: string;
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = (nextToast: ToastState) => {
    setToast(nextToast);
    setTimeout(() => {
      setToast((current) =>
        current?.message === nextToast.message ? null : current
      );
    }, 5000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("access_key", PORTFOLIO_INFO.web3formsKey);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("subject", subject || "Portfolio Contact");
      formData.append("message", message);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        const senderName = name || "Guest";
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        showToast({
          type: "success",
          message: `Thank you, ${senderName}! Your message has been sent successfully.`,
        });
      } else {
        showToast({
          type: "error",
          message:
            data.message || "Error submitting the form. Please try again.",
        });
      }
    } catch {
      showToast({
        type: "error",
        message: "Network error. Please check your internet connection.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-slate-50 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#1974d2]">
            Get In Touch
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Contact Me
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-brand-gradient" />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Let&apos;s Connect
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Have any questions, project ideas, or internship/collaboration
                opportunities? Reach out directly using the channels below or
                send a message through the form.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Name
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900">
                    {PORTFOLIO_INFO.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${PORTFOLIO_INFO.email}`}
                      className="block truncate text-sm sm:text-base font-semibold text-slate-900 hover:text-[#1974d2] transition"
                    >
                      {PORTFOLIO_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-[#1974d2] hover:text-[#1974d2] transition cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Social Profiles & CV Download */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Profiles &amp; Resume
              </p>
              <SocialLinks variant="light" showLabels />
              <div className="pt-2 border-t border-slate-100">
                <a
                  href={PORTFOLIO_INFO.cvUrl}
                  download
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1974d2]/30 bg-blue-50/70 px-4 py-2.5 text-sm font-semibold text-[#002868] transition hover:bg-brand-gradient hover:text-white hover:border-transparent"
                >
                  <FileDown className="h-4 w-4" />
                  Download Resume / CV (PDF)
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Send me an email
              </h3>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contactName"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Name
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#1974d2] focus:bg-white focus:ring-4 focus:ring-[#1974d2]/10"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contactEmail"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Email
                    </label>
                    <input
                      id="contactEmail"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#1974d2] focus:bg-white focus:ring-4 focus:ring-[#1974d2]/10"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contactSubject"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Subject
                  </label>
                  <input
                    id="contactSubject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What is this about?"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#1974d2] focus:bg-white focus:ring-4 focus:ring-[#1974d2]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactMessage"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Message
                  </label>
                  <textarea
                    id="contactMessage"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    required
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#1974d2] focus:bg-white focus:ring-4 focus:ring-[#1974d2]/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#002868]/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role="alert"
          className={`fixed right-5 bottom-5 z-50 flex max-w-md items-center gap-3 rounded-xl px-5 py-4 text-sm font-medium text-white shadow-2xl ${
            toast.type === "success" ? "bg-brand-gradient" : "bg-red-600"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0" />
          )}
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="rounded p-1 hover:bg-white/20 transition cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
