import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { api } from '../services/api.js';

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

function toNumber(value) {
  return Number(value || 0);
}

export default function HomePage({ user }) {
  const [produtos, setProdutos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setError('');
      setLoading(true);

      try {
        const [produtosData, pedidosData] = await Promise.all([
          api.listarProdutos(),
          api.listarPedidos(user.id)
        ]);
        setProdutos(produtosData);
        setPedidos(pedidosData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [user.id]);

  const resumo = useMemo(() => {
    const faturamento = pedidos.reduce((total, pedido) => total + toNumber(pedido.valorTotal), 0);
    const estoque = produtos.reduce((total, produto) => total + toNumber(produto.estoque), 0);
    const baixoEstoque = produtos.filter((produto) => toNumber(produto.estoque) <= 5).length;

    return {
      faturamento,
      pedidos: pedidos.length,
      produtos: produtos.length,
      estoque,
      baixoEstoque
    };
  }, [pedidos, produtos]);

  return (
    <section className="page-stack">
      <header className="page-header">
        <div>
          <span className="eyebrow">Painel da loja</span>
          <h1>Bom trabalho, {user.nome}</h1>
          <p>Visao principal da loja, com estoque, produtos e pedidos recentes.</p>
        </div>
      </header>

      <StatusMessage message={error} type="error" />

      <section className="welcome-strip">
        <div>
          <strong>Hoje e um bom dia para cuidar da vitrine.</strong>
          <span>Cadastre novos itens, revise produtos com baixo estoque e acompanhe os pedidos recentes.</span>
        </div>
        <div className="quick-actions">
          <Link className="primary-button" to="/catalogar-produto">Catalogar produto</Link>
          <Link className="secondary-button" to="/produtos">Ver produtos</Link>
        </div>
      </section>

      <div className="metric-grid" aria-busy={loading}>
        <article className="metric positive">
          <span>Faturamento</span>
          <strong>{currencyFormatter.format(resumo.faturamento)}</strong>
        </article>
        <article className="metric">
          <span>Pedidos</span>
          <strong>{resumo.pedidos}</strong>
        </article>
        <article className="metric">
          <span>Produtos</span>
          <strong>{resumo.produtos}</strong>
        </article>
        <article className="metric">
          <span>Itens em estoque</span>
          <strong>{resumo.estoque}</strong>
        </article>
        <article className="metric warning">
          <span>Baixo estoque</span>
          <strong>{resumo.baixoEstoque}</strong>
        </article>
      </div>

      <section className="data-section">
        <div className="section-title">
          <h2>Pedidos recentes</h2>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Quantidade</th>
                <th>Status</th>
                <th>Data</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.slice(0, 8).map((pedido) => (
                <tr key={pedido.id}>
                  <td>{pedido.produtoNome}</td>
                  <td>{pedido.quantidade}</td>
                  <td><StatusBadge status={pedido.status} /></td>
                  <td>{pedido.dataPedido}</td>
                  <td>{currencyFormatter.format(toNumber(pedido.valorTotal))}</td>
                </tr>
              ))}
              {!pedidos.length && (
                <tr>
                  <td colSpan="5">
                    <EmptyState
                      title="Ainda nao ha pedidos"
                      message="Quando um pedido for criado, ele aparece aqui com status, data e total."
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}
