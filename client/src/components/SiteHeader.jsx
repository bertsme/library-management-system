import { BookOpen, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Bookroom home">
        <span className="brand-mark"><BookOpen size={20} strokeWidth={2.2} /></span>
        <span>bookroom<span className="brand-period">.</span></span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link className="nav-active" to="/">Catalogue</Link>
        <a href="#genres">Genres</a>
        <a href="#about">About</a>
      </nav>
      <a className="header-action" href="#catalogue">Browse books <ChevronDown size={15} /></a>
    </header>
  );
}
