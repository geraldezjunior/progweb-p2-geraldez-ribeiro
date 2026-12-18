import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import ListaClientes from './components/ListaClientes.jsx';
import { clientesIniciais } from './data/clientes.js';

export default function App() {
  // Estado: a memória do componente. Mudou o estado, o React desenha de novo.
  const [clientes, setClientes] = useState(clientesIniciais);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }

  function remover(cliente) {
    if (!confirm(`Remover ${cliente.nome}?`)) return;
    // Nunca altere o array que está no estado: crie um novo, agora sem o cliente.
    setClientes(clientes.filter((c) => c.id !== cliente.id));
    setAviso({ tipo: 'sucesso', texto: `cliente ${cliente.nome} removido.` });
  }

  return (
    <>
      <Cabecalho
        titulo="Banco · Painel"
        subtitulo="O painel da Semana 4, agora em React"
      />
      <main className="container">
        <Aviso aviso={aviso} />
        <section aria-labelledby="titulo-lista">
          <div className="card shadow-sm">
            <div className="card-header">
              <h2 id="titulo-lista" className="h5 mb-0">
                Clientes ({clientes.length})
              </h2>
            </div>
            <div className="card-body">
              <ListaClientes clientes={clientes} onRemover={remover} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
