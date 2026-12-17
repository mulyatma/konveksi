import { useState, useEffect, type ReactNode } from "react";
import { AuthContext } from "./authContext";
import { ApiError, getMe, type AuthUser } from "../lib/api";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem("user");
      if (!saved || saved === "undefined" || saved === "null") {
        localStorage.removeItem("user");
        return null;
      }
      return JSON.parse(saved) as AuthUser;
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });

  useEffect(() => {
    if (!user) return;
    getMe()
      .then((res) => {
        // Terima bentuk { data: user } maupun { data: { user } }.
        const raw = res?.data as unknown as Record<string, unknown> | undefined;
        const fresh = (
          raw && typeof raw.user === "object" && raw.user ? raw.user : raw
        ) as AuthUser | undefined;
        // Timpa hanya jika bentuknya valid, supaya data user tidak rusak.
        if (fresh?.id && fresh.role) {
          setUser(fresh);
          localStorage.setItem("user", JSON.stringify(fresh));
        }
      })
      .catch((err) => {
        // Hapus sesi hanya jika server menolak kredensial. Kegagalan jaringan,
        // CORS, atau endpoint belum tersedia tidak boleh memutus login.
        if (
          err instanceof ApiError &&
          (err.status === 401 || err.status === 403)
        ) {
          setUser(null);
          localStorage.removeItem("user");
        }
      });
  }, []);

  const signIn = (userData: AuthUser) => {
    if (!userData) return;
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
