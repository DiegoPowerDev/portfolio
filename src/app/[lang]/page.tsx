import { notFound } from "next/navigation";
import EmberParticles from "@/components/animations/animation-particles";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PersonalData from "@/components/PersonalData";
import Proyects from "@/components/Proyects";
import Skills from "@/components/Skills";
import FeaturedProduct from "@/components/FeaturedProduct";
import { getDictionary, isLocale } from "@/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Header lang={lang} t={t.nav} />
      <main className="flex w-full flex-col items-center gap-24 px-4 py-12 md:gap-32">
        <EmberParticles />
        <PersonalData t={t.about} />
        <Experience t={t.experience} />
        <FeaturedProduct t={t.featured} />
        <Proyects t={t.projects} />
        <Skills t={t.skills} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
    </>
  );
}
