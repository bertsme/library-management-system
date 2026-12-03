import { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, CalendarDays, Hash, Library } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../api.js';
import Navbar from '../components/Navbar.jsx';
import { useReadingList } from '../context/ReadingListContext.jsx';

const coverStyles = ['cover-olive', 'cover-coral', 'cover-blue', 'cover-plum', 'cover-gold'];

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [genreName, setGenreName] = useState('');
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const { books: readingList, addBook, removeBook } = useReadingList();
  const isSaved = readingList.some((item) => item.id === book?.id);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    Promise.all([
      apiRequest(`/books/${encodeURIComponent(id)}`, { signal: controller.signal }),
      apiRequest('/genres', { signal: controller.signal }),
    ])
      .then(([bookResult, genres]) => {
        setBook(bookResult);
        setGenreName(genres.find((genre) => genre.id === bookResult.genreId)?.name || 'Library collection');
        setStatus('success');
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return;
        setError(requestError.message || 'We could not load this book.');
        setStatus('error');
      });
    return () => controller.abort();
  }, [id]);

  const coverIndex = book ? book.title.length % coverStyles.length : 0;

  return (
    <div className="app-shell detail-shell">
      <Navbar />
      <main className="detail-main">
        <Link className="back-link" to="/"><ArrowLeft size={16} /> Back to the catalogue</Link>
        {status === 'loading' && <div className="detail-loading" aria-live="polite"><div className="skeleton-cover" /><div><div className="skeleton-line short" /><div className="skeleton-line" /><div className="skeleton-line" /></div></div>}
        {status === 'error' && <div className="state-panel error-panel" role="alert"><span className="state-icon"><BookOpen size={22} /></span><h3>We couldn’t find that book.</h3><p>{error}</p><Link className="button button-dark" to="/">Return to the shelves</Link></div>}
        {status === 'success' && book && (
          <article className="detail-layout">
            <div className={`detail-cover book-cover ${coverStyles[coverIndex]}`}>
              <span className="cover-topline"><BookOpen size={16} /> BOOKROOM EDITION</span>
              <span className="cover-monogram">{book.title.split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase()}</span>
              <span className="cover-title">{book.title}</span>
              <span className="cover-author">{book.author}</span>
              <span className="cover-bottomline">{genreName}</span>
            </div>
            <div className="detail-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> BOOK DETAILS</p>
              <p className="detail-genre">{genreName}</p>
              <h1>{book.title}</h1>
              <p className="detail-author">by {book.author}</p>
              <p className="detail-description">{book.description || 'A new story is waiting to be discovered. Visit your local library to find out more about this title.'}</p>
              <div className="detail-facts">
                <div><Hash size={16} /><span><small>ISBN</small>{book.isbn}</span></div>
                <div><Library size={16} /><span><small>Copies in library</small>{book.totalCopies}</span></div>
                <div><CalendarDays size={16} /><span><small>Published</small>{book.publishedAt ? new Date(book.publishedAt).getFullYear() : 'Not listed'}</span></div>
              </div>
              <p className={`detail-stock ${Number(book.totalCopies) > 0 ? 'available' : 'unavailable'}`}><span />{Number(book.totalCopies) > 0 ? `${book.totalCopies} ${book.totalCopies === 1 ? 'copy' : 'copies'} listed in the catalogue` : 'No copy count recorded'}</p>
              <div className="detail-actions">
                <button className="button button-dark" type="button" onClick={() => isSaved ? removeBook(book.id) : addBook(book)}>{isSaved ? 'Remove from reading list' : 'Add to reading list'}</button>
                <Link className="button button-light" to="/">Keep browsing <ArrowLeft size={16} /></Link>
              </div>
            </div>
          </article>
        )}
      </main>
      <footer className="site-footer"><Link className="brand footer-brand" to="/"><span className="brand-mark"><span>br</span></span><span>bookroom<span className="brand-period">.</span></span></Link><p>A shared shelf for stories worth keeping.</p><span className="footer-credit">MADE FOR READERS, EVERYWHERE</span></footer>
    </div>
  );
}
