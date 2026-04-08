import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        
        <Link to="/" className="text-xl font-bold">
          AuthRBAC
        </Link>

        <div className="flex gap-4">
          {!isAuthenticated && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}

          {isAuthenticated && (
            <>
              <Link to="/dashboard">Dashboard</Link>
              {isAdmin && <Link to="/admin/users">Users</Link>}
            </>
          )}
        </div>

        {isAuthenticated && user && (
          <div className="flex items-center gap-3">
            <span>{user.name}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};