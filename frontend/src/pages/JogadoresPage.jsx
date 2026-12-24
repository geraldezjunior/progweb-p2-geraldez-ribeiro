import { useEffect, useRef, useState } from 'react';
import Aviso from '../components/Aviso.jsx';
import EstadoLista from '../components/EstadoLista.jsx';
import FormJogador from '../components/FormJogador.jsx';
import ListaJogadores from '../components/ListaJogadores.jsx';
import * as jogadorService from '../services/jogadorService.js';
import * as personagemService from '../services/personagemService.js';

export default function JogadoresPage() {
  const [jogadores, setJogadores] = useState([]);
  const [personagens, setPersonagens] = useState([]); // só para contar os de cada jogador
  const [status, setStatus] = useState('carregando'); // carregando | erro | sucesso
  const [erro, setErro] = useState('');
  const [versao, setVersao] = useState(0); // aumentar a versão busca a lista de novo

  const [editando, setEditando] = useState(null); // null = cadastrando
  const [salvando, setSalvando] = useState(false);
  const [removendoId, setRemovendoId] = useState(null);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }
  const tituloLista = useRef(null);

  const ocupado = salvando || removendoId !== null;

  useEffect(() => {
    const controle = new AbortController();

    async function buscar() {
      try {
        const [listaJogadores, listaPersonagens] = await Promise.all([
          jogadorService.listar(controle.signal),
          personagemService.listar(null, controle.signal),
        ]);
        if (controle.signal.aborted) return;
        setJogadores(listaJogadores);
        setPersonagens(listaPersonagens);
        setStatus('sucesso');
      } catch (e) {
        if (controle.signal.aborted) return; // a tela cancelou: não é um erro
        setErro(e.message);
        setStatus('erro');
      }
    }

    buscar();
    return () => controle.abort();
  }, [versao]);

  function recarregar() {
    setVersao((v) => v + 1);
  }

  function tentarDeNovo() {
    setStatus('carregando');
    recarregar();
  }

  // Devolve true se a API aceitou, para o formulário saber se pode limpar os campos.
  async function salvar(dados) {
    setSalvando(true);
    setAviso(null);
    try {
      if (editando) {
        await jogadorService.atualizar(editando.id, dados);
      } else {
        await jogadorService.criar(dados);
      }
      const acao = editando ? 'atualizado' : 'cadastrado';
      setAviso({ tipo: 'sucesso', texto: `jogador ${dados.nome} ${acao}.` });
      setEditando(null);
      recarregar();
      tituloLista.current?.focus();
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message }); // a mensagem da regra vem da API
      return false;
    } finally {
      setSalvando(false);
    }
  }

  async function remover(jogador) {
    if (!confirm(`Remover o jogador ${jogador.nome} (${jogador.nick})?`)) return;
    setRemovendoId(jogador.id);
    setAviso(null);
    try {
      await jogadorService.remover(jogador.id);
      setJogadores((lista) => lista.filter((j) => j.id !== jogador.id));
      if (editando?.id === jogador.id) setEditando(null);
      setAviso({ tipo: 'sucesso', texto: `jogador ${jogador.nome} removido.` });
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
    } finally {
      setRemovendoId(null);
      recarregar();
      // O botão clicado some ou foi desabilitado: o foco vai para o título da lista.
      tituloLista.current?.focus();
    }
  }

  function editar(jogador) {
    setAviso(null);
    setEditando(jogador);
  }

  function cancelar() {
    setEditando(null);
    tituloLista.current.focus();
  }

  return (
    <>
      <title>Jogadores · RPG de Turnos</title>
      <h2 className="mb-3">Jogadores</h2>
      <Aviso aviso={aviso} />
      <div className="row g-4">
        <section className="col-lg-4" aria-labelledby="titulo-form">
          <div className="card shadow-sm">
            <div className="card-header">
              <h3 id="titulo-form" className="h5 mb-0">
                {editando ? `Editando ${editando.nick}` : 'Novo jogador'}
              </h3>
            </div>
            <div className="card-body">
              {/* Trocar a key faz o React montar outro formulário, já com os dados do jogador. */}
              <FormJogador
                key={editando?.id ?? 'novo'}
                jogador={editando}
                ocupado={ocupado}
                salvando={salvando}
                onSalvar={salvar}
                onCancelar={cancelar}
              />
            </div>
          </div>
        </section>
        <section className="col-lg-8" aria-labelledby="titulo-lista">
          <div className="card shadow-sm">
            <div className="card-header">
              <h3 id="titulo-lista" className="h5 mb-0" tabIndex={-1} ref={tituloLista}>
                Lista de jogadores{status === 'sucesso' && ` (${jogadores.length})`}
              </h3>
            </div>
            <div className="card-body">
              <EstadoLista
                status={status}
                erro={erro}
                vazio={jogadores.length === 0}
                mensagemVazio="Nenhum jogador ainda. Cadastre o primeiro no formulário."
                onTentar={tentarDeNovo}
              >
                <ListaJogadores
                  jogadores={jogadores}
                  personagens={personagens}
                  ocupado={ocupado}
                  removendoId={removendoId}
                  onEditar={editar}
                  onRemover={remover}
                />
              </EstadoLista>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
