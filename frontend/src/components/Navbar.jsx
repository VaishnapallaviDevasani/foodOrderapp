import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, User, LogOut, UtensilsCrossed, Settings } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <UtensilsCrossed size={28} />
        <span>FoodExpress</span>
      </Link>
      
      <div className="nav-links">
        <Link to="/" className="nav-link">Menu</Link>
        {user ? (
          <>
            <Link to="/cart" className="nav-link"><ShoppingCart size={20} /> Cart</Link>
            <Link to="/orders" className="nav-link">Orders</Link>
            {user.role === 'ADMIN' && (
              <Link to="/admin" className="nav-link"><Settings size={20} /> Admin</Link>
            )}
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem' }}>
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="btn">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
