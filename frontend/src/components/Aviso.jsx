// O resultado das ações aparece aqui e fica até a próxima ação (não some sozinho).
// A região role="status" existe desde o início, mesmo vazia, para o leitor de tela anunciar.
const CLASSE = { sucesso: 'alert-success', erro: 'alert-danger' };
const PREFIXO = { sucesso: 'Pronto: ', erro: 'Erro: ' };

export default function Aviso({ aviso }) {
  return (
    <div className="aviso" role="status" aria-live="polite">
      {aviso && (
        <div className={`alert ${CLASSE[aviso.tipo]}`}>
          {PREFIXO[aviso.tipo]}
          {aviso.texto}
        </div>
      )}
    </div>
  );
}
