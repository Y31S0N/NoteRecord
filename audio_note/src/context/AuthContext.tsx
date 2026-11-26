import { createContext, useContext, useState, useEffect, useRef } from "react";

interface AuthContextType {
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SESSION_DURATION_MS = 15 * 60 * 1000; // 15 minutos

export function AuthProvider({ children }: any) {
  // Inicializar desde localStorage de forma síncrona para evitar redirección
  // al login al recargar (el useEffect corría después del primer render)
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem("token")
  );
  const sessionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
    if (sessionTimerRef.current) {
      clearTimeout(sessionTimerRef.current);
      sessionTimerRef.current = null;
    }
  };

  const login = (newToken: string) => {
    setToken(newToken);
    localStorage.setItem("token", newToken);

    // Limpiar timer anterior si existe
    if (sessionTimerRef.current) clearTimeout(sessionTimerRef.current);

    // Cerrar sesión automáticamente después de 5 minutos
    sessionTimerRef.current = setTimeout(() => {
      logout();
    }, SESSION_DURATION_MS);
  };

  // Restaurar timer al recargar si hay token
  useEffect(() => {
    if (token && !sessionTimerRef.current) {
      sessionTimerRef.current = setTimeout(() => {
        logout();
      }, SESSION_DURATION_MS);
    }
    return () => {
      if (sessionTimerRef.current) {
        clearTimeout(sessionTimerRef.current);
      }
    };
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}