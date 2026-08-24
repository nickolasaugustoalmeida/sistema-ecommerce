import { NavLink, Outlet } from 'react-router-dom';

export default function Layout({ user, onLogout }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">E</span>
          <div>
            <strong>Loja FIAP</strong>
            <small>{user?.nome || 'Painel de vendas'}</small>
          </div>
        </div>

        <nav className="nav-menu" aria-label="Navegacao principal">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/catalogar-produto">Catalogar produto</NavLink>
          <NavLink to="/produtos">Produtos</NavLink>
          <NavLink to="/meu-perfil">Meus dados</NavLink>
        </nav>

        <button className="ghost-button" type="button" onClick={onLogout}>
          Sair
        </button>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
