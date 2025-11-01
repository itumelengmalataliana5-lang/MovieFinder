import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-light mt-auto py-4 shadow-sm">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5 className="mb-3">MovieFinder</h5>
            <p className="text-muted">
              Discover, review, and share your favorite movies with the community.
            </p>
          </div>
          <div className="col-md-4">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link className="text-decoration-none" to="/">Home</Link></li>
              <li><Link className="text-decoration-none" to="/movies">Browse Movies</Link></li>
              <li><Link className="text-decoration-none" to="/my-reviews">My Reviews</Link></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5 className="mb-3">About</h5>
            <p className="text-muted">
              MovieFinder is your go-to platform for discovering and reviewing movies. 
              Powered by TMDB API.
            </p>
          </div>
        </div>
        <hr />
        <div className="text-center text-muted">
          <small>&copy; {new Date().getFullYear()} MovieFinder. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}