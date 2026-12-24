import { Navigate, Route, Routes } from 'react-router';
import Cabecalho from './components/Cabecalho.jsx';
import JogadoresPage from './pages/JogadoresPage.jsx';
import NaoEncontradaPage from './pages/NaoEncontradaPage.jsx';
import PersonagensPage from './pages/PersonagensPage.jsx';

// O cabeçalho fica em todas as telas; só o conteúdo do <main> muda com a rota.
export default function App() {
  return (
    <>
      <Cabecalho />
      <main className="container pb-4">
        <Routes>
          <Route path="/" element={<Navigate to="/jogadores" replace />} />
          <Route path="/jogadores" element={<JogadoresPage />} />
          <Route path="/personagens" element={<PersonagensPage />} />
          <Route path="*" element={<NaoEncontradaPage />} />
        </Routes>
      </main>
    </>
  );
}
