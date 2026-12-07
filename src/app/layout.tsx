import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kruparth.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kruparth | Full-Stack Developer Portfolio",
  description:
    "Explore the portfolio of Kruparth, a Full-Stack Developer working with React, Next.js, Node.js, Express, MongoDB and Python. View projects, technical skills and development work.",
  keywords: [
    "Kruparth",
    "Full-Stack Developer",
    "React Developer",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "Python",
    "FastAPI",
    "Web Developer Portfolio",
    "Ahmedabad",
  ],
  authors: [{ name: "Kruparth", url: "https://github.com/Kruparth08" }],
  creator: "Kruparth",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Kruparth | Full-Stack Developer Portfolio",
    description:
      "Explore the portfolio of Kruparth, a Full-Stack Developer working with React, Next.js, Node.js, Express, MongoDB and Python.",
    siteName: "Kruparth Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kruparth | Full-Stack Developer Portfolio",
    description:
      "Full-Stack Developer building practical web applications with React, Node.js, Express, MongoDB, and Python.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kruparth",
    jobTitle: "Full-Stack Developer",
    url: siteUrl,
    sameAs: ["https://github.com/Kruparth08"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Som-Lalit Institute of Computer Application",
    },
    knowsAbout: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Python",
      "FastAPI",
      "Web Application Security",
    ],
  };

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#000000] text-[#F5F5F5] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
