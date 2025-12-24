import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./screens/Home";
import { EventPlanning } from "./screens/EventPlanning";
import { Blog } from "./screens/Blog";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eventplanning" element={<EventPlanning />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </Router>
  </StrictMode>,
);
