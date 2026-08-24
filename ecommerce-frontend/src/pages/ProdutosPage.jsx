import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { api } from '../services/api.js';

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState([]);
  const [busca, setBusca] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    async function loadProdutos() {
      setError('');
      setLoading(true);

      try {
        setProdutos(await api.listarProdutos());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProdutos();
  }, []);

  const produtosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    if (!termo) {
      return produtos;
    }

    return produtos.filter((produto) => (
      produto.nome.toLowerCase().includes(termo)
      || produto.categoria.toLowerCase().includes(termo)
      || produto.descricao.toLowerCase().includes(termo)
    ));
  }, [busca, produtos]);

  async function handleDelete(produto) {
    const confirmed = window.confirm(`Remover "${produto.nome}" do catalogo?`);

    if (!confirmed) {
      return;
    }

    setMessage('');
    setError('');
    setDeletingId(produto.id);

    try {
      await api.removerProduto(produto.id);
      setProdutos((current) => current.filter((item) => item.id !== produto.id));
      setMessage('Produto removido do catalogo.');
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="page-stack">
      <header className="page-header">
        <div>
          <span className="eyebrow">Vitrine</span>
          <h1>Produtos cadastrados</h1>
          <p>Veja o catálogo de produtos cadastrados</p>
        </div>
        <Link className="primary-button" to="/catalogar-produto">Novo produto</Link>
      </header>

      <StatusMessage message={message} />
      <StatusMessage message={error} type="error" />

      <section className="data-section">
        <div className="toolbar">
          <label className="search-field">
            Buscar no catalogo
            <input
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
              placeholder="Nome, categoria ou descricao"
            />
          </label>
          <span className="result-count">
            {produtosFiltrados.length} {produtosFiltrados.length === 1 ? 'produto' : 'produtos'}
          </span>
        </div>

        {loading && <p className="muted-text">Carregando produtos...</p>}

        {!loading && produtosFiltrados.length > 0 && (
          <div className="product-grid">
            {produtosFiltrados.map((produto) => {
              const estoque = Number(produto.estoque);
              const estoqueBaixo = estoque <= 5;

              return (
                <article className="product-card" key={produto.id}>
                  <div className="product-card-top">
                    <span className="category-pill">{produto.categoria}</span>
                    <span className={estoqueBaixo ? 'stock-badge low' : 'stock-badge'}>
                      {estoqueBaixo ? 'Baixo estoque' : 'Disponivel'}
                    </span>
                  </div>
                  <div>
                    <h2>{produto.nome}</h2>
                    <p>{produto.descricao}</p>
                  </div>
                  <div className="product-card-footer">
                    <strong>{currencyFormatter.format(Number(produto.preco))}</strong>
                    <span>{estoque} em estoque</span>
                  </div>
                  <div className="product-card-actions">
                    <button
                      className="danger-button"
                      type="button"
                      onClick={() => handleDelete(produto)}
                      disabled={deletingId === produto.id}
                    >
                      {deletingId === produto.id ? 'Removendo...' : 'Remover produto'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {!loading && !produtosFiltrados.length && (
          <EmptyState
            title={produtos.length ? 'Nenhum produto encontrado' : 'Catalogo vazio'}
            message={produtos.length ? 'Tente buscar por outro nome ou categoria.' : 'Cadastre o primeiro produto para montar a vitrine da loja.'}
          />
        )}
      </section>
    </section>
  );
}
