import { useAuth } from '@/contexts/AuthContext.tsx';
import { Navigate } from 'react-router-dom';

const RootRedirect = () => {
  const {user, isLoading} = useAuth();

  if (isLoading) return <div>Loading...</div>;

  return user ? <Navigate to="/home" replace/> : <Navigate to="/login" replace/>;
};

export default RootRedirect;