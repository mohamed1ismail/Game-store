'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Demo users for development
const DEMO_USERS = [
  {
    id: 'user-001',
    email: 'admin@gamestore.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    avatar: null,
    createdAt: '2024-01-01',
    orders: ['ord-001', 'ord-002'],
    subscriptions: ['sub-001'],
    wishlist: ['game-001', 'game-003'],
    notifications: 3,
  },
  {
    id: 'user-002',
    email: 'user@gamestore.com',
    password: 'user123',
    firstName: 'John',
    lastName: 'Doe',
    role: 'user',
    avatar: null,
    createdAt: '2024-03-15',
    orders: ['ord-003'],
    subscriptions: [],
    wishlist: ['game-002'],
    notifications: 1,
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('gs-user');
      if (saved) setUser(JSON.parse(saved));
    } catch {}
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const found = DEMO_USERS.find(u => u.email === email && u.password === password);
    if (!found) throw new Error('Invalid email or password');
    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    localStorage.setItem('gs-user', JSON.stringify(safeUser));
    return safeUser;
  };

  const register = async (data) => {
    // In production, this would call the API
    const newUser = {
      id: `user-${Date.now()}`,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: 'user',
      avatar: null,
      createdAt: new Date().toISOString().split('T')[0],
      orders: [],
      subscriptions: [],
      wishlist: [],
      notifications: 0,
    };
    setUser(newUser);
    localStorage.setItem('gs-user', JSON.stringify(newUser));
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('gs-user');
  };

  const updateUser = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('gs-user', JSON.stringify(updated));
  };

  const addToWishlist = (productId) => {
    if (!user) return;
    const wishlist = user.wishlist.includes(productId)
      ? user.wishlist.filter(id => id !== productId)
      : [...user.wishlist, productId];
    updateUser({ wishlist });
  };

  const isInWishlist = (productId) => user?.wishlist?.includes(productId) || false;

  return (
    <AuthContext.Provider value={{
      user, loading,
      login, register, logout, updateUser,
      addToWishlist, isInWishlist,
      isAdmin: user?.role === 'admin',
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
