import { useRef, useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormJogador from './components/FormJogador.jsx';
import ListaJogadores from './components/ListaJogadores.jsx';
import { jogadoresIniciais } from './data/jogadores.js';
import { nickEmUso, prepararJogador } from './services/jogadorRegras.js';

export default function App() {
  const [jogadores, setJogadores] = useState(jogadoresIniciais);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }
  const tituloLista = useRef(null);

  // Devolve true se cadastrou e false se não, para o formulário saber se pode limpar.
  function cadastrar(campos) {
    try {
      const dados = prepararJogador(campos);
      if (nickEmUso(jogadores, dados.nick)) {
        throw new Error(`O nick "${dados.nick}" já está em uso. Escolha outro.`);
      }
      const id = Math.max(0, ...jogadores.map((j) => j.id)) + 1;
      // Nunca altere o array que está no estado: crie um novo, com o jogador no fim.
      setJogadores([...jogadores, { id, ...dados }]);
      setAviso({ tipo: 'sucesso', texto: `jogador ${dados.nome} cadastrado.` });
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
      return false;
    }
  }

  function remover(jogador) {
    if (!confirm(`Remover o jogador ${jogador.nome} (${jogador.nick})?`)) return;
    // De novo um array novo, agora sem o jogador.
    setJogadores(jogadores.filter((j) => j.id !== jogador.id));
    setAviso({ tipo: 'sucesso', texto: `jogador ${jogador.nome} removido.` });
    // Semana 6: o botão clicado some; o foco vai para o título da lista em vez de se perder.
    tituloLista.current.focus();
  }

  return (
    <>
      <Cabecalho titulo="RPG · Jogadores" subtitulo="Cadastro de jogadores" />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form" className="h5 mb-0">Novo jogador</h2>
              </div>
              <div className="card-body">
                <FormJogador onCadastrar={cadastrar} />
              </div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0" tabIndex={-1} ref={tituloLista}>
                  Jogadores ({jogadores.length})
                </h2>
              </div>
              <div className="card-body">
                <ListaJogadores jogadores={jogadores} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
