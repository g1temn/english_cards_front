import React, { createContext, useState, useEffect, useContext } from "react";
import { authService } from "../api/authService";
import { setAccessToken } from "../api/accessToken";
import LoadingScreen from "./LoadingScreen";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const response = await authService.refreshSession();
        setAccessToken(response.token);
        setIsAuthenticated(true);
      } catch (error) {
        setAccessToken(null);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    setAccessToken(response.token);
    setIsAuthenticated(true);
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout failed to clear server cookie:", error);
    } finally {
      setAccessToken(null);
      setIsAuthenticated(false);
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
