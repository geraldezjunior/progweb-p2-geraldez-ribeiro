// REL_HEURISTICA, problema 3: enquanto salva, o botão diz "Salvando…" e não aceita outro clique.
export default function BotoesFormulario({ editando, ocupado, salvando, onCancelar }) {
  const texto = editando ? 'Salvar alterações' : 'Cadastrar';
  return (
    <div className="d-flex gap-2">
      <button type="submit" className="btn btn-primary" disabled={ocupado}>
        {salvando ? 'Salvando…' : texto}
      </button>
      {editando && (
        <button
          type="button"
          className="btn btn-outline-secondary"
          disabled={ocupado}
          onClick={onCancelar}
        >
          Cancelar
        </button>
      )}
    </div>
  );
}
