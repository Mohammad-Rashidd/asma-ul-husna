import { Routes, Route } from "react-router";

import Home from "./pages/Home";
import NameDetails from "./pages/NameDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/names/:id" element={<NameDetails />} />

      <Route
        path="*"
        element={<h1 className="p-10 text-center">Page not found</h1>}
      />
    </Routes>
  );
}

export default App;
