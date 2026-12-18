import ItemJogador from './ItemJogador.jsx';

export default function ListaJogadores({ jogadores, onRemover }) {
  if (jogadores.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhum jogador ainda. Cadastre o primeiro no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Jogadores cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">Nome</th>
            <th scope="col">Nick</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {jogadores.map((jogador) => (
            <ItemJogador key={jogador.id} jogador={jogador} onRemover={onRemover} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
