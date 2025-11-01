import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser, loginUser } from '../services/auth';

export default function Auth() {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await loginUser(email, password);
      } else {
        await registerUser(email, password, displayName || undefined);
      }
      navigate('/');
    } catch (err) {
      console.error('Auth error', err);
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card mx-auto" style={{maxWidth:500}}>
      <div className="card-body">
        <h5 className="card-title">{mode === 'login' ? 'Sign in' : 'Create account'}</h5>
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input className="form-control" value={email} onChange={e => setEmail(e.target.value)} type="email" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input className="form-control" value={password} onChange={e => setPassword(e.target.value)} type="password" required />
          </div>

          {mode === 'register' && (
            <div className="mb-3">
              <label className="form-label">Display name</label>
              <input className="form-control" value={displayName} onChange={e => setDisplayName(e.target.value)} />
            </div>
          )}

          <div className="d-flex justify-content-between align-items-center">
            <div>
              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? 'Please wait...' : (mode === 'login' ? 'Sign in' : 'Create account')}
              </button>
            </div>
            <div>
              <button type="button" className="btn btn-link" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
                {mode === 'login' ? 'Need an account?' : 'Have an account?'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
