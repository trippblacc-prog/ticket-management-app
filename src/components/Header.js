import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getSession, logout } from '../lib/auth';

export default function Header() {
  const nav = useNavigate();
  const session = getSession();

  function handleLogout() {
    logout();
    nav('/auth/login');
  }

  return (
    <header className="header" role="banner">
      <div className="logo">
        <span aria-hidden>🎫</span> Ticketly
      </div>
      <nav className="nav" role="navigation" aria-label="Main navigation">
        <Link to="/">Home</Link>
        {session && <Link to="/dashboard">Dashboard</Link>}
        {session && <Link to="/tickets">Tickets</Link>}
        {!session && <Link to="/auth/login">Login</Link>}
        {!session && <Link to="/auth/signup">Sign up</Link>}
        {session && <button className="btn" onClick={handleLogout}>Logout</button>}
      </nav>
    </header>
  );
}
