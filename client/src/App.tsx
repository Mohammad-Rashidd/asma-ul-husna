import { Routes, Route } from "react-router";

import Home from "./pages/Home";
import NameDetails from "./pages/NameDetails";

import { AudioPlayerProvider } from "./features/names/context/AudioPlayerContext";

import AudioPlayerBar from "./components/ui/AudioPlayerBar";

function App() {
  return (
    <AudioPlayerProvider>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/names/:id" element={<NameDetails />} />

        <Route
          path="*"
          element={<h1 className="p-10 text-center">Page not found</h1>}
        />
      </Routes>

      <AudioPlayerBar />
    </AudioPlayerProvider>
  );
}

export default App;
