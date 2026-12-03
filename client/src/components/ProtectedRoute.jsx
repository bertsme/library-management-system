import { Navigate, useLocation } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  return localStorage.getItem('accessToken')
    ? children
    : <Navigate to="/login" replace state={{ from: location }} />;
}
