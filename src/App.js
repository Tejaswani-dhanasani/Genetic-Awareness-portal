
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Diseases from "./Diseases";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/diseases" element={<Diseases />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
