import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useRouter } from 'next/router';

interface AuthContextType {
  token: string | null;
  role: 'admin' | 'member' | null;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  token: null,
  role: null,
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(() => typeof window !== 'undefined' ? localStorage.getItem('token') : null);
  const [role, setRole] = useState<'admin' | 'member' | null>(null);
  const router = useRouter();

  // Hydrate role (and validate expiration) on initial load
  useEffect(() => {
    if (!token) return;
    try {
      const decoded: any = jwtDecode(token);
      const nowSeconds = Math.floor(Date.now() / 1000);
      if (decoded?.exp && decoded.exp < nowSeconds) {
        localStorage.removeItem('token');
        setToken(null);
        setRole(null);
        return;
      }
      if (decoded?.role) setRole(decoded.role);
    } catch {
      // invalid token
      localStorage.removeItem('token');
      setToken(null);
      setRole(null);
    }
  }, [token]);

  const login = (token: string) => {
    localStorage.setItem('token', token);
    setToken(token);
    const decoded: any = jwtDecode(token);
    setRole(decoded.role);
    router.push('/projects');
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setRole(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
