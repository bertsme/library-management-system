import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, RotateCw } from 'lucide-react';
import { apiRequest } from '../api.js';
import BookCard from './BookCard.jsx';

const PAGE_SIZE = 8;

function BookSkeleton() {
  return <div className="book-skeleton" aria-hidden="true"><div className="skeleton-cover" /><div className="skeleton-line short" /><div className="skeleton-line" /><div className="skeleton-line tiny" /></div>;
}

export default function BookGrid({ genres, genreId, search, page, onPageChange, sortBy }) {
  const [books, setBooks] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: PAGE_SIZE, total: 0, totalPages: 0 });
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    if (genreId) params.set('genreId', genreId);
    if (search) params.set('search', search);

    setStatus('loading');
    setError('');
    apiRequest(`/books?${params.toString()}`, { signal: controller.signal })
      .then((result) => {
        setBooks(Array.isArray(result.data) ? result.data : []);
        setPagination(result.pagination || { page, limit: PAGE_SIZE, total: result.data?.length || 0, totalPages: 1 });
        setStatus('success');
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return;
        setError(requestError.message || 'We could not load the catalogue.');
        setStatus('error');
      });

    return () => controller.abort();
  }, [genreId, search, page, retryKey]);

  const retry = useCallback(() => setRetryKey((value) => value + 1), []);
  const sortedBooks = [...books].sort((a, b) => {
    const first = String(a[sortBy] || '').toLocaleLowerCase();
    const second = String(b[sortBy] || '').toLocaleLowerCase();
    return first.localeCompare(second);
  });

  if (status === 'loading') {
    return <div className="book-grid" aria-label="Loading books" aria-busy="true">{Array.from({ length: 8 }, (_, i) => <BookSkeleton key={i} />)}</div>;
  }

  if (status === 'error') {
    return (
      <div className="state-panel error-panel" role="alert">
        <span className="state-icon"><RotateCw size={22} /></span>
        <h3>We couldn’t reach the shelves.</h3>
        <p>{error} Make sure the library API is running, then try again.</p>
        <button className="button button-dark" type="button" onClick={retry}>Try again</button>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="state-panel empty-panel">
        <span className="state-icon"><BookOpen size={22} /></span>
        <h3>No books found</h3>
        <p>Try another title, author, or genre to find your next read.</p>
      </div>
    );
  }

  const totalPages = Math.max(1, pagination.totalPages || 1);
  return (
    <>
      <div className="book-grid">
        {sortedBooks.map((book, index) => (
          <BookCard key={book.id} book={book} index={index} genreName={genres.find((genre) => genre.id === book.genreId)?.name} />
        ))}
      </div>
      {totalPages > 1 && (
        <nav className="pagination" aria-label="Book pages">
          <button type="button" className="page-button" onClick={() => onPageChange(page - 1)} disabled={page <= 1}><ArrowLeft size={16} /> Previous</button>
          <span>Page <strong>{page}</strong> of {totalPages}</span>
          <button type="button" className="page-button" onClick={() => onPageChange(page + 1)} disabled={page >= totalPages}>Next <ArrowRight size={16} /></button>
        </nav>
      )}
    </>
  );
}
