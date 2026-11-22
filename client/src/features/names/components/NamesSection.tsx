import { useMemo, useState } from "react";

import { Play, Search } from "lucide-react";

import { names } from "../data/names";

import NameCard from "./NameCard";

import NameSearch from "./NameSearch";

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
  const [query, setQuery] = useState("");

  const { playAll, isPlaying, playbackMode } = useAudioPlayer();

  // Filter names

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
  }, [query]);

  const isPlaylistPlaying = isPlaying && playbackMode === "playlist";

  return (
    <section
      id="names"
      className="scroll-mt-24 border-y border-brand-900/10 bg-sage-100 px-5 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">
            Explore and Reflect
          </p>

          <h2 className="mt-5 text-3xl font-bold text-brand-900 sm:text-4xl">
            The 99 Beautiful Names
          </h2>

          <p className="mt-4 text-base leading-8 text-ink-900/65">
            Discover the beautiful names of Allah, learn their meanings and
            reflect upon their significance.
          </p>

          {/* Play All Button */}

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => void playAll()}
              className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-brand-800 hover:shadow-md"
            >
              <Play size={17} fill="currentColor" />

              {isPlaylistPlaying ? "Playing All Names" : "Listen to All Names"}
            </button>
          </div>
        </div>

        {/* Search */}

        <NameSearch query={query} onQueryChange={setQuery} />

        {/* Search Results Count */}

        <div
          className="mt-6 text-center text-sm text-ink-900/60"
          aria-live="polite"
        >
          {query.trim()
            ? `${filteredNames.length} result${filteredNames.length !== 1 ? "s" : ""} found`
            : `${names.length} Beautiful Names`}
        </div>

        {/* Names Grid */}

        {filteredNames.length > 0 ? (
          <div
            dir="rtl"
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4"
          >
            {filteredNames.map((name) => (
              <NameCard key={name.id} name={name} />
            ))}
          </div>
        ) : (
          /* No Results */

          <div className="mx-auto mt-14 max-w-lg rounded-2xl border border-brand-900/10 bg-white px-6 py-12 text-center shadow-sm">
            <Search size={35} className="mx-auto text-gold-600/70" />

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
              className="mt-6 rounded-full bg-brand-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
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
