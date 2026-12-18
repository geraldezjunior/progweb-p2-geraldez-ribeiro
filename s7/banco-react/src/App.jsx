import Cabecalho from './components/Cabecalho.jsx';
import ListaClientes from './components/ListaClientes.jsx';
import { clientesIniciais } from './data/clientes.js';

// Versão estática: os dados vêm de um arquivo e ainda não mudam (sem estado).
export default function App() {
  const clientes = clientesIniciais;

  return (
    <>
      <Cabecalho
        titulo="Banco · Painel"
        subtitulo="O painel da Semana 4, agora em React"
      />
      <main className="container">
        <section aria-labelledby="titulo-lista">
          <div className="card shadow-sm">
            <div className="card-header">
              <h2 id="titulo-lista" className="h5 mb-0">
                Clientes ({clientes.length})
              </h2>
            </div>
            <div className="card-body">
              <ListaClientes clientes={clientes} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
