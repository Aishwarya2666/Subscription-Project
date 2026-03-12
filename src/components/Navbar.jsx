import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Layers, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-nav">
      <div className="container nav-content">
        <Link to="/" className="nav-logo">
          <Layers className="text-primary" size={28} />
          <span>SubFrame</span>
        </Link>
        <div className="nav-links">
          <Link to="/pricing" className="nav-link">Pricing</Link>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <div className="flex-center" style={{ gap: '1rem', marginLeft: '1rem' }}>
                <span className="text-muted flex-center" style={{ gap: '0.5rem' }}>
                  <User size={18} /> {user?.name}
                </span>
                <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
