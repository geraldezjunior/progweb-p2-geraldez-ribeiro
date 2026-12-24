// Um campo de formulário completo: label, controle, dica e erro, ligados por id.
// "como" escolhe o controle: 'input' (padrão) ou 'select'.
export default function Campo({ id, rotulo, dica, erro, como: Controle = 'input', ...props }) {
  const base = Controle === 'select' ? 'form-select' : 'form-control';
  const descricao = [dica && `${id}-dica`, erro && `${id}-erro`].filter(Boolean).join(' ');

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">{rotulo}</label>
      <Controle
        id={id}
        className={`${base}${erro ? ' is-invalid' : ''}`}
        aria-invalid={erro ? 'true' : undefined}
        aria-describedby={descricao || undefined}
        {...props}
      />
      {dica && <div id={`${id}-dica`} className="form-text">{dica}</div>}
      {erro && <div id={`${id}-erro`} className="invalid-feedback d-block">⚠ {erro}</div>}
    </div>
  );
}
