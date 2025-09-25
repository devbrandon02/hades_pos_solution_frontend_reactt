import { createContext, useContext, useState, useEffect } from "react";
import { router } from "@/routes/routes";
import axiosClient, { axiosRefresh } from "@/api/axios/axios-client";

interface AuthContextType {
  accessToken: string | null;
  login: (token: string) => void;
  logout: () => void;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const login = (token: string) => {
    setAccessToken(token);
    localStorage.setItem("accessToken", token);

    axiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    router.update({ context: { auth: { accessToken: token } } });
  };

  const logout = () => {
    setAccessToken(null);
    localStorage.removeItem("accessToken");

    delete axiosClient.defaults.headers.common["Authorization"];
    router.update({ context: { auth: { accessToken: null } } });
  };

  const refresh = async () => {
    try {
      const { data } = await axiosRefresh(
        "/auth/refresh",
      );

      setAccessToken(data.access_token);
      localStorage.setItem("accessToken", data.access_token);

      axiosClient.defaults.headers.common["Authorization"] =
        `Bearer ${data.access_token}`; // 👈
    } catch (err) {
      logout();
    }
  };

  useEffect(() => {
    const stored = localStorage.getItem("accessToken");
    if (stored) {
      setAccessToken(stored);
      axiosClient.defaults.headers.common["Authorization"] = `Bearer ${stored}`; // 👈
    }
  }, []);

  return (
    <AuthContext.Provider value={{ accessToken, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
}
