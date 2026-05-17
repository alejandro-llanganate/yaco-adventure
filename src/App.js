import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import ServiceDetail from './pages/ServiceDetail';
import Error from './pages/Error';

export default function App() {
  return (
    <div className="app-root">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/servicios/:slug" element={<ServiceDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/error" element={<Error />} />
        <Route path="*" element={<Navigate to="/error" replace />} />
        {/* Rutas antiguas del template */}
        <Route path="/packages" element={<Navigate to="/services" replace />} />
        <Route path="/destination" element={<Navigate to="/services" replace />} />
        <Route path="/booking" element={<Navigate to="/contact" replace />} />
        <Route path="/team" element={<Navigate to="/about" replace />} />
        <Route path="/testimonial" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}
