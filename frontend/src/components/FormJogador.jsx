import { useRef, useState } from 'react';
import { NICK_DICA, validarJogador } from '../services/jogadorRegras.js';

// Formulário controlado: o que está em cada campo mora no estado.
// REL_HEURISTICA, problema 4: a regra da dica é aplicada no próprio campo.
// O erro aparece embaixo do campo assim que ele perde o foco, e não só depois de enviar.
export default function FormJogador({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [nick, setNick] = useState('');
  const [tocados, setTocados] = useState({}); // campos que o usuário já visitou
  const nomeRef = useRef(null);
  const nickRef = useRef(null);

  const erros = validarJogador({ nome, nick });
  // Só mostra o erro de um campo depois que ele foi visitado (ou houve tentativa de envio).
  const erroNome = tocados.nome && erros.nome;
  const erroNick = tocados.nick && erros.nick;

  function sair(evento) {
    setTocados({ ...tocados, [evento.target.name]: true });
  }

  function handleSubmit(evento) {
    evento.preventDefault();
    const deuCerto = onCadastrar({ nome, nick });
    if (deuCerto) {
      setNome('');
      setNick('');
      setTocados({});
      nomeRef.current.focus();
      return;
    }
    // Não deu certo: mostra os erros nos campos e leva o foco ao primeiro com problema.
    setTocados({ nome: true, nick: true });
    if (erros.nome) nomeRef.current.focus();
    else nickRef.current.focus();
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="jog-nome" className="form-label">Nome</label>
        <input
          id="jog-nome"
          name="nome"
          type="text"
          ref={nomeRef}
          className={`form-control${erroNome ? ' is-invalid' : ''}`}
          autoComplete="name"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          onBlur={sair}
          aria-invalid={erroNome ? 'true' : undefined}
          aria-describedby={erroNome ? 'jog-nome-erro' : undefined}
        />
        {erroNome && (
          <div id="jog-nome-erro" className="invalid-feedback">⚠ {erros.nome}</div>
        )}
      </div>
      <div className="mb-3">
        <label htmlFor="jog-nick" className="form-label">Nick</label>
        <input
          id="jog-nick"
          name="nick"
          type="text"
          ref={nickRef}
          className={`form-control${erroNick ? ' is-invalid' : ''}`}
          autoComplete="username"
          maxLength={20}
          value={nick}
          onChange={(evento) => setNick(evento.target.value)}
          onBlur={sair}
          aria-invalid={erroNick ? 'true' : undefined}
          aria-describedby={erroNick ? 'jog-nick-dica jog-nick-erro' : 'jog-nick-dica'}
        />
        <div id="jog-nick-dica" className="form-text">{NICK_DICA}</div>
        {erroNick && (
          <div id="jog-nick-erro" className="invalid-feedback d-block">⚠ {erros.nick}</div>
        )}
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar</button>
    </form>
  );
}
