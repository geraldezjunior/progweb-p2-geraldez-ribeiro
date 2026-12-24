// Os quatro estados de uma lista: carregando, erro, vazio e sucesso (children).
export default function EstadoLista({ status, erro, vazio, mensagemVazio, onTentar, children }) {
  if (status === 'carregando') {
    return (
      <div className="text-center py-4" role="status">
        <div className="spinner-border text-primary" aria-hidden="true" />
        <p className="mb-0 mt-2">Carregando…</p>
        <p className="text-body-secondary small mb-0">O primeiro acesso pode levar cerca de um minuto.</p>
      </div>
    );
  }

  if (status === 'erro') {
    return (
      <div className="alert alert-danger mb-0" role="alert">
        <p>{erro}</p>
        <button type="button" className="btn btn-danger" onClick={onTentar}>Tentar de novo</button>
      </div>
    );
  }

  if (vazio) {
    return <p className="text-body-secondary text-center py-4 mb-0">{mensagemVazio}</p>;
  }

  return children;
}
