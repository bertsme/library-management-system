import { SlidersHorizontal } from 'lucide-react';

export default function GenreFilter({ genres, selectedGenre, onChange }) {
  return (
    <section className="filter-block" id="genres" aria-labelledby="genre-heading">
      <div className="filter-heading">
        <h2 id="genre-heading">Browse by genre</h2>
        <SlidersHorizontal size={15} />
      </div>
      <div className="genre-list" role="group" aria-label="Filter books by genre">
        <button type="button" className={`genre-option ${selectedGenre === '' ? 'selected' : ''}`} onClick={() => onChange('')}>
          <span className="genre-dot genre-dot-all" />All books
        </button>
        {genres.map((genre, index) => (
          <button type="button" key={genre.id} className={`genre-option ${selectedGenre === genre.id ? 'selected' : ''}`} onClick={() => onChange(genre.id)}>
            <span className={`genre-dot genre-dot-${index % 5}`} />{genre.name}
          </button>
        ))}
      </div>
    </section>
  );
}
