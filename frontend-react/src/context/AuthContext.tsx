import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode';
import { authService } from '../api/authService';

interface User {
  id?: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  login: (credentials: any) => Promise<any>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedRole = localStorage.getItem('role') || 'PATIENT';
    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        setUser({
          email: decoded.sub || '',
          role: savedRole,
        });
      } catch (err) {
        console.error('Invalid token', err);
        localStorage.removeItem('token');
        localStorage.removeItem('role');
      }
    }
  }, []);

  const login = async (credentials: any) => {
    const data = await authService.login(credentials);
    if (data.jwt) {
      const decoded: any = jwtDecode(data.jwt);
      setUser({
        email: decoded.sub || '',
        role: data.role || 'PATIENT',
      });
      return data;
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
