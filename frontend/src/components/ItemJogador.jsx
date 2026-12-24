import { Link } from 'react-router';
import BotoesItem from './BotoesItem.jsx';

// REL_HEURISTICA, problema 5: com personagens, o Remover já nasce desabilitado e explicado,
// com um link para a lista deles. A regra aparece antes do clique, não depois.
export default function ItemJogador({ jogador, total, ocupado, removendo, onEditar, onRemover }) {
  return (
    <tr>
      <td>{jogador.nome}</td>
      <td>{jogador.nick}</td>
      <td>
        <Link
          to={`/personagens?jogadorId=${jogador.id}`}
          aria-label={`Ver personagens de ${jogador.nome} (${total})`}
        >
          {total === 1 ? '1 personagem' : `${total} personagens`}
        </Link>
      </td>
      <td className="text-end">
        <BotoesItem
          nome={`jogador ${jogador.nome}`}
          ocupado={ocupado}
          removendo={removendo}
          bloqueado={total > 0}
          onEditar={() => onEditar(jogador)}
          onRemover={() => onRemover(jogador)}
        />
        {total > 0 && (
          <div className="form-text">Para remover, apague antes os personagens.</div>
        )}
      </td>
    </tr>
  );
}
