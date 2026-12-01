import { useCallback, useEffect, useState } from 'react';
import { ArrowDownUp, ArrowRight, Sparkles } from 'lucide-react';
import { apiRequest } from '../api.js';
import BookGrid from '../components/BookGrid.jsx';
import GenreFilter from '../components/GenreFilter.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SiteHeader from '../components/SiteHeader.jsx';

export default function HomePage() {
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('title');

  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/genres', { signal: controller.signal })
      .then(setGenres)
      .catch((error) => {
        if (error.name !== 'AbortError') setGenreError('Genre filters are unavailable right now.');
      });
    return () => controller.abort();
  }, []);

  const handleSearch = useCallback((value) => {
    setSearch(value);
    setPage(1);
  }, []);

  const handleGenreChange = (value) => {
    setGenreId(value);
    setPage(1);
  };

  return (
    <div className="app-shell">
      <SiteHeader />
      <main>
        <section className="hero" id="about">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT CHAPTER STARTS HERE</p>
            <h1>Good books.<br /><em>Good company.</em></h1>
            <p className="hero-description">A little corner of the world for big ideas, new stories, and the books you’ll want to tell someone about.</p>
            <a className="hero-link" href="#catalogue">Explore the collection <ArrowRight size={16} /></a>
          </div>
          <div className="hero-art" aria-label="Illustration of books on a reading table">
            <div className="sun-disc" />
            <div className="hero-note"><Sparkles size={15} /> A good place to begin</div>
            <div className="book-stack stack-one"><span>THE ART OF NOTICING</span></div>
            <div className="book-stack stack-two"><span>SMALL WORLDS</span></div>
            <div className="book-stack stack-three"><span>WORDS TO KEEP</span></div>
            <div className="hero-leaf leaf-one" /><div className="hero-leaf leaf-two" />
            <div className="art-caption">READ A LITTLE<br />LIVE A LOT</div>
          </div>
          <div className="hero-bottom"><span>CURATED FOR CURIOUS MINDS</span><span>01 — THE COLLECTION</span></div>
        </section>

        <section className="catalogue-section" id="catalogue">
          <div className="section-intro">
            <div><p className="eyebrow"><span className="eyebrow-line" /> THE LIBRARY</p><h2>Find your next <em>favourite.</em></h2></div>
            <p className="section-aside">Browse the shelves, follow a feeling,<br />or search for a name you know.</p>
          </div>
          <div className="catalogue-layout">
            <aside className="catalogue-sidebar">
              <SearchBar onSearch={handleSearch} />
              {genreError && <p className="genre-error" role="status">{genreError}</p>}
              <GenreFilter genres={genres} selectedGenre={genreId} onChange={handleGenreChange} />
              <div className="sidebar-note"><span className="note-mark">“</span><p>There is no friend as loyal as a book.</p><small>— ERNEST HEMINGWAY</small></div>
            </aside>
            <div className="catalogue-results">
              <div className="results-toolbar">
                <div><p className="eyebrow">ON THE SHELVES</p><h3>Books for every kind of day</h3></div>
                <label className="sort-control"><ArrowDownUp size={15} /><span className="sr-only">Sort books</span><select value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option value="title">Sort: title</option><option value="author">Sort: author</option></select></label>
              </div>
              <BookGrid genres={genres} genreId={genreId} search={search} page={page} onPageChange={setPage} sortBy={sortBy} />
            </div>
          </div>
        </section>
        <footer className="site-footer">
          <a className="brand footer-brand" href="#top"><span className="brand-mark"><span>br</span></span><span>bookroom<span className="brand-period">.</span></span></a>
          <p>A shared shelf for stories worth keeping.</p>
          <span className="footer-credit">MADE FOR READERS, EVERYWHERE</span>
        </footer>
      </main>
    </div>
  );
}
