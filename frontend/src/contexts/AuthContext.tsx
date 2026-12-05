import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import keycloak from './../keycloak';
import type { UserMeResponse } from './../types/auth';
import { authMe } from '@/api/auth-api.ts';

export interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: UserMeResponse | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  getShortName: () => string;
  getFullName: () => string;
  getInitials: () => string;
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
    keycloak.onTokenExpired = () => {
      keycloak.updateToken(30).catch(() => keycloak.login({redirectUri: window.location.href}));
    };
    keycloak.onAuthLogout = () => {
      setIsAuthenticated(false);
      setUser(null);
    };
    keycloak
      .init({
        onLoad: 'check-sso',
        pkceMethod: 'S256',
      })
      .then(async (authenticated) => {
        setIsAuthenticated(authenticated);

        if (authenticated) {
          try {
            const profile = await authMe();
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

  const getShortName = () => {
    if (!user) return 'Not logged in';
    if (!user.firstName) return user.username;
    return user.firstName;
  };

  const getFullName = () => {
    if (!user) return 'Not logged in';
    if (!user.firstName) return user.username;
    if (!user.lastName) return user.firstName;
    return `${ user.firstName } ${ user.lastName }`;
  };

  const getInitials = () => {
    if (!user) return 'Not logged in';
    if (!user.firstName) return user.username.substring(0, 2).toUpperCase();
    if (!user.lastName) return user.firstName.substring(0, 2).toUpperCase();
    return `${ user.firstName.substring(0, 1).toUpperCase() }${ user.lastName.substring(0, 1).toUpperCase() }`;
  };

  return (
    <AuthContext.Provider
      value={ {
        isAuthenticated,
        isLoading,
        user,
        login,
        logout,
        getShortName,
        getFullName,
        getInitials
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