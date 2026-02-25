import React from 'react';
import { BrowserRouter, Routes,Route} from 'react-router-dom';
import Home from './views/home';
import About from './views/about';
import Contact from './views/contact';
import Portfolio from './views/portfolio';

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
