import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import BookDetail from './pages/BookDetail.jsx';

function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">Lost in the stacks?</span>
      <h1>We couldn’t find that page.</h1>
      <Link className="button button-dark" to="/">Back to the catalogue</Link>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/books/:id" element={<BookDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
