import { CLASSES } from '../services/personagemRegras.js';
import BotoesItem from './BotoesItem.jsx';

export default function ItemPersonagem({
  personagem,
  dono,
  ocupado,
  removendo,
  onEditar,
  onRemover,
}) {
  return (
    <tr>
      <td>{personagem.nome}</td>
      <td>{dono?.nick ?? '—'}</td>
      <td>{CLASSES[personagem.classe] ?? personagem.classe}</td>
      <td>{personagem.nivel}</td>
      <td>{personagem.hp}</td>
      <td>{personagem.mp}</td>
      <td>{personagem.ataque}</td>
      <td>{personagem.defesa}</td>
      <td>
        <BotoesItem
          nome={`personagem ${personagem.nome}`}
          ocupado={ocupado}
          removendo={removendo}
          onEditar={() => onEditar(personagem)}
          onRemover={() => onRemover(personagem)}
        />
      </td>
    </tr>
  );
}
