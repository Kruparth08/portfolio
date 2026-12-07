"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN_URL || "";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || "";
const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!formData.name.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setStatus("loading");

    try {
      if (FORMSPREE_ENDPOINT) {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          setStatus("success");
          setFormData({ name: "", email: "", subject: "", message: "" });
        } else {
          setStatus("error");
          setErrorMessage("Failed to send message. Please try again or reach out directly.");
        }
      } else {
        const mailtoUrl = `mailto:${CONTACT_EMAIL || "kruparth@example.com"}?subject=${encodeURIComponent(
          `[Portfolio] ${formData.subject}`
        )}&body=${encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
        )}`;
        window.location.href = mailtoUrl;
        setStatus("success");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong while sending your message. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#292929] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-semibold tracking-[0.25em] text-[#FF8C59] uppercase">
            05 / Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-2 text-sm text-[#A3A3A3]">
            Have an internship opportunity, a project to discuss, or simply want to connect?
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Info */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-lg border border-[#292929] bg-[#171717] p-6 space-y-6">
              <div>
                <h3 className="text-base font-semibold text-[#F5F5F5]">
                  Contact Information
                </h3>
                <p className="mt-1 text-xs text-[#A3A3A3]">
                  Reach out via any of the channels below.
                </p>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#000000] text-[#FF8C59]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#A3A3A3] block">Location</span>
                    <span className="font-medium text-[#F5F5F5]">
                      Ahmedabad, Gujarat, India
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#000000] text-[#FF8C59]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#A3A3A3] block">Email</span>
                    {CONTACT_EMAIL ? (
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="font-medium text-[#F5F5F5] hover:text-[#FF8C59] transition-colors"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    ) : (
                      <span className="text-xs text-[#A3A3A3]">
                        [Email address pending — add NEXT_PUBLIC_CONTACT_EMAIL]
                      </span>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#000000] text-[#FF8C59]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#A3A3A3] block">Phone</span>
                    {CONTACT_PHONE ? (
                      <a
                        href={`tel:${CONTACT_PHONE.replace(/\s+/g, "")}`}
                        className="font-medium text-[#F5F5F5] hover:text-[#FF8C59] transition-colors"
                      >
                        {CONTACT_PHONE}
                      </a>
                    ) : (
                      <span className="text-xs text-[#A3A3A3]">
                        [Phone number pending — add NEXT_PUBLIC_CONTACT_PHONE]
                      </span>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#000000] text-[#FF8C59]">
                    <GithubIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#A3A3A3] block">GitHub</span>
                    <a
                      href="https://github.com/Kruparth08"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#F5F5F5] hover:text-[#FF8C59] transition-colors"
                    >
                      github.com/Kruparth08
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#000000] text-[#FF8C59]">
                    <LinkedinIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#A3A3A3] block">LinkedIn</span>
                    {LINKEDIN_URL ? (
                      <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#F5F5F5] hover:text-[#FF8C59] transition-colors"
                      >
                        LinkedIn Profile
                      </a>
                    ) : (
                      <span className="text-xs text-[#A3A3A3]">
                        [LinkedIn URL pending — add NEXT_PUBLIC_LINKEDIN_URL]
                      </span>
                    )}
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="rounded-lg border border-[#292929] bg-[#171717] p-6 sm:p-8">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <CheckCircle2 className="h-12 w-12 text-[#FF8C59]" />
                  <h3 className="mt-4 text-lg font-semibold text-[#F5F5F5]">
                    Message Sent Successfully
                  </h3>
                  <p className="mt-2 text-sm text-[#A3A3A3]">
                    Thank you for reaching out! I will respond as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-md bg-[#FF8C59] px-5 py-2 text-xs font-semibold text-[#000000] hover:bg-[#ff9c70]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-medium text-[#F5F5F5]"
                      >
                        Your Name <span className="text-[#FF8C59]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="mt-1.5 w-full rounded-md border border-[#292929] bg-[#000000] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A3A3A3]/50 focus:border-[#FF8C59] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-[#F5F5F5]"
                      >
                        Your Email <span className="text-[#FF8C59]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="mt-1.5 w-full rounded-md border border-[#292929] bg-[#000000] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A3A3A3]/50 focus:border-[#FF8C59] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-medium text-[#F5F5F5]"
                    >
                      Subject <span className="text-[#FF8C59]">*</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Internship Opportunity / Project Inquiry"
                      className="mt-1.5 w-full rounded-md border border-[#292929] bg-[#000000] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A3A3A3]/50 focus:border-[#FF8C59] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-[#F5F5F5]"
                    >
                      Message <span className="text-[#FF8C59]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hi Kruparth, I'd like to discuss..."
                      className="mt-1.5 w-full rounded-md border border-[#292929] bg-[#000000] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A3A3A3]/50 focus:border-[#FF8C59] focus:outline-none resize-none"
                    />
                  </div>

                  {errorMessage && (
                    <p className="text-xs text-[#FF8C59]" role="alert">
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#FF8C59] px-6 py-3 text-sm font-semibold text-[#000000] transition-colors hover:bg-[#ff9c70] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
