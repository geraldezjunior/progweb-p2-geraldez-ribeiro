import { formatarCpf } from '../services/clienteRegras.js';

// Uma linha da tabela. Recebe UM cliente por props e só lê: props são somente leitura.
export default function ItemCliente({ cliente }) {
  return (
    <tr>
      <td>{cliente.id}</td>
      <td>{cliente.nome}</td>
      <td className="text-nowrap">{formatarCpf(cliente.cpf)}</td>
      <td>{cliente.email ?? '—'}</td>
    </tr>
  );
}
