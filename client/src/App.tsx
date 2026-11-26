import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";

import { ThemeProvider } from "./context/ThemeContext";
import { NamesProvider } from "./features/names/context/NamesContext";
import { AudioPlayerProvider } from "./features/names/context/AudioPlayerContext";
import { FavoritesProvider } from "./features/names/context/FavoritesContext";

import AudioPlayerBar from "./components/ui/AudioPlayerBar";

const Home = lazy(() => import("./pages/Home"));
const NameDetails = lazy(() => import("./pages/NameDetails"));
const Favourites = lazy(() => import("./pages/Favourites"));

function PageLoader() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-cream-50 dark:bg-[#10231c]"
      role="status"
      aria-label="Loading page"
    >
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-brand-900 border-t-transparent"
        aria-hidden="true"
      />

      <span className="sr-only">Loading page...</span>
    </div>
  );
}

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream-50 px-5 text-center dark:bg-[#10231c]">
      <h1 className="text-4xl font-bold text-brand-900 dark:text-white">404</h1>

      <p className="mt-3 text-lg text-ink-900 dark:text-white">
        Page not found
      </p>

      <a
        href="/"
        className="mt-6 rounded-full bg-brand-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600"
      >
        Return Home
      </a>
    </main>
  );
}

function App() {
  return (
    <ThemeProvider>
      <NamesProvider>
        <AudioPlayerProvider>
          <FavoritesProvider>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/names/:id" element={<NameDetails />} />

                <Route path="/favourites" element={<Favourites />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>

            {/* Global Audio Player */}
            <AudioPlayerBar />
          </FavoritesProvider>
        </AudioPlayerProvider>
      </NamesProvider>
    </ThemeProvider>
  );
}

export default App;
