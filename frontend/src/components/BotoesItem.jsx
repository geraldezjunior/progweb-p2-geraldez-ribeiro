// Editar e Remover de uma linha. O nome do item vai no aria-label (REL_HEURISTICA, problema 2).
// Problema 3: enquanto remove, o botão diz "Removendo…" e não aceita outro clique.
export default function BotoesItem({ nome, ocupado, removendo, bloqueado, onEditar, onRemover }) {
  return (
    <div className="d-flex gap-2 justify-content-end">
      <button
        type="button"
        className="btn btn-sm btn-outline-secondary"
        aria-label={`Editar ${nome}`}
        disabled={ocupado}
        onClick={onEditar}
      >
        Editar
      </button>
      <button
        type="button"
        className="btn btn-sm btn-outline-danger"
        aria-label={removendo ? `Removendo ${nome}…` : `Remover ${nome}`}
        disabled={ocupado || bloqueado}
        onClick={onRemover}
      >
        {removendo ? 'Removendo…' : 'Remover'}
      </button>
    </div>
  );
}
