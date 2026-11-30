import { HashRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { LayoutPrincipal } from './layouts/LayoutPrincipal/LayoutPrincipal';
import { caminhos, itensNavegacao } from './constantes/navegacao';
import { Inicio } from './pages/Inicio/Inicio';
import { DadosViagem } from './pages/DadosViagem/DadosViagem';
import { Preferencias } from './pages/Preferencias/Preferencias';
import { Destinos } from './pages/Destinos/Destinos';
import { PesquisaVoos } from './pages/PesquisaVoos/PesquisaVoos';
import { CompararVoos} from './pages/CompararVoos/CompararVoos';
import Hospedagem from './pages/page07';
import Passeios from './pages/page08';
import { ResumoReserva } from './pages/Reserva/ResumoReserva/ResumoReserva';
import { Confirmacao } from './pages/Reserva/Confirmação/Confirmacao';
import { Financeiro } from './pages/Financeiro/Financeiro';
import { MinhaConta } from './pages/MinhaConta/MinhaConta';
import { Passageiros } from './pages/Reserva/Passageiros/Passageiros';
import { Pagamento } from './pages/Reserva/Pagamento/Pagamento';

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
          element={<PesquisaVoos />}
        />
        <Route
          path={caminhos.compararVoos}
          element={<CompararVoos onMudarTela={mudarTela} />}
        />
        <Route
          path={caminhos.hoteis}
          element={<Hospedagem onMudarTela={mudarTela} />}
        />
        <Route
          path={caminhos.passeios}
          element={<Passeios onMudarTela={mudarTela} />}
        />
        <Route path={caminhos.resumoReserva} element={<ResumoReserva/>} />
        <Route path={caminhos.passageiros} element={<Passageiros />} />
        <Route path={caminhos.pagamento} element={<Pagamento />} />
        <Route path={caminhos.confirmacao} element={<Confirmacao />} />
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