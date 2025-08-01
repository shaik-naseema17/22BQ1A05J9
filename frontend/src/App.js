import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ShortenerPage from "./pages/ShortenerPage";
import RedirectHandler from "./pages/RedirectHandler";
import StatisticsPage from "./pages/StatisticsPage";

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<ShortenerPage />} />
      <Route path="/stats" element={<StatisticsPage />} />
      <Route path="/:code" element={<RedirectHandler />} />
    </Routes>
  </Router>
);

export default App;
