import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api.js';
import Navbar from '../components/Navbar.jsx';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const { mergeGuestList } = useReadingList();

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const result = await apiRequest('/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      localStorage.setItem('accessToken', result.accessToken);
      mergeGuestList(result.user.id);
      navigate('/', { replace: true });
    } catch (requestError) {
      setError(requestError.message || 'We couldn’t create your account. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="app-shell"><Navbar /><main className="auth-main"><section className="auth-card"><div className="auth-emblem"><BookOpen size={24} /></div><p className="eyebrow">JOIN THE LIBRARY</p><h1>Make room for<br /><em>good stories.</em></h1><p className="auth-intro">Create an account to save books and book a space for your next reading session.</p><form onSubmit={submit} className="auth-form"><label>Your name<input required minLength={2} autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label><label>Email address<input required type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label><label>Password<input required type="password" minLength={8} autoComplete="new-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /><small>Use at least 8 characters.</small></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark" disabled={busy}>{busy ? 'Creating account…' : 'Create account'} <ArrowRight size={16} /></button></form><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></section></main></div>;
}
