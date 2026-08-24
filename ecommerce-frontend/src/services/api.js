const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });

  const payload = response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    const fieldErrors = payload?.campos ? Object.values(payload.campos).join(' ') : '';
    const message = [payload?.mensagem || 'Erro ao acessar a API', fieldErrors].filter(Boolean).join(' ');
    throw new Error(message);
  }

  return payload;
}

function queryByCliente(path, clienteId) {
  return clienteId ? `${path}?clienteId=${clienteId}` : path;
}

export const api = {
  login(data) {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  listarClientes() {
    return apiRequest('/clientes');
  },
  criarCliente(data) {
    return apiRequest('/clientes', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  atualizarCliente(id, data) {
    return apiRequest(`/clientes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },
  removerCliente(id) {
    return apiRequest(`/clientes/${id}`, { method: 'DELETE' });
  },

  listarProdutos() {
    return apiRequest('/produtos');
  },
  criarProduto(data) {
    return apiRequest('/produtos', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  atualizarProduto(id, data) {
    return apiRequest(`/produtos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },
  removerProduto(id) {
    return apiRequest(`/produtos/${id}`, { method: 'DELETE' });
  },

  listarPedidos(clienteId) {
    return apiRequest(queryByCliente('/pedidos', clienteId));
  },
  criarPedido(data) {
    return apiRequest('/pedidos', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  atualizarPedido(id, data) {
    return apiRequest(`/pedidos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },
  removerPedido(id) {
    return apiRequest(`/pedidos/${id}`, { method: 'DELETE' });
  }
};
