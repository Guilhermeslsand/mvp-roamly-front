import { HashRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { LayoutPrincipal } from './layouts/LayoutPrincipal/LayoutPrincipal';
import { caminhos, itensNavegacao } from './constantes/navegacao';
import { Inicio } from './pages/Inicio/Inicio';
import { DadosViagem } from './pages/DadosViagem/DadosViagem';
import { Preferencias } from './pages/Preferencias/Preferencias';
import { Destinos } from './pages/Destinos/Destinos';
import FlightSearchScreen from './pages/page05';
import FlightCompareScreen from './pages/page06';
import Hospedagem from './pages/page07';
import Passeios from './pages/page08';
import { Page09 } from './pages/page09';
import { Page10 } from './pages/page10';
import { Page11 } from './pages/page11';
import { Page12 } from './pages/page12';
import { Financeiro } from './pages/Financeiro/Financeiro';
import { MinhaConta } from './pages/MinhaConta/MinhaConta';

function Rotas() {
  const navigate = useNavigate();
  function mudarTela(tela: number) {
    const item = itensNavegacao[tela - 1];
    if (item) navigate(item.caminho);
  }

  return (
    <Routes>
      <Route element={<LayoutPrincipal />}>
        <Route
          path={caminhos.inicio}
          element={<Inicio />}
        />
        <Route
          path={caminhos.viagem}
          element={<DadosViagem />}
        />
        <Route
          path={caminhos.preferencias}
          element={<Preferencias />}
        />
        <Route path={caminhos.destinos} element={<Destinos />} />
        <Route path={caminhos.destinosEstilo} element={<Destinos />} />
        <Route
          path={caminhos.voos}
          element={<FlightSearchScreen onMudarTela={mudarTela} />}
        />
        <Route
          path={caminhos.compararVoos}
          element={<FlightCompareScreen onMudarTela={mudarTela} />}
        />
        <Route
          path={caminhos.hoteis}
          element={<Hospedagem onMudarTela={mudarTela} />}
        />
        <Route
          path={caminhos.passeios}
          element={<Passeios onMudarTela={mudarTela} />}
        />
        <Route
          path={caminhos.resumoReserva}
          element={<Page09 onMudarTela={mudarTela} />}
        />
        <Route
          path={caminhos.passageiros}
          element={<Page10 onMudarTela={mudarTela} />}
        />
        <Route
          path={caminhos.pagamento}
          element={<Page11 onMudarTela={mudarTela} />}
        />
        <Route
          path={caminhos.confirmacao}
          element={<Page12 onMudarTela={mudarTela} />}
        />
        <Route path={caminhos.financeiro} element={<Financeiro />} />
        <Route path={caminhos.minhaConta} element={<MinhaConta />} />
        <Route
          path={caminhos.sistemaDesign}
          element={<p>Design System em desenvolvimento.</p>}
        />
        {itensNavegacao
          .filter((_, i) => [12, 14].includes(i))
          .map((item) => (
            <Route
              key={item.id}
              path={item.caminho}
              element={
                <div className="container">
                  <h2>{item.rotulo}</h2>
                  <p>Conteúdo em desenvolvimento.</p>
                </div>
              }
            />
          ))}
        <Route path="*" element={<p>Página não encontrada.</p>} />
      </Route>
    </Routes>
  );
}

export function App() {
  return (
    <HashRouter>
      <Rotas />
    </HashRouter>
  );
}

export default App;