import { useState } from 'react';
import { Link } from 'react-router-dom';
import StatusMessage from '../components/StatusMessage.jsx';
import { api } from '../services/api.js';

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

const emptyForm = {
  nome: '',
  descricao: '',
  categoria: '',
  preco: '',
  estoque: '0'
};

export default function CatalogarProdutoPage() {
  const [form, setForm] = useState(emptyForm);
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

    const payload = {
      ...form,
      preco: Number(form.preco),
      estoque: Number(form.estoque)
    };

    try {
      await api.criarProduto(payload);
      setMessage('Produto cadastrado no catalogo.');
      setForm(emptyForm);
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
          <span className="eyebrow">Catalogar</span>
          <h1>Novo produto</h1>
          <p>Preencha as informacoes que ajudam o produto a aparecer bem na vitrine.</p>
        </div>
        <Link className="secondary-button" to="/produtos">Ver catalogo</Link>
      </header>

      <StatusMessage message={message} />
      <StatusMessage message={error} type="error" />

      <section className="data-section split product-editor">
        <form className="form-grid" onSubmit={handleSubmit}>
          <h2>Informacoes do produto</h2>
          <label>
            Nome
            <input name="nome" value={form.nome} onChange={handleChange} placeholder="Ex.: Garrafa termica" required />
          </label>
          <label>
            Descricao
            <input name="descricao" value={form.descricao} onChange={handleChange} placeholder="Um resumo curto e claro" required />
          </label>
          <label>
            Categoria
            <input name="categoria" value={form.categoria} onChange={handleChange} placeholder="Ex.: Casa, Informatica, Moda" required />
          </label>
          <div className="form-row">
            <label>
              Preço
              <input type="number" name="preco" step="0.01" min="0.01" value={form.preco} onChange={handleChange} required />
            </label>
            <label>
              Estoque
              <input type="number" name="estoque" min="0" value={form.estoque} onChange={handleChange} required />
            </label>
          </div>
          <button className="primary-button full" type="submit" disabled={saving}>
            {saving ? 'Salvando...' : 'Cadastrar produto'}
          </button>
        </form>

        <aside className="preview-panel">
          <span className="eyebrow">Previa</span>
          <article className="product-card preview-card">
            <div className="product-card-top">
              <span className="category-pill">{form.categoria || 'Categoria'}</span>
              <span className="stock-badge">{Number(form.estoque || 0)} em estoque</span>
            </div>
            <div>
              <h2>{form.nome || 'Nome do produto'}</h2>
              <p>{form.descricao || 'Digite a descrição aqui.'}</p>
            </div>
            <div className="product-card-footer">
              <strong>{currencyFormatter.format(Number(form.preco || 0))}</strong>
              <span>Pronto para a vitrine</span>
            </div>
          </article>
        </aside>
      </section>
    </section>
  );
}
