import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './views/Home';
import About from './views/About';
import Contact from './Contact';
import Portfolio from './views/Portfolio';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/lettalk/contact" element={<Contact />} />
        <Route path="/portfolio" element={<Portfolio />} />
        
        
      </Routes>
    </BrowserRouter>
  );
}
