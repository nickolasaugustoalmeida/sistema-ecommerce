import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="not-found">
      <section>
        <h1>Pagina nao encontrada</h1>
        <Link className="primary-button" to="/">
          Voltar
        </Link>
      </section>
    </main>
  );
}
