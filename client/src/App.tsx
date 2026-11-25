import { Routes, Route } from "react-router";

import Home from "./pages/Home";

import NameDetails from "./pages/NameDetails";

import Favourites from "./pages/Favourites";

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
            <Routes>
              <Route path="/" element={<Home />} />

              <Route path="/names/:id" element={<NameDetails />} />

              <Route path="/favourites" element={<Favourites />} />

              <Route
                path="*"
                element={<h1 className="p-10 text-center">Page not found</h1>}
              />
            </Routes>

            {/* Global Audio Player */}

            <AudioPlayerBar />
          </FavoritesProvider>
        </AudioPlayerProvider>
      </NamesProvider>
    </ThemeProvider>
  );
}

export default App;
