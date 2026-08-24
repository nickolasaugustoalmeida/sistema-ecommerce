import { useState } from 'react';
import StatusMessage from '../components/StatusMessage.jsx';
import { api } from '../services/api.js';

export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({
    email: 'cliente@ecommerce.com',
    senha: '123456'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await api.login(form);
      onLogin(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-screen">
      <section className="login-panel">
        <div className="login-heading">
          <span className="brand-mark">E</span>
          <div>
            <h1>Loja FIAP</h1>
            <p>Entrar no painel da loja</p>
          </div>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            E-mail
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>

          <label>
            Senha
            <input type="password" name="senha" value={form.senha} onChange={handleChange} required />
          </label>

          <StatusMessage message={error} type="error" />

          <button className="primary-button full" type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <div className="login-helper">
          <span>Acesso de teste</span>
          <strong>cliente@ecommerce.com</strong>
        </div>
      </section>
    </main>
  );
}
