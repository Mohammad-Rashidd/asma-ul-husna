import { Link } from "react-router";

import { Heart, ArrowLeft } from "lucide-react";

import Navbar from "../components/layout/Navbar";

import NameCard from "../features/names/components/NameCard";

import { useFavorites } from "../features/names/context/FavoritesContext";

import { useNames } from "../features/names/context/NamesContext";

import usePageMetadata from "../hooks/usePageMetadata";

function Favourites() {
  const { favoriteIds, clearFavorites } = useFavorites();

  const { names, isLoading, error, refetch } = useNames();

  // SEO metadata

  usePageMetadata({
    title: "My Favourite Names | Asma ul Husna",
    description:
      "View and manage your favourite names from the 99 beautiful names of Allah.",
    noIndex: true,
  });

  // Get favourite names from MongoDB data

  const favoriteNames = names.filter((name) => favoriteIds.includes(name.id));

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-cream-50 px-5 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          {/* Back Navigation */}

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-brand-900 transition-colors hover:text-gold-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to Home
          </Link>

          {/* Heading */}

          <div className="mx-auto mt-12 max-w-2xl text-center">
            <Heart
              size={35}
              aria-hidden="true"
              className="mx-auto text-gold-600"
            />

            <h1 className="mt-5 text-3xl font-bold text-brand-900 sm:text-4xl">
              My Favourites
            </h1>

            <p className="mt-4 text-base leading-8 text-ink-900/65">
              Your collection of favourite names of Allah.
            </p>

            {!isLoading && !error && (
              <p
                aria-live="polite"
                className="mt-3 text-sm font-medium text-gold-600"
              >
                {favoriteNames.length} Favourite
                {favoriteNames.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>

          {/* Loading State */}

          {isLoading ? (
            <div className="mt-16 text-center">
              <p
                role="status"
                aria-live="polite"
                className="font-medium text-brand-900"
              >
                Loading your favourites...
              </p>
            </div>
          ) : error ? (
            /* API Error */

            <div
              role="alert"
              className="mx-auto mt-16 max-w-lg rounded-2xl border border-red-200 bg-white px-6 py-12 text-center shadow-sm"
            >
              <h2 className="text-xl font-bold text-brand-900">
                Unable to Load Favourites
              </h2>

              <p className="mt-3 text-sm text-ink-900/60">{error}</p>

              <button
                type="button"
                onClick={() => void refetch()}
                className="mt-6 rounded-full bg-brand-900 px-7 py-3 text-sm font-semibold text-white hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600"
              >
                Try Again
              </button>
            </div>
          ) : favoriteNames.length > 0 ? (
            <>
              {/* Clear All */}

              <div className="mt-10 flex justify-end">
                <button
                  type="button"
                  onClick={clearFavorites}
                  className="rounded-sm text-sm font-semibold text-red-600 transition-colors hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
                >
                  Clear All
                </button>
              </div>

              {/* Favourite Grid */}

              <section
                aria-label="Favourite names"
                dir="rtl"
                className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4"
              >
                {favoriteNames.map((name) => (
                  <NameCard key={name.id} name={name} />
                ))}
              </section>
            </>
          ) : (
            /* Empty State */

            <div className="mx-auto mt-16 max-w-lg rounded-2xl border border-brand-900/10 bg-white px-6 py-14 text-center shadow-sm">
              <Heart
                size={42}
                aria-hidden="true"
                className="mx-auto text-gold-600/60"
              />

              <h2 className="mt-5 text-xl font-bold text-brand-900">
                No Favourites Yet
              </h2>

              <p className="mt-3 text-sm leading-7 text-ink-900/60">
                You haven't saved any names yet. Explore the 99 beautiful names
                and add your favourites using the heart button.
              </p>

              <Link
                to="/#names"
                className="mt-7 inline-flex rounded-full bg-brand-900 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600"
              >
                Explore Names
              </Link>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

export default Favourites;
