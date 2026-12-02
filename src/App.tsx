import {
  HashRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';
import { LayoutPrincipal } from './layouts/LayoutPrincipal/LayoutPrincipal';
import { caminhos } from './constantes/navegacao';
import { Inicio } from './pages/Inicio/Inicio';
import { DadosViagem } from './pages/DadosViagem/DadosViagem';
import { Preferencias } from './pages/Preferencias/Preferencias';
import { Destinos } from './pages/Destinos/Destinos';
import { PesquisaVoos } from './pages/PesquisaVoos/PesquisaVoos';
import { CompararVoos } from './pages/CompararVoos/CompararVoos';
import { Hospedagem } from './pages/Hospedagem/Hospedagem';
import { Passeios } from './pages/Passeiosetours/Passeiosetours';
import { ResumoReserva } from './pages/Reserva/ResumoReserva/ResumoReserva';
import { Confirmacao } from './pages/Reserva/Confirmacao/Confirmacao';
import { ControleFinanceiro } from './pages/DadosPessoal/ControleFinanceiro/ControleFinanceiro';
import { MinhaConta } from './pages/DadosPessoal/MinhaConta/MinhaConta';
import { Passageiros } from './pages/Reserva/Passageiros/Passageiros';
import { Pagamento } from './pages/Reserva/Pagamento/Pagamento';

import { DetalhesRoteiro } from './pages/DadosPessoal/DetalhesRoteiro/DetalhesRoteiro';
import { NaoEncontrado } from './pages/NaoEncontrado/NaoEncontrado';
import { MeuRoteiro } from './pages/DadosPessoal/MeuRoteiro/MeuRoteiro';
import { Autenticacao } from './pages/Autenticacao/Autenticacao';
import { AutenticacaoProvider } from './contexts/AutenticacaoProvider';
import { useAutenticacao } from './contexts/AutenticacaoContext';
import { ReservaProvider } from './contexts/ReservaProvider';
import { codigoReservaValido } from './utils/codigoReserva';

/** Restringe a navegação a usuários autenticados; mantém a verificação de autorização no backend. */
function RotasProtegidas() {
  const { autenticado } = useAutenticacao();
  return autenticado ? <Outlet /> : <Navigate to={caminhos.login} replace />;
}

/** Redireciona usuários autenticados para evitar que retornem ao fluxo de login ou cadastro. */
function RotasPublicas() {
  const { autenticado } = useAutenticacao();
  return autenticado ? <Navigate to={caminhos.inicio} replace /> : <Outlet />;
}

/** O código na URL é obrigatório e a API valida se pertence ao usuário. */
function ReservaSelecionada() {
  const { codigo } = useParams();
  if (!codigoReservaValido(codigo))
    return <Navigate to={caminhos.roteiro} replace />;
  return <DetalhesRoteiro key={codigo} codigo={codigo} />;
}

/** O Provider permanece montado enquanto somente a etapa interna muda. */
function RotasPlanejamento() {
  const { pathname } = useLocation();
  return (
    <ReservaProvider>
      <Outlet key={pathname} />
    </ReservaProvider>
  );
}

/** Define a relação entre URLs, layouts, páginas e providers em um único ponto. */
function Rotas() {
  return (
    <Routes>
      <Route element={<RotasPublicas />}>
        {/* As chaves reiniciam os campos e erros ao alternar entre os modos. */}
        <Route
          path={caminhos.login}
          element={<Autenticacao key="login" modo="login" />}
        />
        <Route
          path={caminhos.cadastro}
          element={<Autenticacao key="cadastro" modo="cadastro" />}
        />
      </Route>
      <Route element={<RotasProtegidas />}>
        <Route element={<LayoutPrincipal />}>
          <Route path={caminhos.inicio} element={<Inicio />} />
          <Route element={<RotasPlanejamento />}>
            <Route path={caminhos.viagem} element={<DadosViagem />} />
            <Route path={caminhos.preferencias} element={<Preferencias />} />
            <Route path={caminhos.destinos} element={<Destinos />} />
            <Route path={caminhos.destinosEstilo} element={<Destinos />} />
            <Route path={caminhos.voos} element={<PesquisaVoos />} />
            <Route path={caminhos.compararVoos} element={<CompararVoos />} />
            <Route path={caminhos.hoteis} element={<Hospedagem />} />
            <Route path={caminhos.passeios} element={<Passeios />} />
            <Route path={caminhos.resumoReserva} element={<ResumoReserva />} />
            <Route path={caminhos.passageiros} element={<Passageiros />} />
            <Route path={caminhos.pagamento} element={<Pagamento />} />
          </Route>
          <Route path={caminhos.confirmacao} element={<Confirmacao />} />
          <Route
            path={caminhos.financeiro}
            element={<Navigate to={caminhos.roteiro} replace />}
          />
          <Route
            path={caminhos.roteiroDetalhe}
            element={<ReservaSelecionada />}
          />
          <Route
            path={caminhos.financeiroDetalhe}
            element={<ControleFinanceiro />}
          />
          <Route path={caminhos.minhaConta} element={<MinhaConta />} />
          <Route path={caminhos.roteiro} element={<MeuRoteiro />} />
        </Route>
      </Route>
      <Route path="*" element={<NaoEncontrado />} />
    </Routes>
  );
}

/** Monta o roteador e o provider de sessão, garantindo que todas as rotas compartilhem a autenticação. */
export function App() {
  return (
    <HashRouter>
      <AutenticacaoProvider>
        <Rotas />
      </AutenticacaoProvider>
    </HashRouter>
  );
}

export default App;
