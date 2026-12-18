"use client";

import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
} from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/ui/magnetic";
import { siteConfig } from "@/config/site";

interface FieldErrors {
  name?: string[];
  email?: string[];
  subject?: string[];
  message?: string[];
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const startedAtRef = useRef<number | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setStatusMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website,
          startedAt: startedAtRef.current ?? undefined,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatusMessage({
          type: "error",
          text:
            data.error ||
            "Unable to deliver message right now. Please email rashidnarikkodan20@gmail.com directly.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text: data.message || "Message delivered. Thank you for reaching out.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      startedAtRef.current = Date.now();
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending message. Please try again or email directly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full px-6 pt-24 pb-16 sm:px-10 sm:pt-32 sm:pb-24 lg:px-14 lg:pr-24 xl:px-20 xl:pr-28"
    >
      <div className="grid gap-16 lg:grid-cols-12">
        {/* Left: Oversized Closing Statement & Direct Channels */}
        <div className="lg:col-span-6">
          <p className="mb-4 text-xs tracking-[0.22em] text-[#3b82f6] uppercase">
            07 — Closing &amp; Contact
          </p>

          <h2
            data-cursor="editorial"
            className="font-display text-4xl leading-[0.98] font-semibold tracking-[-0.035em] text-[#f5f6fa] sm:text-6xl lg:text-[4.25rem]"
          >
            Let&apos;s build something{" "}
            <span className="font-serif font-normal italic text-[#c4c9d4]">
              enduring
            </span>
            .
          </h2>

          <p className="mt-6 max-w-md text-base leading-[1.7] text-[#a1a7b3] sm:text-[17px]">
            Open to full-stack software engineering roles, backend architecture
            challenges, and building resilient web systems.
          </p>

          {/* Direct Email & Copy Interaction */}
          <div className="mt-10 space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="editorial-link font-serif text-2xl italic text-[#f5f6fa] sm:text-3xl"
              >
                <span>{siteConfig.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copiedEmail ? "Email copied" : `Copy ${siteConfig.email} to clipboard`}
                title={copiedEmail ? "Copied" : "Copy email"}
                className="inline-flex items-center text-[#8b92a1] transition-colors hover:text-[#f5f6fa]"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-[#10b981]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-[#3b82f6]" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#a1a7b3] sm:text-base">
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className="editorial-link hover:text-[#f5f6fa]"
              >
                <span>{siteConfig.phone}</span>
              </a>
              <span>·</span>
              <span>{siteConfig.location}</span>
            </div>
          </div>
        </div>

        {/* Right: Clean Hairline Editorial Contact Form */}
        <div className="lg:col-span-6">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm text-[#8b92a1]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full border-b border-white/[0.14] bg-transparent py-2.5 text-base text-[#f5f6fa] placeholder-[#4b5160] transition-colors focus:border-[#3b82f6] focus:outline-none"
                />
                {fieldErrors.name?.[0] ? (
                  <p className="mt-1.5 text-xs text-[#f87171]">
                    {fieldErrors.name[0]}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm text-[#8b92a1]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-2 w-full border-b border-white/[0.14] bg-transparent py-2.5 text-base text-[#f5f6fa] placeholder-[#4b5160] transition-colors focus:border-[#3b82f6] focus:outline-none"
                />
                {fieldErrors.email?.[0] ? (
                  <p className="mt-1.5 text-xs text-[#f87171]">
                    {fieldErrors.email[0]}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm text-[#8b92a1]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Engineering role, architecture review, or project inquiry"
                className="mt-2 w-full border-b border-white/[0.14] bg-transparent py-2.5 text-base text-[#f5f6fa] placeholder-[#4b5160] transition-colors focus:border-[#3b82f6] focus:outline-none"
              />
              {fieldErrors.subject?.[0] ? (
                <p className="mt-1.5 text-xs text-[#f87171]">
                  {fieldErrors.subject[0]}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm text-[#8b92a1]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share context about your team, system, or timeline..."
                className="mt-2 w-full resize-none border-b border-white/[0.14] bg-transparent py-2.5 text-base text-[#f5f6fa] placeholder-[#4b5160] transition-colors focus:border-[#3b82f6] focus:outline-none"
              />
              {fieldErrors.message?.[0] ? (
                <p className="mt-1.5 text-xs text-[#f87171]">
                  {fieldErrors.message[0]}
                </p>
              ) : null}
            </div>

            {statusMessage ? (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-2.5 py-2 text-xs ${
                  statusMessage.type === "success"
                    ? "text-[#6ee7b7]"
                    : "text-[#fca5a5]"
                }`}
              >
                {statusMessage.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ef4444]" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            ) : null}

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm text-[#8b92a1]">
                
              </span>

              <Magnetic strength={0.18}>
                <button
                  type="submit"
                  disabled={submitting}
                  className="editorial-link text-base font-medium text-[#f5f6fa] disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#3b82f6]" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowUpRight className="h-4 w-4 text-[#3b82f6]" aria-hidden="true" />
                    </>
                  )}
                </button>
              </Magnetic>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
