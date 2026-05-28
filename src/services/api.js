const API_URL = `${import.meta.env.VITE_API_BASE_URL}/products`;

export const apiService = {
  // GET: Listar todos o filtrar por categoría
  getAll: async (categoria = "") => {
    const url = categoria ? `${API_URL}?categoria=${categoria}` : API_URL;
    const response = await fetch(url);
    return await response.json();
  },

  // POST: Crear nuevo plato
  create: async (product) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    return await response.json();
  },

  // PUT: Actualizar plato existente
  update: async (id, product) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    return await response.json();
  },

  // DELETE: Eliminar plato
  delete: async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  }
};