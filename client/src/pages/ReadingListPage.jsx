import { useState } from 'react';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import { useReadingList } from '../context/ReadingListContext.jsx';
import { apiRequest } from '../api.js';

export default function ReadingListPage() {
  const { books, removeBook, clearList } = useReadingList();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const isSignedIn = Boolean(localStorage.getItem('accessToken'));

  async function submitBorrowRequest() {
    setIsSubmitting(true);
    setMessage('');
    setError('');
    try {
      const result = await apiRequest('/borrow-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
        body: JSON.stringify({ bookIds: books.map((book) => book.id) }),
      });
      const count = Array.isArray(result) ? result.length : books.length;
      setMessage(`Borrow request submitted for ${count} ${count === 1 ? 'book' : 'books'}.`);
    } catch (requestError) {
      setError(requestError.message || 'Could not submit your borrow request.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="reading-main">
        <p className="eyebrow"><span className="eyebrow-line" /> YOUR SAVED SHELF</p>
        <h1>Reading <em>list.</em></h1>
        <p className="reading-intro">Keep the books you want to come back to all in one place.</p>
        {books.length === 0 ? (
          <section className="state-panel empty-panel">
            <span className="state-icon"><Bookmark size={22} /></span>
            <h3>Your list is waiting for a first book</h3>
            <p>Visit the catalogue and save a title that catches your eye.</p>
            <Link className="button button-dark" to="/">Browse the catalogue <ArrowRight size={16} /></Link>
          </section>
        ) : (
          <>
            <div className="reading-list-heading">
              <span>{books.length} {books.length === 1 ? 'book' : 'books'} saved</span>
              <button type="button" className="text-button" onClick={clearList}>Clear list <Trash2 size={14} /></button>
            </div>
            {message && <p className="form-success" role="status">{message}</p>}
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="reading-list-grid">
              {books.map((book) => (
                <article className="reading-item" key={book.id}>
                  <div className="reading-item-copy">
                    <p className="book-genre">{book.isbn}</p>
                    <h2>{book.title}</h2>
                    <p>by {book.author}</p>
                  </div>
                  <div className="reading-item-actions">
                    <Link className="details-link" to={`/books/${book.id}`}>Details <ArrowRight size={14} /></Link>
                    <button type="button" className="icon-button" aria-label={`Remove ${book.title}`} onClick={() => removeBook(book.id)}><Trash2 size={16} /></button>
                  </div>
                </article>
              ))}
            </div>
            <div className="reading-actions">
              {isSignedIn ? (
                <button type="button" className="button button-dark" onClick={submitBorrowRequest} disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting…' : 'Request these books'} <ArrowRight size={16} />
                </button>
              ) : (
                <Link className="button button-dark" to="/login">Sign in to request these books <ArrowRight size={16} /></Link>
              )}
              <Link className="button button-light reading-booking-link" to="/space-booking">Book a reading space <ArrowRight size={16} /></Link>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
