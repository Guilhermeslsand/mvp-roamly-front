import {
  HashRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useNavigate,
  useLocation,
  useParams,
} from 'react-router-dom';
import { LayoutPrincipal } from './layouts/LayoutPrincipal/LayoutPrincipal';
import { caminhos, itensNavegacao } from './constantes/navegacao';
import { Inicio } from './pages/Inicio/Inicio';
import { DadosViagem } from './pages/DadosViagem/DadosViagem';
import { Preferencias } from './pages/Preferencias/Preferencias';
import { Destinos } from './pages/Destinos/Destinos';
import { PesquisaVoos } from './pages/PesquisaVoos/PesquisaVoos';
import { CompararVoos } from './pages/CompararVoos/CompararVoos';
import Hospedagem from './pages/page07';
import Passeios from './pages/page08';
import { ResumoReserva } from './pages/Reserva/ResumoReserva/ResumoReserva';
import { Confirmacao } from './pages/Reserva/Confirmacao/Confirmacao';
import { ControleFinanceiro } from './pages/ControleFinanceiro/ControleFinanceiro';
import { MinhaConta } from './pages/MinhaConta/MinhaConta';
import { Passageiros } from './pages/Reserva/Passageiros/Passageiros';
import { Pagamento } from './pages/Reserva/Pagamento/Pagamento';

import { DetalhesRoteiro } from './pages/DetalhesRoteiro/DetalhesRoteiro';
import { NaoEncontrado } from './pages/NaoEncontrado/NaoEncontrado';
import { MeuRoteiro } from './pages/MeuRoteiro/MeuRoteiro';
import { Login } from './pages/Login/Login';
import { Cadastro } from './pages/Cadastro/Cadastro';
import { AutenticacaoProvider } from './contexts/AutenticacaoProvider';
import { useAutenticacao } from './contexts/AutenticacaoContext';
import { ReservaProvider } from './contexts/ReservaProvider';
import { codigoReservaValido } from './utils/codigoReserva';
import { Carregamento } from './components/Carregamento/Carregamento';
import { Alert } from './components/Alert/Alert';
import { Button } from './components/Button/Button';
import './sessao.css';

function RotasProtegidas() {
  const { autenticado } = useAutenticacao();
  return autenticado ? <Outlet /> : <Navigate to={caminhos.login} replace />;
}

function RotasPublicas() {
  const { autenticado } = useAutenticacao();
  return autenticado ? <Navigate to={caminhos.inicio} replace /> : <Outlet />;
}

/** O código na URL é obrigatório e a API valida se pertence ao usuário. */
function ReservaSelecionada() {
  const { codigo } = useParams();
  if (!codigoReservaValido(codigo)) return <Navigate to={caminhos.roteiro} replace />;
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

function Rotas() {
  const navigate = useNavigate();
  const { inicializando, erroInicializacao, tentarRestaurar } = useAutenticacao();
  function mudarTela(tela: number) {
    const item = itensNavegacao[tela - 1];
    if (item) navigate(item.caminho);
  }

  // Não monta rotas (nem redireciona para login) antes de consultar a sessão.
  if (inicializando) return <Carregamento mensagem="Verificando sessão…" centralizado />;
  if (erroInicializacao) return (
    <main className="sessao-indisponivel">
      <Alert variante="perigo">{erroInicializacao}</Alert>
      <Button onClick={tentarRestaurar}>Tentar novamente</Button>
    </main>
  );

  return (
    <Routes>
      <Route element={<RotasPublicas />}>
        <Route path={caminhos.login} element={<Login />} />
        <Route path={caminhos.cadastro} element={<Cadastro />} />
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
            <Route path={caminhos.resumoReserva} element={<ResumoReserva />} />
            <Route path={caminhos.passageiros} element={<Passageiros />} />
            <Route path={caminhos.pagamento} element={<Pagamento />} />
            <Route path={caminhos.confirmacao} element={<Confirmacao />} />
          </Route>
          <Route path={caminhos.financeiro} element={<Navigate to={caminhos.roteiro} replace />} />
          <Route path={caminhos.roteiroDetalhe} element={<ReservaSelecionada />} />
          <Route path={caminhos.financeiroDetalhe} element={<ControleFinanceiro />} />
          <Route path={caminhos.minhaConta} element={<MinhaConta />} />
          <Route path={caminhos.roteiro} element={<MeuRoteiro />} />
          
        </Route>
      </Route>
      <Route path="*" element={<NaoEncontrado />} />
    </Routes>
  );
}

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
