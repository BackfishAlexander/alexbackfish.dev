"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

interface AdminContextType {
  isAdmin: boolean;
  login: (password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AdminContext = createContext<AdminContextType>({
  isAdmin: false,
  login: async () => ({ success: false }),
  logout: () => {},
});

export function useAdmin() {
  return useContext(AdminContext);
}

export default function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) return;
    fetch("/api/auth/verify", {
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => {
      if (res.ok) setIsAdmin(true);
      else localStorage.removeItem("admin_token");
    });
  }, []);

  const login = useCallback(async (password: string) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.status === 429) {
      return { success: false, error: "too many attempts — try again later" };
    }
    if (!res.ok) {
      return { success: false, error: "invalid password" };
    }
    const { token } = await res.json();
    localStorage.setItem("admin_token", token);
    setIsAdmin(true);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("admin_token");
    setIsAdmin(false);
  }, []);

  return (
    <AdminContext.Provider value={{ isAdmin, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
}
