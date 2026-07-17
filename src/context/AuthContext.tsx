import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isMock: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true, isMock: false });

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMock, setIsMock] = useState(false);

  useEffect(() => {
    // Check if we should use mock auth (for preview when Firebase is not provisioned)
    const useMock = !auth.app.options.apiKey || auth.app.options.apiKey === "placeholder";
    
    if (useMock) {
      // simulate a logged in user for the preview
      setUser({
        uid: 'mock-user-123',
        displayName: 'Hanwha Developer',
        email: 'dev@hanwha.com',
      } as User);
      setIsMock(true);
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isMock }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
