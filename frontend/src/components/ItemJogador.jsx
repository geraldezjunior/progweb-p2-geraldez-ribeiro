// Uma linha da tabela. Só lê o jogador; para remover, avisa o pai (onRemover).
export default function ItemJogador({ jogador, onRemover }) {
  return (
    <tr>
      <td>{jogador.nome}</td>
      <td>{jogador.nick}</td>
      <td className="text-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(jogador)}
        >
          Remover
          <span className="visually-hidden"> {jogador.nome}</span>
        </button>
      </td>
    </tr>
  );
}
