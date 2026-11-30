import { useMemo, useState } from "react";
import { Play, Search } from "lucide-react";

import NameCard from "./NameCard";
import NameSearch from "./NameSearch";

import { useNames } from "../context/NamesContext";
import { useAudioPlayer } from "../context/AudioPlayerContext";

// Normalize text for searching
function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF]/g, "")
    .replace(/\u0640/g, "")
    .replace(/[\s-]+/g, "")
    .trim();
}

function NamesSection() {
  const { names, isLoading, error, refetch } = useNames();

  const [query, setQuery] = useState("");

  const { playAll, isPlaying, playbackMode } = useAudioPlayer();

  const filteredNames = useMemo(() => {
    const searchTerm = normalizeSearchText(query);

    if (!searchTerm) {
      return names;
    }

    return names.filter((name) => {
      return [name.arabic, name.transliteration, name.meaning].some((value) =>
        normalizeSearchText(value).includes(searchTerm),
      );
    });
  }, [query, names]);

  const isPlaylistPlaying = isPlaying && playbackMode === "playlist";

  const focusClasses =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600";

  return (
    <section
      id="names"
      aria-labelledby="names-heading"
      className="deferred-render scroll-mt-24 border-y border-brand-900/10 bg-sage-100 px-5 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">
            Explore and Reflect
          </p>

          <h2
            id="names-heading"
            className="mt-5 text-3xl font-bold text-brand-900 sm:text-4xl"
          >
            The 99 Beautiful Names
          </h2>

          <p className="mt-4 text-base leading-8 text-ink-900/65">
            Discover the beautiful names of Allah, learn their meanings and
            reflect upon their significance.
          </p>

          {/* Play All Names Button */}

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => void playAll()}
              disabled={isLoading || !!error || names.length === 0}
              aria-label={
                isPlaylistPlaying
                  ? "Full recitation is playing"
                  : "Play all available name recordings"
              }
              className={`inline-flex items-center gap-2 rounded-full bg-brand-900 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-brand-800 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 ${focusClasses}`}
            >
              <Play size={17} fill="currentColor" aria-hidden="true" />

              {isPlaylistPlaying ? "Playing All Names" : "Listen to All Names"}
            </button>
          </div>
        </div>

        {/* Search Bar */}

        <NameSearch query={query} onQueryChange={setQuery} />

        {/* Results Count */}

        {!isLoading && !error && (
          <div
            className="mt-6 text-center text-sm text-ink-900/60"
            aria-live="polite"
            aria-atomic="true"
          >
            {query.trim()
              ? `${filteredNames.length} result${filteredNames.length !== 1 ? "s" : ""} found`
              : `${names.length} Beautiful Names`}
          </div>
        )}

        {/* Loading State */}

        {isLoading ? (
          <div
            className="mt-16 flex flex-col items-center justify-center"
            role="status"
            aria-live="polite"
          >
            <div
              aria-hidden="true"
              className="size-10 animate-spin rounded-full border-4 border-brand-900/20 border-t-brand-900"
            />

            <p className="mt-5 text-sm font-medium text-brand-900">
              Loading the 99 Beautiful Names...
            </p>
          </div>
        ) : error ? (
          /* API Error State */

          <div
            className="mx-auto mt-14 max-w-lg rounded-2xl border border-red-200 bg-white px-6 py-12 text-center shadow-sm"
            role="alert"
          >
            <h3 className="text-xl font-bold text-brand-900">
              Unable to Load Names
            </h3>

            <p className="mt-3 text-sm leading-7 text-ink-900/60">{error}</p>

            <button
              type="button"
              onClick={() => void refetch()}
              className={`mt-6 rounded-full bg-brand-900 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800 ${focusClasses}`}
            >
              Try Again
            </button>
          </div>
        ) : filteredNames.length > 0 ? (
          /* Names Grid */

          <div
            dir="rtl"
            aria-label="The 99 Beautiful Names of Allah"
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4"
          >
            {filteredNames.map((name) => (
              <NameCard key={name.id} name={name} />
            ))}
          </div>
        ) : (
          /* No Results State */

          <div
            className="mx-auto mt-14 max-w-lg rounded-2xl border border-brand-900/10 bg-white px-6 py-12 text-center shadow-sm"
            role="status"
          >
            <Search
              size={36}
              aria-hidden="true"
              className="mx-auto text-gold-600/70"
            />

            <h3 className="mt-5 text-xl font-bold text-brand-900">
              No Names Found
            </h3>

            <p className="mt-3 text-sm leading-7 text-ink-900/60">
              We couldn't find any names matching your search. Try another
              Arabic name, English name or meaning.
            </p>

            <button
              type="button"
              onClick={() => setQuery("")}
              className={`mt-6 rounded-full bg-brand-900 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800 ${focusClasses}`}
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default NamesSection;
