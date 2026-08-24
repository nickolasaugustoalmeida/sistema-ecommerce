import { useState } from 'react';
import StatusMessage from '../components/StatusMessage.jsx';
import { api } from '../services/api.js';

export default function MeuPerfilPage({ user, onUserUpdate }) {
  const [form, setForm] = useState({
    nome: user.nome || '',
    email: user.email || '',
    telefone: user.telefone || '',
    senha: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setError('');
    setSaving(true);

    try {
      const updatedUser = await api.atualizarCliente(user.id, form);
      onUserUpdate(updatedUser);
      setForm((current) => ({ ...current, senha: '' }));
      setMessage('Seus dados foram atualizados.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="page-stack">
      <header className="page-header">
        <div>
          <span className="eyebrow">Minha conta</span>
          <h1>Dados do usuario</h1>
          <p>Informacoes usadas para acesso e contato dentro da loja.</p>
        </div>
      </header>

      <StatusMessage message={message} />
      <StatusMessage message={error} type="error" />

      <section className="data-section profile-section">
        <div className="profile-summary">
          <span className="profile-avatar">{user.nome?.slice(0, 1) || 'U'}</span>
          <div>
            <strong>{user.nome}</strong>
            <span>{user.email}</span>
          </div>
        </div>

        <form className="form-grid profile-form" onSubmit={handleSubmit}>
          <label>
            Nome
            <input name="nome" value={form.nome} onChange={handleChange} required />
          </label>
          <label>
            E-mail
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Telefone
            <input name="telefone" value={form.telefone} onChange={handleChange} required />
          </label>
          <label>
            Senha
            <input
              type="password"
              name="senha"
              value={form.senha}
              onChange={handleChange}
              minLength="6"
              placeholder="Digite uma senha para confirmar a alteracao"
              required
            />
          </label>
          <button className="primary-button" type="submit" disabled={saving}>
            {saving ? 'Salvando...' : 'Salvar meus dados'}
          </button>
        </form>
      </section>
    </section>
  );
}
