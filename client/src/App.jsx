import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import BookDetail from './pages/BookDetail.jsx';
import { ReadingListProvider } from './context/ReadingListContext.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import SpaceBookingPage from './pages/SpaceBookingPage.jsx';
import ReadingListPage from './pages/ReadingListPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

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
    <ReadingListProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/reading-list" element={<ReadingListPage />} />
        <Route path="/space-booking" element={<ProtectedRoute><SpaceBookingPage /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ReadingListProvider>
  );
}
