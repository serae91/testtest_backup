import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import keycloak from './../keycloak';
import { fetchFromBackend } from './../api';
import type { UserMeResponse } from './../types/auth';

export interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: UserMeResponse | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({children}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [user, setUser] = useState<UserMeResponse | null>(null);
  const isInitialized = useRef<boolean>(false);

  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    keycloak
      .init({
        onLoad: 'check-sso',
        pkceMethod: 'S256',
      })
      .then(async (authenticated) => {
        setIsAuthenticated(authenticated);

        if (authenticated) {
          try {
            const profile = await fetchFromBackend<UserMeResponse>('/user/me/sync', {method: 'POST'});
            setUser(profile);
          } catch (error) {
            console.error('Failed to load user profile from backend:', error);
          }
        }
      })
      .catch((error) => {
        console.error('Keycloak initialization error:', error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const login = async () => {
    await keycloak.login();
  };

  const logout = async () => {
    await keycloak.logout({redirectUri: window.location.origin});
  };

  return (
    <AuthContext.Provider
      value={ {
        isAuthenticated,
        isLoading,
        user,
        login,
        logout,
      } }
    >
      { children }
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};