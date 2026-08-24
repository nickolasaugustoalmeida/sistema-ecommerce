const labels = {
  ABERTO: 'Aberto',
  PAGO: 'Pago',
  ENVIADO: 'Enviado',
  CANCELADO: 'Cancelado'
};

export default function StatusBadge({ status }) {
  return (
    <span className={`badge status-${String(status).toLowerCase()}`}>
      {labels[status] || status}
    </span>
  );
}
