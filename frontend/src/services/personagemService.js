// Sabe os caminhos de /personagens na API. Não conhece React.
import { api } from './api.js';

// Sem jogadorId lista todos; com jogadorId usa o filtro da API.
export const listar = (jogadorId, signal) =>
  api.get(jogadorId ? `/personagens?jogadorId=${jogadorId}` : '/personagens', signal);
export const criar = (dados) => api.post('/personagens', dados);
export const atualizar = (id, dados) => api.put(`/personagens/${id}`, dados);
export const remover = (id) => api.delete(`/personagens/${id}`);
