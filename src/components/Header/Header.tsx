import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../Button/Button';

export default function Header() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <header className="flex justify-between items-center px-4 py-2 shadow">
      <h1 className="text-xl font-bold">Smart Energy Monitor</h1>
      <nav>
        <Button
          className="p-2 bg-slate-800 hover:bg-slate-600"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </nav>
    </header>
  );
}
