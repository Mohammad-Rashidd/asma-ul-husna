import { useEffect, useMemo, useState } from "react";

import { Link } from "react-router";

import { ArrowRight, Sparkles } from "lucide-react";

import { useNames } from "../../features/names/context/NamesContext";

import NameAudioButton from "../../features/names/components/NameAudioButton";

import FavoriteButton from "../../features/names/components/FavoriteButton";

import { getDailyName, formatDailyDate } from "../../utils/dailyName";

function DailyNameSection() {
  const { names, isLoading, error, refetch } = useNames();

  // Keep date updated
  const [currentDate, setCurrentDate] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentDate(new Date());
    }, 60 * 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  // Get today's name from MongoDB data
  const dailyName = useMemo(
    () => getDailyName(names, currentDate),
    [names, currentDate],
  );

  const formattedDate = useMemo(
    () => formatDailyDate(currentDate),
    [currentDate],
  );

  const focusClasses =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600";

  return (
    <section
      id="daily-name"
      aria-labelledby="daily-name-heading"
      className="scroll-mt-20 bg-cream-100 px-5 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}

        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-600/25 bg-white px-4 py-2 text-gold-600 dark:bg-white">
            <Sparkles size={15} aria-hidden="true" />

            <span className="text-xs font-semibold uppercase tracking-widest">
              Daily Reflection
            </span>
          </div>

          <h2
            id="daily-name-heading"
            className="mt-6 text-3xl font-bold text-brand-900 sm:text-4xl"
          >
            Today's Beautiful Name
          </h2>

          <p className="mt-4 text-base leading-8 text-ink-900/65">
            Take a moment to discover and reflect upon one of the beautiful
            names of Allah each day.
          </p>
        </div>

        {/* Loading State */}

        {isLoading ? (
          <div className="mt-12 text-center" role="status" aria-live="polite">
            <p className="font-medium text-brand-900">
              Discovering today's name...
            </p>
          </div>
        ) : error ? (
          /* Error State */

          <div
            className="mx-auto mt-12 max-w-lg rounded-2xl bg-white px-6 py-10 text-center shadow-sm"
            role="alert"
          >
            <p className="text-sm text-ink-900/65">
              Unable to load today's name.
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              className={`mt-5 rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800 ${focusClasses}`}
            >
              Try Again
            </button>
          </div>
        ) : dailyName ? (
          /* Daily Name Card */

          <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl border border-brand-900/10 bg-white shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Arabic Name Display */}

              <div className="relative flex flex-col items-center justify-center bg-brand-900 px-6 py-16 text-center sm:px-10">
                {/* Decorative Elements */}

                <div
                  aria-hidden="true"
                  className="absolute left-6 top-6 size-16 rounded-full border border-gold-500/20"
                />

                <div
                  aria-hidden="true"
                  className="absolute bottom-6 right-6 size-20 rounded-full border border-gold-500/20"
                />

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">
                  Name of the Day
                </p>

                <h3
                  className="arabic mt-10 text-6xl leading-relaxed text-white sm:text-7xl"
                  dir="rtl"
                  lang="ar"
                  aria-label={`Arabic name: ${dailyName.arabic}`}
                >
                  {dailyName.arabic}
                </h3>

                <div
                  aria-hidden="true"
                  className="mt-8 h-px w-20 bg-gold-500/60"
                />

                <p className="mt-6 text-sm text-white/65">{formattedDate}</p>

                <p
                  className="mt-3 text-xs font-medium tracking-wider text-gold-500"
                  aria-label={`Name number ${dailyName.id} of ${names.length}`}
                >
                  {String(dailyName.id).padStart(2, "0")} / {names.length}
                </p>
              </div>

              {/* Name Information */}

              <div className="flex flex-col justify-center px-7 py-12 sm:px-12">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Discover the Name
                </p>

                <h3 className="mt-5 text-3xl font-bold text-brand-900 sm:text-4xl">
                  {dailyName.transliteration}
                </h3>

                <div className="mt-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink-900/45">
                    Meaning
                  </p>

                  <p className="mt-3 text-xl font-medium leading-relaxed text-ink-900/80">
                    {dailyName.meaning}
                  </p>
                </div>

                {/* Actions */}

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <NameAudioButton name={dailyName} variant="large" />

                  <FavoriteButton nameId={dailyName.id} />
                </div>

                {/* Details Link */}

                <Link
                  to={`/names/${dailyName.id}`}
                  aria-label={`Explore ${dailyName.transliteration} in detail`}
                  className={`group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-900 transition-colors hover:text-gold-600 ${focusClasses}`}
                >
                  Explore This Name
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Empty State */

          <div className="mt-12 text-center text-ink-900/60" role="status">
            No names are currently available.
          </div>
        )}
      </div>
    </section>
  );
}

export default DailyNameSection;
