import { useEffect, useState } from 'react';
import { CalendarDays, Clock3 } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import { apiRequest } from '../api.js';

const today = new Date().toLocaleDateString('en-CA');

export default function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([]);
  const [form, setForm] = useState({ spaceId: '', date: '', startTime: '', endTime: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/spaces', { signal: controller.signal })
      .then(setSpaces)
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setError(requestError.message || 'Could not load library spaces.');
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  async function submit(event) {
    event.preventDefault();
    setMessage('');
    setError('');
    if (form.endTime <= form.startTime) {
      setError('Choose an end time later than the start time.');
      return;
    }
    setSubmitting(true);
    try {
      const startAt = new Date(`${form.date}T${form.startTime}`).toISOString();
      const endAt = new Date(`${form.date}T${form.endTime}`).toISOString();
      const result = await apiRequest('/spaces/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
        body: JSON.stringify({ spaceId: form.spaceId, startAt, endAt }),
      });
      setMessage(`${result.space.name} is booked for ${form.date} from ${form.startTime} to ${form.endTime}.`);
      setForm({ spaceId: '', date: '', startTime: '', endTime: '' });
    } catch (requestError) {
      setError(requestError.message || 'Could not submit your booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return <div className="app-shell"><Navbar /><main className="booking-main"><section className="booking-intro"><p className="eyebrow"><span className="eyebrow-line" /> FIND YOUR QUIET CORNER</p><h1>A little space<br /><em>to get lost.</em></h1><p>Choose a room and a time that works for you. We’ll keep your reading session on your calendar.</p></section><form className="booking-card" onSubmit={submit}><div className="booking-card-heading"><span className="booking-icon"><CalendarDays size={20} /></span><div><p className="eyebrow">SPACE RESERVATION</p><h2>Plan your visit</h2></div></div><label>Choose a space<select required disabled={loading || spaces.length === 0} value={form.spaceId} onChange={(event) => setForm({ ...form, spaceId: event.target.value })}><option value="" disabled>{loading ? 'Loading spaces…' : 'Select a library space'}</option>{spaces.map((space) => <option key={space.id} value={space.id}>{space.name}</option>)}</select></label><label>Date<input required type="date" min={today} value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} /></label><div className="time-fields"><label>Start time<input required type="time" value={form.startTime} onChange={(event) => setForm({ ...form, startTime: event.target.value })} /></label><label>End time<input required type="time" min={form.startTime || undefined} value={form.endTime} onChange={(event) => setForm({ ...form, endTime: event.target.value })} /></label></div>{error && <p className="form-error" role="alert">{error}</p>}{message && <p className="booking-message" role="status"><Clock3 size={16} />{message}</p>}<button className="button button-dark" disabled={submitting || loading || spaces.length === 0}>{submitting ? 'Booking…' : 'Book this space'} <CalendarDays size={16} /></button><p className="booking-note">Your booking is attached to your signed-in library account.</p></form></main></div>;
}
