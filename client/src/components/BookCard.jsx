import { ArrowUpRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const coverStyles = ['cover-olive', 'cover-coral', 'cover-blue', 'cover-plum', 'cover-gold'];

export default function BookCard({ book, genreName, index = 0 }) {
  const initials = book.title.split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase();
  const available = Number(book.totalCopies) > 0;

  return (
    <article className="book-card">
      <Link className={`book-cover ${coverStyles[index % coverStyles.length]}`} to={`/books/${book.id}`} aria-label={`View ${book.title}`}>
        <span className="cover-topline"><BookOpen size={16} /> BOOKROOM EDITION</span>
        <span className="cover-monogram">{initials}</span>
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.author}</span>
        <span className="cover-bottomline">{genreName || 'FROM THE COLLECTION'}</span>
        <span className="cover-open"><ArrowUpRight size={17} /></span>
      </Link>
      <div className="book-card-info">
        <div className="book-card-heading">
          <div>
            <p className="book-genre">{genreName || 'Library pick'}</p>
            <h3><Link to={`/books/${book.id}`}>{book.title}</Link></h3>
            <p className="book-author">by {book.author}</p>
          </div>
          <span className={`availability ${available ? 'available' : 'unavailable'}`} title={available ? `${book.totalCopies} copies listed in the catalogue` : 'No copy count recorded'}>
            <span />{available ? `${book.totalCopies} ${book.totalCopies === 1 ? 'copy' : 'copies'}` : 'No copies'}
          </span>
        </div>
        <Link className="details-link" to={`/books/${book.id}`}>View book <ArrowUpRight size={14} /></Link>
      </div>
    </article>
  );
}
