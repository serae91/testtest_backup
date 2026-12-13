import type { ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext.tsx';
import { Navigate } from 'react-router-dom';
import { UserRole } from '@/types/auth.ts';

const AdminRoute = ({children}: { children: ReactNode }) => {
  const {user, isLoading} = useAuth();

  if (isLoading) return <div>Loading...</div>;
  if (!user || user.role !== UserRole.ADMIN) return <Navigate to="/login" replace/>;

  return children;
};

export default AdminRoute;