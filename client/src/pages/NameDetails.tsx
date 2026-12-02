import { Link, useParams } from "react-router";

import { ArrowLeft, ArrowRight } from "lucide-react";

import Navbar from "../components/layout/Navbar";

import NameAudioButton from "../features/names/components/NameAudioButton";

import FavoriteButton from "../features/names/components/FavoriteButton";

import { useNames } from "../features/names/context/NamesContext";

import usePageMetadata from "../hooks/usePageMetadata";

function NameDetails() {
  const { id } = useParams();

  const { names, isLoading, error, refetch } = useNames();

  const nameId = Number(id);

  const currentIndex = names.findIndex((name) => name.id === nameId);

  const name = names[currentIndex];

  // Dynamic SEO metadata

  usePageMetadata({
    title: name
      ? `${name.transliteration} – ${name.meaning} | Asma ul Husna`
      : "Name Details | Asma ul Husna",

    description: name
      ? `Discover ${name.transliteration}, one of the 99 beautiful names of Allah. Meaning: ${name.meaning}. Listen to its pronunciation and learn more.`
      : "Explore the 99 beautiful names of Allah.",

    path: `/names/${nameId}`,

    noIndex:
      !isLoading && (Boolean(error) || !Number.isInteger(nameId) || !name),
  });

  // Loading state

  if (isLoading) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen items-center justify-center bg-cream-50">
          <p
            role="status"
            aria-live="polite"
            className="font-medium text-brand-900"
          >
            Loading name details...
          </p>
        </main>
      </>
    );
  }

  // API error state

  if (error) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen flex-col items-center justify-center bg-cream-50 px-6">
          <h1 className="text-2xl font-bold text-brand-900">
            Unable to Load Name
          </h1>

          <p role="alert" className="mt-4 text-center text-sm text-ink-900/60">
            {error}
          </p>

          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-6 rounded-full bg-brand-900 px-7 py-3 text-sm font-semibold text-white hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600"
          >
            Try Again
          </button>
        </main>
      </>
    );
  }

  // Invalid ID or name not found

  if (!Number.isInteger(nameId) || !name) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen flex-col items-center justify-center bg-cream-50 px-6">
          <h1 className="text-3xl font-bold text-brand-900">Name Not Found</h1>

          <Link
            to="/#names"
            className="mt-6 rounded-full bg-brand-900 px-7 py-3 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600"
          >
            Return to Names
          </Link>
        </main>
      </>
    );
  }

  const previousName = names[currentIndex - 1];

  const nextName = names[currentIndex + 1];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-cream-50 px-5 py-16 sm:px-6">
        <div className="mx-auto max-w-4xl">
          {/* Back Navigation */}

          <Link
            to="/#names"
            aria-label="Back to all 99 names"
            className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-brand-900 transition-colors hover:text-gold-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to All Names
          </Link>

          {/* Name Details Card */}

          <section
            aria-labelledby="name-title"
            className="mt-10 rounded-3xl border border-brand-900/10 bg-white px-6 py-14 text-center shadow-sm sm:px-12"
          >
            {/* Number */}

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">
              Name {String(name.id).padStart(2, "0")} of 99
            </p>

            {/* Arabic Name */}

            <h1
              id="name-title"
              className="arabic mt-10 text-6xl leading-relaxed text-brand-900 sm:text-8xl"
              dir="rtl"
              lang="ar"
            >
              {name.arabic}
            </h1>

            {/* English Name */}

            <h2 className="mt-10 text-3xl font-bold text-ink-900 sm:text-4xl">
              {name.transliteration}
            </h2>

            {/* Audio and Favourite Buttons */}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <NameAudioButton name={name} variant="large" />

              <FavoriteButton nameId={name.id} variant="large" />
            </div>

            {/* Meaning */}

            <div className="mx-auto mt-10 max-w-xl border-t border-brand-900/10 pt-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-gold-600">
                Meaning
              </p>

              <p className="mt-4 text-xl leading-relaxed text-ink-900/80">
                {name.meaning}
              </p>

              {name.description && (
                <p className="mt-5 text-base leading-8 text-ink-900/65">
                  {name.description}
                </p>
              )}
            </div>
          </section>

          {/* Previous and Next Navigation */}

          <nav
            aria-label="Name navigation"
            className="mx-auto mt-7 flex max-w-3xl items-center justify-between gap-3"
          >
            {/* Previous */}

            {previousName ? (
              <Link
                to={`/names/${previousName.id}`}
                aria-label={`Previous name: ${previousName.transliteration}`}
                className="group inline-flex max-w-[48%] min-w-0 items-center gap-2 rounded-xl border border-brand-900/15 bg-white px-3 py-2.5 shadow-sm transition-all hover:border-gold-600/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600 sm:px-4"
              >
                <div
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sage-100 text-gold-600 transition-colors group-hover:bg-brand-900 group-hover:text-white"
                >
                  <ArrowLeft size={16} />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-ink-900/50">
                    Previous
                  </p>

                  <p className="mt-0.5 truncate text-sm font-semibold text-brand-900 transition-colors group-hover:text-gold-600">
                    {previousName.transliteration}
                  </p>
                </div>
              </Link>
            ) : (
              <div aria-hidden="true" />
            )}

            {/* Next */}

            {nextName ? (
              <Link
                to={`/names/${nextName.id}`}
                aria-label={`Next name: ${nextName.transliteration}`}
                className="group inline-flex max-w-[48%] min-w-0 items-center justify-end gap-2 rounded-xl border border-brand-900/15 bg-white px-3 py-2.5 text-right shadow-sm transition-all hover:border-gold-600/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600 sm:px-4"
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-ink-900/50">
                    Next
                  </p>

                  <p className="mt-0.5 truncate text-sm font-semibold text-brand-900 transition-colors group-hover:text-gold-600">
                    {nextName.transliteration}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sage-100 text-gold-600 transition-colors group-hover:bg-brand-900 group-hover:text-white"
                >
                  <ArrowRight size={16} />
                </div>
              </Link>
            ) : (
              <div aria-hidden="true" />
            )}
          </nav>
        </div>
      </main>
    </>
  );
}

export default NameDetails;
