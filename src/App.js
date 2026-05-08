import React from "react";
import { BrowserRouter  , Routes , Route } from "react-router-dom";

// TODO 1: Import BrowserRouter, Routes, Route from react-router-dom

import Navbar from "./components/Navbar";

// TODO 2: Import all pages (Home, About, Contact)
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";

function App() {
  return (
    <div>
      {/* TODO 3: Wrap everything inside BrowserRouter */}
      <BrowserRouter>
      <Navbar />

      {/* TODO 4: Replace this with Routes */}
      {/* 
        Create routes:
        "/" → Home
        "/about" → About
        "/contact" → Contact
      */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      
      </BrowserRouter>
    </div>
  );
}

export default App;
