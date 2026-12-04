import React from 'react';
import { useAuth } from '@/contexts/AuthContext.tsx';

export const Login = () => {
  const {login} = useAuth();

  return (
    <div style={ {maxWidth: '400px', margin: '4rem auto', textAlign: 'center', fontFamily: 'sans-serif'} }>
      <h1>Nexus AI Platform</h1>
      <p>Please sign in to access your account.</p>
      <button
        onClick={ login }
        style={ {
          padding: '0.6rem 1.2rem',
          fontSize: '1rem',
          backgroundColor: '#0066cc',
          color: '#ffffff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        } }
      >
        Sign In with Keycloak
      </button>
    </div>
  );
};