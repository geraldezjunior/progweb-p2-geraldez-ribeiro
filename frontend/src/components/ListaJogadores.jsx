import ItemJogador from './ItemJogador.jsx';

export default function ListaJogadores({
  jogadores,
  personagens,
  ocupado,
  removendoId,
  onEditar,
  onRemover,
}) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Jogadores cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">Nome</th>
            <th scope="col">Nick</th>
            <th scope="col">Personagens</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {jogadores.map((jogador) => (
            <ItemJogador
              key={jogador.id}
              jogador={jogador}
              total={personagens.filter((p) => p.jogadorId === jogador.id).length}
              ocupado={ocupado}
              removendo={removendoId === jogador.id}
              onEditar={onEditar}
              onRemover={onRemover}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
