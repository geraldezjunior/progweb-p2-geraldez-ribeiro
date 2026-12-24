// Regras do jogador do lado do front, as mesmas do jogadorService do backend (Projeto 1).
// Funções puras: não conhecem React, nem DOM, nem fetch.
// O nick repetido não é conferido aqui: só a API sabe todos os nicks, e a mensagem dela aparece na tela.

export const NICK_REGEX = /^\w{3,20}$/;
export const NICK_DICA = '3 a 20 caracteres: letras sem acento, números ou _';

// Devolve um objeto com uma mensagem por campo errado. Objeto vazio = tudo certo.
// REL_HEURISTICA, problema 4: o formulário usa isto para mostrar o erro no próprio campo.
export function validarJogador({ nome, nick }) {
  const n = nome.trim();
  const k = nick.trim();
  const erros = {};
  if (!n) erros.nome = 'Informe o nome.';
  if (!k) erros.nick = 'Informe o nick.';
  else if (!NICK_REGEX.test(k)) erros.nick = `Nick inválido: use ${NICK_DICA}.`;
  return erros;
}

// Transforma os textos do formulário no JSON que a API espera.
export function prepararJogador({ nome, nick }) {
  return { nome: nome.trim(), nick: nick.trim() };
}
