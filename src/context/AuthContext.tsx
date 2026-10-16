"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

// Shape of what the decoded JWT payload looks like — matches the
// claims your AuthController puts into the token (NameIdentifier,
// Name, Role).
type DecodedToken = {
  nameid: string;
  name: string;
  role: string;
  exp: number;
};

type AuthContextType = {
  token: string | null;
  role: string | null;
  name: string | null;
  loading: boolean; // true until we've checked localStorage once
  login: (token: string) => void;
  logout: () => void;
};

// Default is `undefined` because there's no sensible fallback
// token/role/login/logout to hand out if a component tries to use
// this Context without being wrapped in <AuthProvider>. useAuth()
// below turns that mistake into a loud, obvious error instead of a
// silent bug.
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true); // NEW — starts true

  // Runs once when the app first loads. Checks if a token was saved
  // from a previous login — if so, restores it into state so a page
  // refresh doesn't log the user out.
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      const decoded = jwtDecode<DecodedToken>(savedToken);
      setToken(savedToken);
      setRole(decoded.role);
      setName(decoded.name);
    }
    setLoading(false); // NEW — we've now checked, regardless of outcome
  }, []);

  function login(newToken: string) {
    const decoded = jwtDecode<DecodedToken>(newToken);
    setToken(newToken);
    setRole(decoded.role);
    setName(decoded.name);
    localStorage.setItem("token", newToken);
  }

  function logout() {
    setToken(null);
    setRole(null);
    setName(null);
    localStorage.removeItem("token");
  }

  return (
    <AuthContext.Provider value={{ token, role, name, loading, login, logout }}>
      {" "}
      {/* NEW — loading added here */}
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}
