import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, validateLogin, addUser, findUserByEmail, UserRole } from '@/data/mockUsers';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, fullName: string, role: UserRole) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('eduflow_current_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('eduflow_current_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const validatedUser = validateLogin(email, password);
    if (validatedUser) {
      // Don't store password in session
      const sessionUser = { ...validatedUser, password: '' };
      setUser(sessionUser);
      localStorage.setItem('eduflow_current_user', JSON.stringify(sessionUser));
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const register = async (
    email: string,
    password: string,
    fullName: string,
    role: UserRole
  ): Promise<{ success: boolean; error?: string }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Check if user already exists
    if (findUserByEmail(email)) {
      return { success: false, error: 'An account with this email already exists' };
    }

    // Create new user
    const newUser = addUser({ email, password, fullName, role });
    
    // Auto-login after registration
    const sessionUser = { ...newUser, password: '' };
    setUser(sessionUser);
    localStorage.setItem('eduflow_current_user', JSON.stringify(sessionUser));
    
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('eduflow_current_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
