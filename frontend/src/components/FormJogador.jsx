import { useRef, useState } from 'react';
import { NICK_DICA, prepararJogador, validarJogador } from '../services/jogadorRegras.js';
import BotoesFormulario from './BotoesFormulario.jsx';
import Campo from './Campo.jsx';

const VAZIO = { nome: '', nick: '' };

// Serve para cadastrar (sem jogador) e para editar (com jogador).
// useState só lê o valor inicial na montagem: por isso a página troca a key ao mudar de jogador.
export default function FormJogador({ jogador, ocupado, salvando, onSalvar, onCancelar }) {
  const [campos, setCampos] = useState(
    jogador ? { nome: jogador.nome, nick: jogador.nick } : VAZIO,
  );
  const [tocados, setTocados] = useState({}); // campos que o usuário já visitou
  const form = useRef(null);

  // REL_HEURISTICA, problema 4: o erro aparece embaixo do campo quando ele perde o foco.
  const erros = validarJogador(campos);

  function mudar({ target }) {
    setCampos({ ...campos, [target.name]: target.value });
  }

  function sair({ target }) {
    setTocados({ ...tocados, [target.name]: true });
  }

  async function enviar(evento) {
    evento.preventDefault();
    const [primeiroErro] = Object.keys(erros);
    if (primeiroErro) {
      setTocados({ nome: true, nick: true });
      form.current.elements[primeiroErro].focus();
      return;
    }
    const deuCerto = await onSalvar(prepararJogador(campos));
    if (deuCerto && !jogador) {
      setCampos(VAZIO);
      setTocados({});
    }
  }

  return (
    <form ref={form} onSubmit={enviar} noValidate>
      <Campo
        id="jog-nome"
        name="nome"
        rotulo="Nome"
        autoComplete="off"
        autoFocus={Boolean(jogador)}
        value={campos.nome}
        onChange={mudar}
        onBlur={sair}
        erro={tocados.nome && erros.nome}
      />
      <Campo
        id="jog-nick"
        name="nick"
        rotulo="Nick"
        autoComplete="off"
        maxLength={20}
        value={campos.nick}
        onChange={mudar}
        onBlur={sair}
        dica={NICK_DICA}
        erro={tocados.nick && erros.nick}
      />
      <BotoesFormulario
        editando={Boolean(jogador)}
        ocupado={ocupado}
        salvando={salvando}
        onCancelar={onCancelar}
      />
    </form>
  );
}
