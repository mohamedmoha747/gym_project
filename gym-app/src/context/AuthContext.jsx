/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

const STORAGE_TOKEN = "gym_token";
const STORAGE_ROLE = "gym_role";
const STORAGE_USER = "gym_user";

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_TOKEN));
  const [role, setRole] = useState(() => localStorage.getItem(STORAGE_ROLE));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(STORAGE_USER);
    return raw ? JSON.parse(raw) : null;
  });

  const login = async ({ email, password, selectedRole }) => {
    // Mock API; replace with real auth call.
    const mockToken = "mock-jwt-token";
    const mockUser = {
      name: selectedRole === "admin" ? "Admin User" : "Student User",
      email,
      role: selectedRole,
    };

    // Persist
    localStorage.setItem(STORAGE_TOKEN, mockToken);
    localStorage.setItem(STORAGE_ROLE, selectedRole);
    localStorage.setItem(STORAGE_USER, JSON.stringify(mockUser));

    setToken(mockToken);
    setRole(selectedRole);
    setUser(mockUser);

    if (selectedRole === "admin") {
      navigate("/admin", { replace: true });
    } else {
      navigate("/student", { replace: true });
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_TOKEN);
    localStorage.removeItem(STORAGE_ROLE);
    localStorage.removeItem(STORAGE_USER);

    setToken(null);
    setRole(null);
    setUser(null);
    navigate("/", { replace: true });
  };

  const value = useMemo(
    () => ({ user, token, role, isAuthenticated: Boolean(token), login, logout }),
    [user, token, role, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
