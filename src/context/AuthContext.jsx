import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { api, getStoredToken, TOKEN_STORAGE_KEY, setUnauthorizedHandler } from "../services/api";
import { decodeJwt, isTokenValid } from "../utils/security";

const AuthContext = createContext(null);

function extractUserFromToken(token) {
  const payload = decodeJwt(token);
  if (!payload || !isTokenValid(token)) return null;
  return {
    login: payload.login || "admin",
    name: payload.login
      ? payload.login.charAt(0).toUpperCase() + payload.login.slice(1)
      : "Admin",
    role: payload.role || "admin",
    exp: payload.exp || null,
  };
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(() => {
    const initial = getStoredToken();
    return initial ? extractUserFromToken(initial) : null;
  });

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  // Periodically check token expiry and react to logout in other tabs
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === TOKEN_STORAGE_KEY) {
        const next = getStoredToken();
        setToken(next);
        setUser(next ? extractUserFromToken(next) : null);
      }
    };
    window.addEventListener("storage", handleStorage);

    const interval = setInterval(() => {
      const current = getStoredToken();
      if (!current && token) {
        logout();
      }
    }, 30000);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, [token, logout]);

  const login = useCallback(async (username, password) => {
    const data = await api.login(username, password);
    if (!data?.token || !isTokenValid(data.token)) {
      throw new Error("Serverdan yaroqli token olinmadi.");
    }
    localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
    const nextUser = extractUserFromToken(data.token);
    setToken(data.token);
    setUser(nextUser);
    return nextUser;
  }, []);

  const isAuthenticated = Boolean(token && user && isTokenValid(token));

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated,
      login,
      logout,
    }),
    [token, user, isAuthenticated, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
