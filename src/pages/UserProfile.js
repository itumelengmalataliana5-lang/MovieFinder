import React, { useState, useEffect } from 'react';
import { getCurrentUser, updateUserProfile } from '../services/auth';

export default function UserProfile(){
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setDisplayName(user.displayName || '');
      setEmail(user.email || '');
    }
  }, []);

  async function save(e) {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateUserProfile(displayName, null);
      setMessage('Profile updated');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Failed to update profile', err);
      setMessage('Failed to update profile');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="user-profile">
      <h3>User Profile</h3>
      <p className="text-muted">Update your profile information below.</p>

      <form onSubmit={save} className="card p-3" style={{maxWidth: '480px'}}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input className="form-control" value={email} disabled />
        </div>
        <div className="mb-3">
          <label className="form-label">Display name</label>
          <input className="form-control" value={displayName} onChange={e => setDisplayName(e.target.value)} />
        </div>
        <div className="text-end">
          <button className="btn btn-primary" type="submit" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>
        {message && <div className="mt-3 alert alert-info py-2">{message}</div>}
      </form>
    </div>
  );
}
