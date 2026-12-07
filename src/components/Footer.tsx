import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN_URL || "";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || "";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#292929] bg-[#000000]/95 px-4 pt-14 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Main Footer Grid */}
        <div className="grid gap-10 border-b border-[#292929] pb-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-3">
            <a
              href="#home"
              className="inline-block text-sm font-semibold tracking-[0.2em] text-[#F5F5F5] uppercase transition-colors hover:text-[#FF8C59]"
            >
              Kruparth<span className="text-[#FF8C59]">.</span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#A3A3A3]">
              Full-Stack Developer building practical web applications with React, Node.js, Express,
              MongoDB, and Python.
            </p>
          </div>

          {/* Navigation Column (Vertical One-by-One) */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF8C59] uppercase">
              Navigation
            </p>
            <nav aria-label="Footer Navigation" className="mt-4">
              <ul className="flex flex-col space-y-2.5 text-sm text-[#A3A3A3]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-block transition-colors hover:text-[#FF8C59]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Connect Column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF8C59] uppercase">
              Connect
            </p>
            <ul className="mt-4 flex flex-col space-y-3 text-sm text-[#A3A3A3]">
              <li>
                <a
                  href="https://github.com/Kruparth08"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF8C59]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>github.com/Kruparth08</span>
                </a>
              </li>

              {LINKEDIN_URL && (
                <li>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF8C59]"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </li>
              )}

              {CONTACT_EMAIL && (
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    aria-label="Email Kruparth"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF8C59]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </li>
              )}

              {CONTACT_PHONE && (
                <li>
                  <a
                    href={`tel:${CONTACT_PHONE.replace(/\s+/g, "")}`}
                    aria-label="Call Kruparth"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF8C59]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{CONTACT_PHONE}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#A3A3A3] sm:flex-row">
          <p className="tracking-wide">
            &copy; {currentYear}{" "}
            <span className="font-medium text-[#F5F5F5]">Kruparth</span>. All rights reserved.
          </p>

          <a
            href="#home"
            className="font-mono text-xs text-[#A3A3A3] transition-colors hover:text-[#FF8C59]"
          >
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
