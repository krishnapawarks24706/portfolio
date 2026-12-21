import React, { createContext, useState, ReactNode, useMemo, useEffect, useCallback } from 'react';

// In a real full-stack application, these credentials would be verified on a server, not stored in the client-side code.
const ADMIN_EMAIL = 'admin@example.com';
const ADMIN_PASSWORD = 'password123';

interface AuthUser {
  email: string;
  iat: number;
  exp: number;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * A simple helper function to parse a mock JWT payload.
 * In a real application, a library like `jwt-decode` would be more robust.
 */
const parseJwt = (token: string): AuthUser | null => {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // This effect runs once on initial app load to check for an existing session.
    try {
        const token = localStorage.getItem('admin_auth_token');
        if (token) {
            const decodedUser = parseJwt(token);
            // Check if token is valid and not expired
            if (decodedUser && decodedUser.exp * 1000 > Date.now()) {
                setUser(decodedUser);
                setIsAuthenticated(true);
            } else {
                localStorage.removeItem('admin_auth_token'); // Clean up expired token
            }
        }
    } catch (error) {
        // Auth check failed silently
    } finally {
        setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // This simulates an asynchronous API call to a backend server.
    return new Promise(resolve => {
        setTimeout(() => {
            if (email.toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
                const nowInSeconds = Math.floor(Date.now() / 1000);
                const payload: AuthUser = {
                    email: ADMIN_EMAIL,
                    iat: nowInSeconds,
                    exp: nowInSeconds + (60 * 60), // Token expires in 1 hour
                };
                
                // Create a mock JWT: base64(header).base64(payload).mock_signature
                const mockHeader = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
                const mockPayload = btoa(JSON.stringify(payload));
                const mockToken = `${mockHeader}.${mockPayload}.mock_signature_string`;

                localStorage.setItem('admin_auth_token', mockToken);
                setUser(payload);
                setIsAuthenticated(true);
                resolve(true);
            } else {
                resolve(false);
            }
        }, 500); // Simulate network delay
    });
  };

  const logout = () => {
    localStorage.removeItem('admin_auth_token');
    setUser(null);
    setIsAuthenticated(false);
    // Redirect to login page after logout
    window.location.hash = '/admin/login';
  };
  
  const value = useMemo(() => ({ isAuthenticated, user, isLoading, login, logout }), [isAuthenticated, user, isLoading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
