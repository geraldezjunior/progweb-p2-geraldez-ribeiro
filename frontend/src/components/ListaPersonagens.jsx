import ItemPersonagem from './ItemPersonagem.jsx';

export default function ListaPersonagens({
  personagens,
  jogadores,
  ocupado,
  removendoId,
  onEditar,
  onRemover,
}) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Personagens cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">Nome</th>
            <th scope="col">Jogador</th>
            <th scope="col">Classe</th>
            <th scope="col">Nível</th>
            <th scope="col">Vida</th>
            <th scope="col">Mana</th>
            <th scope="col">Ataque</th>
            <th scope="col">Defesa</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {personagens.map((personagem) => (
            <ItemPersonagem
              key={personagem.id}
              personagem={personagem}
              dono={jogadores.find((j) => j.id === personagem.jogadorId)}
              ocupado={ocupado}
              removendo={removendoId === personagem.id}
              onEditar={onEditar}
              onRemover={onRemover}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
