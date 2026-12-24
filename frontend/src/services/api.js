// Único arquivo do projeto que usa fetch. Não conhece React nem as entidades.
const URL_BASE = (import.meta.env.VITE_API_URL ?? 'http://localhost:3000').replace(/\/+$/, '');

async function pedir(caminho, { metodo = 'GET', dados, signal } = {}) {
  const opcoes = { method: metodo, signal };
  if (dados !== undefined) {
    opcoes.headers = { 'Content-Type': 'application/json' };
    opcoes.body = JSON.stringify(dados);
  }

  let resposta;
  try {
    resposta = await fetch(`${URL_BASE}${caminho}`, opcoes);
  } catch (e) {
    if (e.name === 'AbortError') throw e; // foi a própria tela que cancelou
    // O fetch só falha assim quando não houve resposta: servidor parado, sem rede ou CORS.
    throw new Error('O servidor não respondeu. Confira sua conexão e tente de novo.', { cause: e });
  }

  if (resposta.status === 204) return null; // DELETE responde sem corpo

  const corpo = await resposta.json().catch(() => null);
  if (!resposta.ok) {
    // A API sempre devolve { "erro": "mensagem" }: é essa mensagem que aparece na tela.
    throw new Error(corpo?.erro ?? `O servidor respondeu com um erro (${resposta.status}).`);
  }
  return corpo;
}

export const api = {
  get: (caminho, signal) => pedir(caminho, { signal }),
  post: (caminho, dados) => pedir(caminho, { metodo: 'POST', dados }),
  put: (caminho, dados) => pedir(caminho, { metodo: 'PUT', dados }),
  delete: (caminho) => pedir(caminho, { metodo: 'DELETE' }),
};
