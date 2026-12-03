import { BookOpen, Bookmark, CalendarDays, ChevronDown, LogIn, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function Navbar() {
  const { count, signOut } = useReadingList();
  const navigate = useNavigate();
  const signedIn = Boolean(localStorage.getItem('accessToken'));

  function handleSignOut() {
    signOut();
    navigate('/');
  }

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Bookroom home"><span className="brand-mark"><BookOpen size={20} strokeWidth={2.2} /></span><span>bookroom<span className="brand-period">.</span></span></Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link to="/">Catalogue</Link><a href="/#genres">Genres</a>
        <Link to="/reading-list" className="nav-reading-list"><Bookmark size={14} /> Reading list <span className="reading-count" aria-label={`${count} books in reading list`}>{count}</span></Link>
        <Link to="/space-booking"><CalendarDays size={14} /> Spaces</Link>
      </nav>
      {signedIn ? <button className="header-action" type="button" onClick={handleSignOut}><LogOut size={14} /> Sign out</button> : <Link className="header-action" to="/login"><LogIn size={14} /> Sign in <ChevronDown size={14} /></Link>}
    </header>
  );
}
