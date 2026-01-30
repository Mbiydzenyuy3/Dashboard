// /home/leila/Downloads/kith-contact-insights/contexts/AuthContext.tsx

import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const storedUser = localStorage.getItem("kith_user");
      const expiry = localStorage.getItem("kith_token_expiry");

      if (storedUser && expiry) {
        const now = new Date().getTime();
        if (now < parseInt(expiry)) {
          setUser(JSON.parse(storedUser));
        } else {
          // Token expired
          logout();
        }
      }
      setIsLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (email) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock user data based on email
    const name = email.split("@")[0];
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);

    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: formattedName,
      email
    };

    setUser(newUser);
    persistSession(newUser);
    closeAuthModal();
  };

  const signup = async (email, name) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email
    };

    setUser(newUser);
    persistSession(newUser);
    closeAuthModal();
  };

  const persistSession = (user) => {
    localStorage.setItem("kith_user", JSON.stringify(user));
    // Set 7 days expiry (7 * 24 * 60 * 60 * 1000 ms)
    const expiryTime = new Date().getTime() + 7 * 24 * 60 * 60 * 1000;
    localStorage.setItem("kith_token_expiry", expiryTime.toString());
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("kith_user");
    localStorage.removeItem("kith_token_expiry");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        isAuthModalOpen,
        openAuthModal: () => setIsAuthModalOpen(true),
        closeAuthModal: () => setIsAuthModalOpen(false)
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
