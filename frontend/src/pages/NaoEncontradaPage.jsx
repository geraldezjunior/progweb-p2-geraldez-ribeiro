import { Link } from 'react-router';

export default function NaoEncontradaPage() {
  return (
    <>
      <title>Página não encontrada · RPG de Turnos</title>
      <h2>Página não encontrada</h2>
      <p>O endereço não existe. <Link to="/jogadores">Ir para Jogadores</Link></p>
    </>
  );
}
