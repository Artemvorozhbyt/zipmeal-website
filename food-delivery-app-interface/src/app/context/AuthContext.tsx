import { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'courier' | 'admin';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: User['role']) => boolean;
  signup: (name: string, email: string, password: string, role: User['role']) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('zipMealUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('zipMealUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('zipMealUser');
    }
  }, [user]);

  const login = (email: string, password: string, role: User['role']): boolean => {
    // Mock authentication - in real app, this would call an API
    if (email && password) {
      const newUser: User = {
        id: '1',
        name: email.split('@')[0],
        email,
        role
      };
      setUser(newUser);
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, password: string, role: User['role']): boolean => {
    // Mock signup - in real app, this would call an API
    if (name && email && password) {
      const newUser: User = {
        id: '1',
        name,
        email,
        role
      };
      setUser(newUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}