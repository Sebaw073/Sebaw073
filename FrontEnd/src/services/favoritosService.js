import { api } from './api'

export const favoritosService = {
  getAll: () => api.get('/favoritos'),
  add: (productId) => api.post(`/favoritos/${productId}`),
  remove: (productId) => api.del(`/favoritos/${productId}`),
}
