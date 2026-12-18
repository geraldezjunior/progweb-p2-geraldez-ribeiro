import ItemCliente from './ItemCliente.jsx';

export default function ListaClientes({ clientes }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Clientes cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Nome</th>
            <th scope="col">CPF</th>
            <th scope="col">E-mail</th>
          </tr>
        </thead>
        <tbody>
          {/* Um array de clientes vira um array de <ItemCliente />. A key identifica cada um. */}
          {clientes.map((cliente) => (
            <ItemCliente key={cliente.id} cliente={cliente} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
