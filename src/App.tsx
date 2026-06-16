import { Routes, Route } from "react-router-dom";
import Home from "./routes/Home";
import NotFound from "./routes/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* Keep this catch-all last so unknown URLs get a real 404, not a blank page. */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
