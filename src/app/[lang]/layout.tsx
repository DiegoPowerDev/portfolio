import type { Metadata } from "next";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "react-hot-toast";
import { Inter } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import Backdrop from "@/components/Backdrop";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales, localePath } from "@/i18n";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const SITE_URL = "https://www.diego-torres.dev";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).meta;
  const path = localePath(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    applicationName: "Diego Torres Portfolio",
    description: t.description,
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
      ...(lang === "es" ? ["Desarrollador Full Stack", "Desarrollador React", "Programador web Perú"] : []),
    ],
    authors: [{ name: "Diego Torres", url: SITE_URL }],
    creator: "Diego Torres",
    alternates: {
      canonical: path,
      languages: { en: "/", es: "/es", "x-default": "/" },
      types: {
        "text/plain": [{ url: "/llms.txt", title: "LLM information" }],
      },
    },
    openGraph: {
      title: t.ogTitle,
      description: t.ogDescription,
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      siteName: "Diego Torres",
      locale: t.ogLocale,
      alternateLocale: lang === "es" ? ["en_US"] : ["es_PE"],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t.ogTitle,
      description: t.twitterDescription,
    },
    verification: {
      google: "abSLIjYehY7UNNtTck9OZ0lKx9FvXoWr4XvLnOBVs1M",
    },
  };
}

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
        "Firebase",
        "OAuth",
        "Social Media APIs",
        "AI integration",
        "SaaS",
        "Gemini API",
        "Claude Code",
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
      inLanguage: ["en", "es"],
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${inter.variable} ${GeistMono.variable}`}>
      <body className="antialiased w-full overflow-x-hidden flex flex-col bg-[#0a0807] text-white">
        <Backdrop />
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
