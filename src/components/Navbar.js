import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { onAuthStateChange, logoutUser, getCurrentUser } from '../services/auth';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // subscribe to auth changes
    const unsubscribe = onAuthStateChange((u) => setUser(u));
    // initialize
    setUser(getCurrentUser());
    return unsubscribe;
  }, []);

  async function handleLogout() {
    try {
      await logoutUser();
      navigate('/');
    } catch (err) {
      console.error('Logout failed', err);
    }
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">MovieFinder</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/movies">Browse Movies</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/my-reviews">My Reviews</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/profile">Profile</Link></li>
            {user ? (
              <li className="nav-item dropdown">
                <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  {user.displayName || user.email}
                </span>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><Link className="dropdown-item" to="/profile">Account</Link></li>
                  <li><button className="dropdown-item" onClick={handleLogout}>Sign out</button></li>
                </ul>
              </li>
            ) : (
              <li className="nav-item"><Link className="nav-link" to="/auth">Login</Link></li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
