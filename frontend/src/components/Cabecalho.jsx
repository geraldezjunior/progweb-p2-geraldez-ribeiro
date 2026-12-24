import { NavLink } from 'react-router';

// O NavLink marca sozinho a rota atual (classe "active" e aria-current="page").
export default function Cabecalho() {
  return (
    <header className="bg-primary text-white py-3 mb-4">
      <div className="container d-flex flex-wrap align-items-center justify-content-between gap-2">
        <h1 className="h3 mb-0">RPG de Turnos</h1>
        <nav aria-label="Principal">
          <ul className="nav nav-pills">
            <li className="nav-item"><NavLink to="/jogadores" className="nav-link">Jogadores</NavLink></li>
            <li className="nav-item"><NavLink to="/personagens" className="nav-link">Personagens</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
