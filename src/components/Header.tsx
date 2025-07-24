import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderAuthLinks = () => {
    if (location.pathname === '/') {
      return (
        <Link to="/register" className="text-blue-600 hover:underline">
          Register
        </Link>
      );
    } else {
      return (
        <Link to="/" className="text-blue-600 hover:underline">
          Login
        </Link>
      );
    }
  };

  return (
    <header className="flex justify-between items-center px-4 py-2 shadow">
      <h1 className="text-xl font-bold">Smart Energy Monitor</h1>
      <nav>
        {!token ? (
          <div className="flex gap-4">{renderAuthLinks()}</div>
        ) : (
          <button
            onClick={handleLogout}
            className="text-red-600 hover:underline"
          >
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}
