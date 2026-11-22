import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { names } from "../features/names/data/names";
import Navbar from "../components/layout/Navbar";

function NameDetails() {
  const { id } = useParams();

  const nameId = Number(id);

  const currentIndex = names.findIndex((name) => name.id === nameId);

  const name = names[currentIndex];

  // Handle invalid name IDs

  if (!name) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-cream-50 px-6">
        <h1 className="text-3xl font-bold text-brand-900">Name Not Found</h1>

        <Link
          to="/"
          className="mt-6 rounded-full bg-brand-900 px-7 py-3 text-white"
        >
          Return Home
        </Link>
      </main>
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
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-900 transition-colors hover:text-gold-600"
          >
            <ArrowLeft size={18} />
            Back to All Names
          </Link>

          {/* Name Details Card */}

          <section className="mt-10 rounded-3xl border border-brand-900/10 bg-white px-6 py-14 text-center shadow-sm sm:px-12">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">
              Name {String(name.id).padStart(2, "0")} of 99
            </p>

            {/* Arabic Name */}

            <h1
              className="arabic mt-10 text-6xl leading-relaxed text-brand-900 sm:text-8xl"
              dir="rtl"
              lang="ar"
            >
              {name.arabic}
            </h1>

            {/* Transliteration */}

            <h2 className="mt-10 text-3xl font-bold text-ink-900 sm:text-4xl">
              {name.transliteration}
            </h2>

            {/* Meaning */}

            <div className="mx-auto mt-8 max-w-xl border-t border-brand-900/10 pt-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-gold-600">
                Meaning
              </p>

              <p className="mt-4 text-xl leading-relaxed text-ink-900/80">
                {name.meaning}
              </p>
            </div>
          </section>

          {/* Previous and Next Navigation */}

          <div className="mt-8 flex items-center justify-between gap-4">
            {previousName ? (
              <Link
                to={`/names/${previousName.id}`}
                className="flex items-center gap-2 rounded-xl border border-brand-900/10 bg-white px-4 py-4 text-sm font-medium text-brand-900 transition-colors hover:bg-cream-100 sm:px-6"
              >
                <ArrowLeft size={18} />

                <span>
                  Previous
                  <span className="hidden sm:block">
                    {previousName.transliteration}
                  </span>
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextName ? (
              <Link
                to={`/names/${nextName.id}`}
                className="flex items-center gap-2 rounded-xl border border-brand-900/10 bg-white px-4 py-4 text-sm font-medium text-brand-900 transition-colors hover:bg-cream-100 sm:px-6"
              >
                <span className="text-right">
                  Next
                  <span className="hidden sm:block">
                    {nextName.transliteration}
                  </span>
                </span>

                <ArrowRight size={18} />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export default NameDetails;
