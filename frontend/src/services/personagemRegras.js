// Regras do personagem do lado do front, as mesmas do personagemService do backend (Projeto 1).
// Funções puras: não conhecem React, nem DOM, nem fetch.

export const CLASSES = { guerreiro: 'Guerreiro', mago: 'Mago' };
export const NIVEL_DICA = 'Número inteiro de 1 a 100';

// REL_HEURISTICA, problema 4: o nível inválido é barrado no campo, antes do envio.
export function validarPersonagem({ nome, classe, nivel, jogadorId }) {
  const numero = Number(nivel);
  const erros = {};
  if (!jogadorId) erros.jogadorId = 'Escolha o jogador.';
  if (!nome.trim()) erros.nome = 'Informe o nome.';
  if (!classe) erros.classe = 'Escolha a classe.';
  if (!Number.isInteger(numero) || numero < 1 || numero > 100) {
    erros.nivel = `Nível inválido: use um ${NIVEL_DICA.toLowerCase()}.`;
  }
  return erros;
}

// Os campos do formulário são textos; a API espera nivel e jogadorId como números.
export function prepararPersonagem({ nome, classe, nivel, jogadorId }) {
  return { nome: nome.trim(), classe, nivel: Number(nivel), jogadorId: Number(jogadorId) };
}
