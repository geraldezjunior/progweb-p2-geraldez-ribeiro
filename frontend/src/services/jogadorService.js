// Sabe os caminhos de /jogadores na API. Não conhece React.
import { api } from './api.js';

export const listar = (signal) => api.get('/jogadores', signal);
export const criar = (dados) => api.post('/jogadores', dados);
export const atualizar = (id, dados) => api.put(`/jogadores/${id}`, dados);
export const remover = (id) => api.delete(`/jogadores/${id}`);
