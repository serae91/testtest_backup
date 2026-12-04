import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '@/routes/protected-route.tsx';
import NexusAiHome from '@/components/nexus-ai-home.tsx';
import { Login } from '@/components/auth/Login.tsx';
import RootRedirect from '@/routes/root-redirect.tsx';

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
        <Route path="*" element={ <RootRedirect/> }/>
      </Routes>
    </BrowserRouter>
  );
}