import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import Aviso from '../components/Aviso.jsx';
import Campo from '../components/Campo.jsx';
import EstadoLista from '../components/EstadoLista.jsx';
import FormPersonagem from '../components/FormPersonagem.jsx';
import ListaPersonagens from '../components/ListaPersonagens.jsx';
import * as jogadorService from '../services/jogadorService.js';
import * as personagemService from '../services/personagemService.js';

const INICIO = { status: 'carregando', filtro: null, jogadores: [], personagens: [], erro: '' };

export default function PersonagensPage() {
  // O filtro mora na URL (/personagens?jogadorId=1): sobrevive ao recarregar e ao Voltar.
  const [parametros, setParametros] = useSearchParams();
  const parametro = parametros.get('jogadorId') ?? '';
  const filtro = /^\d+$/.test(parametro) ? parametro : '';

  const [busca, setBusca] = useState(INICIO); // o resultado e o filtro a que ele pertence
  const [versao, setVersao] = useState(0); // aumentar a versão busca a lista de novo

  const [editando, setEditando] = useState(null); // null = cadastrando
  const [salvando, setSalvando] = useState(false);
  const [removendoId, setRemovendoId] = useState(null);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }
  const tituloLista = useRef(null);

  const ocupado = salvando || removendoId !== null;
  const { jogadores, personagens, erro } = busca;
  // Se o resultado guardado é de outro filtro, o novo ainda está a caminho.
  const status = busca.filtro === filtro ? busca.status : 'carregando';

  useEffect(() => {
    const controle = new AbortController();

    async function buscar() {
      try {
        const [listaJogadores, listaPersonagens] = await Promise.all([
          jogadorService.listar(controle.signal),
          personagemService.listar(filtro, controle.signal),
        ]);
        if (controle.signal.aborted) return;
        setBusca({
          status: 'sucesso',
          filtro,
          jogadores: listaJogadores,
          personagens: listaPersonagens,
          erro: '',
        });
      } catch (e) {
        if (controle.signal.aborted) return; // a tela cancelou: não é um erro
        setBusca((anterior) => ({ ...anterior, status: 'erro', filtro, erro: e.message }));
      }
    }

    buscar();
    return () => controle.abort();
  }, [filtro, versao]);

  function recarregar() {
    setVersao((v) => v + 1);
  }

  function tentarDeNovo() {
    setBusca((anterior) => ({ ...anterior, status: 'carregando' }));
    recarregar();
  }

  function filtrar(evento) {
    const jogadorId = evento.target.value;
    setAviso(null);
    setEditando(null);
    setParametros(jogadorId ? { jogadorId } : {});
  }

  // Devolve true se a API aceitou, para o formulário saber se pode limpar os campos.
  async function salvar(dados) {
    setSalvando(true);
    setAviso(null);
    try {
      if (editando) {
        await personagemService.atualizar(editando.id, dados);
      } else {
        await personagemService.criar(dados);
      }
      const acao = editando ? 'atualizado' : 'cadastrado';
      setAviso({ tipo: 'sucesso', texto: `personagem ${dados.nome} ${acao}.` });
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

  async function remover(personagem) {
    if (!confirm(`Remover o personagem ${personagem.nome}?`)) return;
    setRemovendoId(personagem.id);
    setAviso(null);
    try {
      await personagemService.remover(personagem.id);
      setBusca((anterior) => ({
        ...anterior,
        personagens: anterior.personagens.filter((p) => p.id !== personagem.id),
      }));
      if (editando?.id === personagem.id) setEditando(null);
      setAviso({ tipo: 'sucesso', texto: `personagem ${personagem.nome} removido.` });
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
    } finally {
      setRemovendoId(null);
      recarregar();
      // O botão clicado some ou foi desabilitado: o foco vai para o título da lista.
      tituloLista.current?.focus();
    }
  }

  function editar(personagem) {
    setAviso(null);
    setEditando(personagem);
  }

  function cancelar() {
    setEditando(null);
    tituloLista.current.focus();
  }

  return (
    <>
      <title>Personagens · RPG de Turnos</title>
      <h2 className="mb-3">Personagens</h2>
      <Aviso aviso={aviso} />
      <div className="row g-4">
        <section className="col-lg-4" aria-labelledby="titulo-form">
          <div className="card shadow-sm">
            <div className="card-header">
              <h3 id="titulo-form" className="h5 mb-0">
                {editando ? `Editando ${editando.nome}` : 'Novo personagem'}
              </h3>
            </div>
            <div className="card-body">
              {/* Trocar a key faz o React montar outro formulário, já com os dados certos. */}
              <FormPersonagem
                key={editando ? `editar-${editando.id}` : `novo-${filtro}`}
                personagem={editando}
                jogadores={jogadores}
                jogadorIdInicial={filtro}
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
                Lista de personagens{status === 'sucesso' && ` (${personagens.length})`}
              </h3>
            </div>
            <div className="card-body">
              <Campo
                como="select"
                id="filtro-jogador"
                rotulo="Mostrar personagens de"
                value={filtro}
                onChange={filtrar}
                disabled={ocupado}
              >
                <option value="">Todos os jogadores</option>
                {jogadores.map((j) => (
                  <option key={j.id} value={j.id}>{j.nick} ({j.nome})</option>
                ))}
              </Campo>
              <EstadoLista
                status={status}
                erro={erro}
                vazio={personagens.length === 0}
                mensagemVazio={
                  filtro
                    ? 'Este jogador ainda não tem personagens.'
                    : 'Nenhum personagem ainda. Cadastre o primeiro no formulário.'
                }
                onTentar={tentarDeNovo}
              >
                <ListaPersonagens
                  personagens={personagens}
                  jogadores={jogadores}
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
