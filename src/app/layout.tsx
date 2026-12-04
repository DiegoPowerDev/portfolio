import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "react-hot-toast";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

const SITE_URL = "https://www.diego-torres.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Diego Torres | Full Stack Developer (React & Next.js)",
  applicationName: "Diego Torres Portfolio",
  description:
    "Full Stack Developer focused on React, Next.js and TypeScript. Founder of Trendly Studio, open to remote roles. Experienced in performance and SEO.",
  keywords: [
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Node.js",
    "WordPress Developer",
    "Remote Full Stack Developer",
    "Web Performance",
    "Core Web Vitals",
    "Diego Torres",
  ],
  authors: [{ name: "Diego Torres", url: SITE_URL }],
  creator: "Diego Torres",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": [{ url: "/llms.txt", title: "LLM information" }],
    },
  },
  openGraph: {
    title: "Diego Torres | Full Stack Developer",
    description:
      "React & Next.js developer. Founder of Trendly Studio. Experience delivering performant, SEO-optimized web apps for US and LATAM clients. Open to remote roles.",
    url: SITE_URL,
    siteName: "Diego Torres",
    images: [
      {
        url: "/logo.webp",
        width: 1200,
        height: 630,
        alt: "Diego Torres - Full Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Diego Torres | Full Stack Developer",
    description:
      "React & Next.js developer. Founder of Trendly Studio. Open to remote roles.",
    images: ["/logo.webp"],
  },
  verification: {
    google: "abSLIjYehY7UNNtTck9OZ0lKx9FvXoWr4XvLnOBVs1M",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Diego Torres",
      url: SITE_URL,
      jobTitle: "Full Stack Developer",
      description:
        "Full Stack Developer focused on React and Next.js. Founder of Trendly Studio.",
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Laravel",
        "WordPress",
        "Web Performance",
        "SEO",
      ],
      worksFor: {
        "@type": "Organization",
        name: "Trendly Studio",
        url: "https://trendly.studio",
      },
      sameAs: [
        "https://github.com/DiegoPowerDev",
        "https://www.linkedin.com/in/diego-torres-developer",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Diego Torres Portfolio",
      alternateName: ["Diego Torres Dev", "DiegoTorresDev"],
      url: SITE_URL,
      inLanguage: "en",
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased w-full overflow-x-hidden flex flex-col bg-[#0b120e] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
