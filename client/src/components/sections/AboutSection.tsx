import { BookOpen, Headphones, Heart, ArrowRight } from "lucide-react";

import { Link } from "react-router";

const features = [
  {
    icon: BookOpen,
    title: "Discover the Names",
    description:
      "Explore the 99 beautiful names of Allah with their Arabic spellings and English transliterations.",
  },
  {
    icon: Heart,
    title: "Understand Their Meanings",
    description:
      "Learn the English meanings of the names and reflect upon their significance.",
  },
  {
    icon: Headphones,
    title: "Listen and Reflect",
    description:
      "Listen to individual name pronunciations and explore the complete recitation.",
  },
];

function AboutSection() {
  const focusClasses =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600";

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-cream-50 px-5 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">
            About This Website
          </p>

          <h2
            id="about-heading"
            className="mt-5 text-3xl font-bold leading-tight text-brand-900 sm:text-4xl"
          >
            A Journey Through the Beautiful Names of Allah
          </h2>

          <p className="mt-6 text-base leading-8 text-ink-900/70 sm:text-lg">
            Asma ul Husna is a place to explore the beautiful names of Allah,
            discover their meanings and listen to their pronunciation. Our aim
            is to make learning and reflecting upon these names simple and
            accessible.
          </p>
        </div>

        {/* Feature Cards */}

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group rounded-2xl border border-brand-900/10 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-600/40 hover:shadow-lg"
              >
                {/* Icon */}

                <div
                  aria-hidden="true"
                  className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-sage-100 text-brand-900 transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white"
                >
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                {/* Number */}

                <p
                  aria-hidden="true"
                  className="mt-6 text-xs font-semibold tracking-widest text-gold-600"
                >
                  0{index + 1}
                </p>

                {/* Title */}

                <h3 className="mt-3 text-xl font-bold text-brand-900">
                  {feature.title}
                </h3>

                {/* Description */}

                <p className="mt-4 text-sm leading-7 text-ink-900/65">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Closing Message */}

        <div className="mt-16 rounded-3xl bg-brand-900 px-6 py-12 text-center sm:px-12 sm:py-16">
          <p
            className="arabic text-4xl leading-relaxed text-white sm:text-5xl"
            lang="ar"
            dir="rtl"
          >
            وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَى
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
            "And to Allah belong the best names, so invoke Him by them."
          </p>

          <p className="mt-3 text-sm text-gold-500">Surah Al-A'raf · 7:180</p>

          <Link
            to="/#names"
            className={`mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-900 transition-all duration-300 hover:-translate-y-1 hover:bg-cream-100 ${focusClasses}`}
          >
            Explore the 99 Names
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
