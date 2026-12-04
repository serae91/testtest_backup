import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext.tsx';

const ProtectedRoute = ({children}: { children: ReactNode }) => {
  const {user, isLoading} = useAuth();

  if (isLoading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace/>;

  return children;
};

export default ProtectedRoute;