import { Routes, Route } from "react-router";

import { lazy, Suspense } from "react";

const Home = lazy(() => import("./pages/Home"));
const NameDetails = lazy(() => import("./pages/NameDetails"));
const Favourites = lazy(() => import("./pages/Favourites"));

import { AudioPlayerProvider } from "./features/names/context/AudioPlayerContext";

import { FavoritesProvider } from "./features/names/context/FavoritesContext";

import AudioPlayerBar from "./components/ui/AudioPlayerBar";

import { NamesProvider } from "./features/names/context/NamesContext";

import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <NamesProvider>
        <AudioPlayerProvider>
          <FavoritesProvider>
            <Suspense
              fallback={
                <div className="flex min-h-screen items-center justify-center bg-cream-50">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-900 border-t-transparent" />
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/names/:id" element={<NameDetails />} />

                <Route path="/favourites" element={<Favourites />} />

                <Route
                  path="*"
                  element={<h1 className="p-10 text-center">Page not found</h1>}
                />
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
