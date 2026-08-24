import { Navigate, Route, Routes } from 'react-router-dom';
import { useMemo, useState } from 'react';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LoginPage from './pages/LoginPage.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogarProdutoPage from './pages/CatalogarProdutoPage.jsx';
import ProdutosPage from './pages/ProdutosPage.jsx';
import MeuPerfilPage from './pages/MeuPerfilPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

const STORAGE_KEY = 'ecommerce:user';

function readStoredUser() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : null;
}

export default function App() {
  const [user, setUser] = useState(readStoredUser);

  const auth = useMemo(() => ({
    login(authUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser));
      setUser(authUser);
    },
    logout() {
      localStorage.removeItem(STORAGE_KEY);
      setUser(null);
    },
    updateUser(updatedUser) {
      const nextUser = { ...user, ...updatedUser };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      setUser(nextUser);
    }
  }), [user]);

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <LoginPage onLogin={auth.login} />}
      />

      <Route
        element={
          <ProtectedRoute user={user}>
            <Layout user={user} onLogout={auth.logout} />
          </ProtectedRoute>
        }
      >
        <Route index element={<HomePage user={user} />} />
        <Route path="/catalogar-produto" element={<CatalogarProdutoPage />} />
        <Route path="/produtos" element={<ProdutosPage user={user} />} />
        <Route path="/meu-perfil" element={<MeuPerfilPage user={user} onUserUpdate={auth.updateUser} />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
