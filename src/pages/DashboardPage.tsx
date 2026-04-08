import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { userAPI } from '../services/api';
import { User } from '../types';

export const DashboardPage: React.FC = () => {
  const { isAdmin } = useAuth();
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await userAPI.getProfile();
        setProfile(res.data);
      } catch {
        // ignore for now
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Dashboard</h2>

      {profile && (
        <div>
          <p><b>Name:</b> {profile.name}</p>
          <p><b>Email:</b> {profile.email}</p>
          <p><b>Role:</b> {profile.role}</p>
          <p>
            <b>Joined:</b>{' '}
            {new Date(profile.createdAt).toLocaleDateString()}
          </p>
        </div>
      )}

      <hr />

      {isAdmin ? (
        <div>
          <h3>Admin</h3>
          <p>You can manage users.</p>
        </div>
      ) : (
        <div>
          <h3>User</h3>
          <p>Normal user access.</p>
        </div>
      )}
    </div>
  );
};