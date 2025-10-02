import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { login as loginApi } from '../services/api';

type User = {
  id: string;
  username: string;
  role: 'admin' | 'librarian' | 'member';
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  // Navigation will be handled by the components that use the context

  useEffect(() => {
    // Check for existing session on initial load
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          // Here you would typically validate the token with your backend
          // For now, we'll just simulate a user
          setUser({
            id: '1',
            username: 'demo',
            role: 'admin',
            name: 'Demo User',
            email: 'demo@example.com',
          });
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (username: string, password: string) => {
    try {
      setLoading(true);
      const response = await loginApi({ username, password });
      
      // Store the token
      localStorage.setItem('token', response.token);
      
      // Set the user data
      const userData: User = {
        id: response.userId || '1',
        username: username,
        role: response.role as 'admin' | 'librarian' | 'member',
        name: username.charAt(0).toUpperCase() + username.slice(1),
        email: `${username}@library.com`,
      };
      
      setUser(userData);
      return true; // Indicate success
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    // Navigation will be handled by the components that use this context
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
