import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api.js';
import Navbar from '../components/Navbar.jsx';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { mergeGuestList } = useReadingList();

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const result = await apiRequest('/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      localStorage.setItem('accessToken', result.accessToken);
      mergeGuestList(result.user.id);
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (requestError) {
      setError(requestError.message || 'We couldn’t sign you in. Check your details and try again.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="app-shell"><Navbar /><main className="auth-main"><section className="auth-card"><div className="auth-emblem"><BookOpen size={24} /></div><p className="eyebrow">WELCOME BACK</p><h1>Pick up where<br /><em>you left off.</em></h1><p className="auth-intro">Sign in to keep your reading list close and reserve a quiet place to read.</p><form onSubmit={submit} className="auth-form"><label>Email address<input required type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label><label>Password<input required type="password" autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'} <ArrowRight size={16} /></button></form><p className="auth-switch">New to Bookroom? <Link to="/register">Create an account</Link></p></section></main></div>;
}
