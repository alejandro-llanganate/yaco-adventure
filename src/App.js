import React from 'react';
import { Routes, Route, Navigate, Outlet, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import ServiceDetail from './pages/ServiceDetail';
import Error from './pages/Error';
import AdminLogin from './pages/admin/AdminLogin';
import AdminEditor from './pages/admin/AdminEditor';
import { useApp } from './context/AppContext';
import './admin/admin.css';

function PublicShell() {
  const { adminSession } = useApp();
  return (
    <div className="app-root">
      {adminSession ? (
        <div className="admin-livebar">
          <span>Sesión de administrador. Lo que edites queda en la caché de este navegador.</span>
          <Link to="/admin">Abrir editor</Link>
        </div>
      ) : null}
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicShell />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/servicios/:slug" element={<ServiceDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/error" element={<Error />} />
        <Route path="/packages" element={<Navigate to="/services" replace />} />
        <Route path="/destination" element={<Navigate to="/services" replace />} />
        <Route path="/booking" element={<Navigate to="/contact" replace />} />
        <Route path="/team" element={<Navigate to="/about" replace />} />
        <Route path="/testimonial" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/error" replace />} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminEditor />} />
    </Routes>
  );
}
