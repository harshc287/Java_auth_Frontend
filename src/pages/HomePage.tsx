import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const HomePage: React.FC = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Auth RBAC System</h1>
      <p>Simple authentication and role-based access control</p>

      {!isAuthenticated ? (
        <div>
          <p>Welcome, please login or register</p>

          <Link to="/login">
            <button>Login</button>
          </Link>

          <Link to="/register" style={{ marginLeft: '10px' }}>
            <button>Register</button>
          </Link>
        </div>
      ) : (
        <div>
          <p>You are logged in</p>

          <Link to="/dashboard">
            <button>Go to Dashboard</button>
          </Link>

          {isAdmin && (
            <div style={{ marginTop: '10px' }}>
              <Link to="/admin/users">
                <button>Admin Panel</button>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};