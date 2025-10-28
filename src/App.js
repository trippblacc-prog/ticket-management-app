import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import AuthLogin from './pages/AuthLogin';
import AuthSignup from './pages/AuthSignup';
import Dashboard from './pages/Dashboard';
import Tickets from './pages/Tickets';
import Header from './components/Header';
import Footer from './components/Footer';
import { getSession } from './lib/auth';

function Protected({ children }) {
  if (!getSession()) return <Navigate to="/auth/login" replace />;
  return children;
}

export default function App() {
  return (
    <div className="container">
      <Header />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth/login" element={<AuthLogin />} />
        <Route path="/auth/signup" element={<AuthSignup />} />
        <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
        <Route path="/tickets" element={<Protected><Tickets /></Protected>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Footer />
    </div>
  );
}
