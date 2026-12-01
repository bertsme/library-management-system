import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ onSearch, delay = 350 }) {
  const [value, setValue] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = window.setTimeout(() => onSearch(value.trim()), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay, onSearch]);

  useEffect(() => {
    const onShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  return (
    <label className="search-box">
      <Search size={19} aria-hidden="true" />
      <span className="sr-only">Search by title or author</span>
      <input
        ref={inputRef}
        type="search"
        placeholder="Search by title or author..."
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      {value && <button type="button" className="clear-search" aria-label="Clear search" onClick={() => setValue('')}><X size={16} /></button>}
      <kbd>⌘ K</kbd>
    </label>
  );
}
