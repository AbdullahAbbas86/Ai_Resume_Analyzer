import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem('auth');
    if (storedAuth) {
      try {
        const authData = JSON.parse(storedAuth);
        setUser(authData.user);
        setIsAuthenticated(true);
      } catch (err) {
        localStorage.removeItem('auth');
      }
    }
    setLoading(false);
  }, []);

  const login = (userData, token) => {
    const authData = { user: userData, token };
    localStorage.setItem('auth', JSON.stringify(authData));
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('auth');
    setUser(null);
    setIsAuthenticated(false);
  };

  const signup = (userData, token) => {
    login(userData, token);
  };

  const updateUserRole = (newRole) => {
    if (user) {
      const updatedUser = { ...user, role: newRole };
      const authData = { user: updatedUser, token: localStorage.getItem('auth') ? JSON.parse(localStorage.getItem('auth')).token : null };
      localStorage.setItem('auth', JSON.stringify(authData));
      setUser(updatedUser);
    }
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    signup,
    updateUserRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
