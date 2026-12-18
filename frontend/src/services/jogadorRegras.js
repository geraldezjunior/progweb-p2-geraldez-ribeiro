// Regras do jogador do lado do front, as mesmas do jogadorService do backend (Projeto 1).
// Funções puras: não conhecem React, nem DOM, nem fetch.

export const NICK_REGEX = /^\w{3,20}$/;
export const NICK_DICA = '3 a 20 caracteres: letras sem acento, números ou _';

// Devolve um objeto com uma mensagem por campo errado. Objeto vazio = tudo certo.
// REL_HEURISTICA, problema 4: o formulário usa isto para mostrar o erro no próprio campo.
export function validarJogador({ nome, nick }) {
  const n = (nome ?? '').trim();
  const k = (nick ?? '').trim();
  const erros = {};
  if (!n) erros.nome = 'Informe o nome.';
  if (!k) erros.nick = 'Informe o nick.';
  else if (!NICK_REGEX.test(k)) erros.nick = `Nick inválido: use ${NICK_DICA}.`;
  return erros;
}

// Limpa e valida o que veio do formulário. Se algo estiver errado, lança um Error.
export function prepararJogador(campos) {
  const erros = validarJogador(campos);
  const primeiro = Object.values(erros)[0];
  if (primeiro) throw new Error(primeiro);
  return { nome: campos.nome.trim(), nick: campos.nick.trim() };
}

// O backend compara o nick sem diferenciar maiúsculas (COLLATE NOCASE). Aqui também.
export function nickEmUso(jogadores, nick) {
  const alvo = nick.toLowerCase();
  return jogadores.some((j) => j.nick.toLowerCase() === alvo);
}
