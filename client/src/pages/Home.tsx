import Navbar from "../components/layout/Navbar";
import NamesSection from "../features/names/components/NamesSection";
import AboutSection from "../components/sections/AboutSection";
import Footer from "../components/layout/Footer";
import DailyNameSection from "../components/sections/DailyNameSection";
import usePageMetadata from "../hooks/usePageMetadata";

function Home() {
  usePageMetadata({
    title: "Asma ul Husna – 99 Beautiful Names of Allah",
    description:
      "Explore the 99 beautiful names of Allah with Arabic text, English meanings, transliteration, audio pronunciation and daily reflections.",
    path: "/",
  });

  return (
    <>
      <Navbar />

      <main id="home" className="w-full">
        {/* Hero Section */}
        <section
          aria-labelledby="hero-title"
          className="flex min-h-[calc(100svh-76px)] items-center justify-center bg-cream-50 px-5 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto w-full min-w-0 max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">
              Asma Ul Husna
            </p>

            {/* Arabic Heading */}
            <h1
              id="hero-title"
              lang="ar"
              dir="rtl"
              className="arabic mt-6 text-4xl leading-[1.8] text-brand-900 sm:text-6xl md:text-7xl lg:text-8xl"
            >
              أَسْمَاءُ اللَّهِ الْحُسْنَى
            </h1>

            {/* English Heading */}
            <h2 className="mx-auto mt-6 max-w-3xl text-2xl font-bold leading-tight tracking-tight text-ink-900 sm:text-3xl md:text-4xl">
              The 99 Beautiful Names of Allah
            </h2>

            {/* Description */}
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink-900/70 sm:text-lg">
              Explore the beautiful names of Allah, understand their meanings
              and listen to their pronunciation.
            </p>

            {/* CTA Button */}
            <a
              href="#names"
              className="mt-9 inline-flex items-center justify-center rounded-full bg-brand-900 px-9 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600"
            >
              Explore the Names
            </a>
          </div>
        </section>

        {/* 99 Names Section */}
        <NamesSection />

        {/* Daily Name */}
        <DailyNameSection />

        {/* About */}
        <AboutSection />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Home;
