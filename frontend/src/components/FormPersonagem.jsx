import { useRef, useState } from 'react';
import {
  CLASSES,
  NIVEL_DICA,
  prepararPersonagem,
  validarPersonagem,
} from '../services/personagemRegras.js';
import BotoesFormulario from './BotoesFormulario.jsx';
import Campo from './Campo.jsx';

function camposIniciais(personagem, jogadorIdInicial) {
  if (!personagem) return { jogadorId: jogadorIdInicial, nome: '', classe: '', nivel: '1' };
  return {
    jogadorId: String(personagem.jogadorId),
    nome: personagem.nome,
    classe: personagem.classe,
    nivel: String(personagem.nivel),
  };
}

// Serve para cadastrar (sem personagem) e para editar (com personagem).
export default function FormPersonagem({
  personagem,
  jogadores,
  jogadorIdInicial,
  ocupado,
  salvando,
  onSalvar,
  onCancelar,
}) {
  const [campos, setCampos] = useState(() => camposIniciais(personagem, jogadorIdInicial));
  const [tocados, setTocados] = useState({});
  const form = useRef(null);

  // REL_HEURISTICA, problema 4: o nível fora de 1 a 100 é avisado no próprio campo.
  const erros = validarPersonagem(campos);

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
      setTocados({ jogadorId: true, nome: true, classe: true, nivel: true });
      form.current.elements[primeiroErro].focus();
      return;
    }
    const deuCerto = await onSalvar(prepararPersonagem(campos));
    if (deuCerto && !personagem) {
      setCampos(camposIniciais(null, campos.jogadorId)); // mantém o jogador escolhido
      setTocados({});
    }
  }

  return (
    <form ref={form} onSubmit={enviar} noValidate>
      <Campo
        como="select"
        id="per-jogador"
        name="jogadorId"
        rotulo="Jogador"
        value={campos.jogadorId}
        onChange={mudar}
        onBlur={sair}
        erro={tocados.jogadorId && erros.jogadorId}
      >
        <option value="">Selecione um jogador</option>
        {jogadores.map((j) => (
          <option key={j.id} value={j.id}>{j.nick} ({j.nome})</option>
        ))}
      </Campo>
      <Campo
        id="per-nome"
        name="nome"
        rotulo="Nome do personagem"
        autoComplete="off"
        autoFocus={Boolean(personagem)}
        value={campos.nome}
        onChange={mudar}
        onBlur={sair}
        erro={tocados.nome && erros.nome}
      />
      <Campo
        como="select"
        id="per-classe"
        name="classe"
        rotulo="Classe"
        value={campos.classe}
        onChange={mudar}
        onBlur={sair}
        dica="Vida, mana, ataque e defesa são definidos pela classe."
        erro={tocados.classe && erros.classe}
      >
        <option value="">Selecione uma classe</option>
        {Object.entries(CLASSES).map(([valor, texto]) => (
          <option key={valor} value={valor}>{texto}</option>
        ))}
      </Campo>
      <Campo
        id="per-nivel"
        name="nivel"
        rotulo="Nível"
        type="number"
        min={1}
        max={100}
        step={1}
        value={campos.nivel}
        onChange={mudar}
        onBlur={sair}
        dica={NIVEL_DICA}
        erro={tocados.nivel && erros.nivel}
      />
      <BotoesFormulario
        editando={Boolean(personagem)}
        ocupado={ocupado}
        salvando={salvando}
        onCancelar={onCancelar}
      />
    </form>
  );
}
