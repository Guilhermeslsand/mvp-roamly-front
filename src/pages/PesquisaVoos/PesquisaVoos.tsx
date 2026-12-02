import { useReserva } from '../../contexts/ReservaContext';
import { Alert } from '../../components/Alert/Alert';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import { Button } from '../../components/Button/Button';
import { Navigate, useNavigate } from 'react-router-dom';
import { caminhos } from '../../constantes/navegacao';
import { PageActions } from '../../components/PageActions/PageActions';
import { filtrarVoos } from '../../utils/filtrarVoos';
import { FiltrosVoos } from './components/FiltrosVoos';
import { ResultadosVoos } from './components/ResultadosVoos';
import './PesquisaVoos.css';

/** Combina os filtros compartilhados e as ofertas de voo, mantendo a seleção sincronizada com o rascunho. */
export function PesquisaVoos() {
  const navigate = useNavigate();
  const {
    reserva,
    carregando,
    salvando,
    erro,
    carregarReserva,
    selecionarVoo,
    filtrosVoos,
    alterarFiltrosVoos,
    limparFiltrosVoos,
  } = useReserva();
  if (carregando)
    return <Carregamento mensagem="Carregando viagem…" centralizado />;
  if (!reserva)
    return (
      <Alert variante="perigo">
        {erro || 'Dados indisponíveis.'}{' '}
        <Button variante="contorno" onClick={carregarReserva}>
          Tentar novamente
        </Button>
      </Alert>
    );
  if (reserva.confirmed) return <Navigate to={caminhos.viagem} replace />;
  const voos = reserva.flights;
  const limitePreco = Math.max(
    1,
    Math.ceil(Math.max(0, ...voos.map((v) => v.price)))
  );
  const preco = Math.min(filtrosVoos.precoMaximo ?? limitePreco, limitePreco);
  const companhias = [...new Set(voos.map((v) => v.airline))];
  const companhiasSelecionadas = filtrosVoos.companhias ?? companhias;
  const voosFiltrados = filtrarVoos(voos, filtrosVoos);
  const selecionadoVisivel = voosFiltrados.some(
    (v) => v.id === reserva.flight.id
  );
  return (
    <div className="pesquisa-voos" aria-busy={salvando}>
      {erro && (
        <Alert variante="perigo">
          {erro}{' '}
          <Button
            variante="contorno"
            tamanho="pequeno"
            disabled={salvando}
            onClick={carregarReserva}
          >
            Atualizar dados
          </Button>
        </Alert>
      )}
      <section className="pesquisa-voos__painel">
        <header className="pesquisa-voos__cabecalho">
          <h1>Pesquisa de Passagens Aéreas</h1>
          <p>
            Voos encontrados para: {reserva.trip.origin} ➔{' '}
            {reserva.destination.city} ({reserva.destination.airport})
          </p>
        </header>
        <div className="pesquisa-voos__conteudo">
          <FiltrosVoos
            precoMaximo={preco}
            limitePreco={limitePreco}
            onPrecoMaximoChange={(precoMaximo) =>
              alterarFiltrosVoos({ precoMaximo })
            }
            paradas={filtrosVoos.paradas}
            onParadasChange={(paradas) => alterarFiltrosVoos({ paradas })}
            companhias={companhias}
            companhiasSelecionadas={companhiasSelecionadas}
            onCompanhiasSelecionadasChange={(companhias) =>
              alterarFiltrosVoos({ companhias })
            }
            onLimpar={limparFiltrosVoos}
          />
          <ResultadosVoos
            voos={voosFiltrados}
            selecionado={reserva.flight.id}
            salvando={salvando}
            onSelecionar={(id) => void selecionarVoo(id)}
          />
        </div>
      </section>
      {!selecionadoVisivel && (
        <Alert variante="atencao">
          O voo selecionado não corresponde aos filtros. Escolha outro voo ou
          limpe os filtros para continuar.
        </Alert>
      )}
      {!salvando && (
        <PageActions back={caminhos.viagem}>
          <Button
            variante="contorno"
            onClick={() => navigate(caminhos.compararVoos)}
          >
            Comparar voos
          </Button>
          <Button
            disabled={!selecionadoVisivel}
            onClick={() => navigate(caminhos.hoteis)}
          >
            Ir para hospedagem
          </Button>
        </PageActions>
      )}
    </div>
  );
}
