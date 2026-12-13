import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '@/routes/protected-route.tsx';
import NexusAiHome from '@/components/nexus-ai-home.tsx';
import { Login } from '@/components/auth/Login.tsx';
import RootRedirect from '@/routes/root-redirect.tsx';
import Settings from '@/components/settings/settings.tsx';
import AdminSettings from '@/components/admin-settings/admin-settings.tsx';
import AdminRoute from '@/routes/admin-route.tsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={ <Login/> }/>
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <NexusAiHome/>
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings/>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-settings"
          element={
            <AdminRoute>
              <AdminSettings/>
            </AdminRoute>
          }
        />
        <Route path="*" element={ <RootRedirect/> }/>
      </Routes>
    </BrowserRouter>
  );
}