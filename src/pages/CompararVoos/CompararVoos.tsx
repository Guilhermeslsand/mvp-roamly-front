import { useReserva } from '../../contexts/ReservaContext';
import { Alert } from '../../components/Alert/Alert';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import { Button } from '../../components/Button/Button';
import { Navigate } from 'react-router-dom';
import { caminhos } from '../../constantes/navegacao';
import { useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Star } from 'lucide-react';
import { filtrarVoos } from '../../utils/filtrarVoos';
import './CompararVoos.css';

const brl = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
interface FlightOption {
  id: string;
  name: string;
  label: string;
  recommended: boolean;
  price: number;
  duration: string;
  durationNote: string;
  layover: string;
  baggage: string;
  rating: number;
}

const TABLE_ROWS: {
  label: string;
  className?: (option: FlightOption) => string;
  render: (option: FlightOption) => ReactNode;
}[] = [
  {
    label: 'Preço Total',
    className: (option) =>
      `comparar-voos__preco ${option.recommended ? 'comparar-voos__preco--recomendado' : ''}`,
    render: (option) => brl(option.price),
  },
  {
    label: 'Tempo de Voo Total',
    render: (option) => (
      <>
        {option.duration}{' '}
        {option.durationNote && (
          <span className="comparar-voos__nota">{option.durationNote}</span>
        )}
      </>
    ),
  },
  {
    label: 'Conexão',
    render: (option) => option.layover,
  },
  {
    label: 'Bagagem Despachada',
    className: (option) =>
      `comparar-voos__bagagem ${option.recommended ? 'comparar-voos__bagagem--recomendada' : ''}`,
    render: (option) => option.baggage,
  },
  {
    label: 'Avaliação do Voo',
    render: (option) => (
      <>
        <Star aria-hidden="true" />
        {option.rating.toFixed(1)} / 5.0
      </>
    ),
    className: () => 'comparar-voos__avaliacao',
  },
];

/** Compara as ofertas aéreas com os mesmos dados do planejamento para evitar inconsistências na seleção. */
export function CompararVoos() {
  const navigate = useNavigate();
  const {
    reserva,
    carregando,
    salvando,
    erro,
    carregarReserva,
    selecionarVoo,
    filtrosVoos,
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
  const chosen = reserva.flight.id;
  const voos = filtrarVoos(reserva.flights, filtrosVoos);
  const selecionadoVisivel = voos.some((v) => v.id === chosen);
  const menorDuracao = Math.min(
    ...voos.map((v) => v.durationMinutes ?? Infinity)
  );
  const melhorNota = Math.max(...voos.map((v) => v.rating));
  const options: FlightOption[] = voos.map((v, i) => ({
    id: v.id,
    name: v.airline,
    label: `Opção ${i + 1} (${v.airline})`,
    recommended: v.rating === melhorNota,
    price: v.price,
    duration: v.duration,
    durationNote:
      v.durationMinutes !== null && v.durationMinutes === menorDuracao
        ? '(Mais rápido)'
        : '',
    layover: v.connection,
    baggage: `${v.bags} mala(s)${v.baggageWeightKg !== null ? ` (${v.baggageWeightKg} kg cada)` : ''}`,
    rating: v.rating,
  }));
  return (
    <div className="comparar-voos" aria-busy={salvando}>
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
      <div className="comparar-voos__topo">
        <div className="comparar-voos__progresso">
          <span>Pesquisa e seleção</span>
          <strong>Comparar Voos</strong>
        </div>
        <nav
          className="comparar-voos__navegacao"
          aria-label="Navegação da etapa"
        >
          <button
            type="button"
            className="comparar-voos__botao-navegacao"
            disabled={salvando}
            onClick={() => navigate(caminhos.voos)}
          >
            <span aria-hidden="true">←</span> Anterior
          </button>
          <button
            type="button"
            className="comparar-voos__botao-navegacao comparar-voos__botao-navegacao--proximo"
            disabled={salvando || !selecionadoVisivel}
            onClick={() => navigate(caminhos.hoteis)}
          >
            Próxima <span aria-hidden="true">→</span>
          </button>
        </nav>
      </div>

      <section
        className="comparar-voos__painel"
        aria-labelledby="titulo-comparacao"
      >
        <div className="comparar-voos__cabecalho">
          <div>
            <h1 id="titulo-comparacao">Tabela Comparativa de Voos</h1>
            <p>Compare os voos que correspondem aos filtros da pesquisa.</p>
          </div>
          <button
            type="button"
            className="comparar-voos__hospedagem"
            disabled={salvando || !selecionadoVisivel}
            onClick={() => navigate(caminhos.hoteis)}
          >
            Ir para Hospedagem <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="comparar-voos__filtros">
          <span role="status">{options.length} voo(s) encontrado(s)</span>
          <Button
            variante="contorno"
            tamanho="pequeno"
            onClick={() => navigate(caminhos.voos)}
          >
            Alterar filtros
          </Button>
          <Button
            variante="contorno"
            tamanho="pequeno"
            onClick={limparFiltrosVoos}
          >
            Limpar filtros
          </Button>
        </div>
        {!selecionadoVisivel && (
          <Alert variante="atencao">
            Escolha um voo dentro dos filtros atuais ou limpe os filtros para
            continuar.
          </Alert>
        )}
        {options.length === 0 ? (
          <Alert variante="atencao">
            Nenhum voo corresponde aos filtros selecionados.
          </Alert>
        ) : (
          <div
            className="comparar-voos__tabela-wrapper"
            tabIndex={0}
            role="region"
            aria-label="Tabela de comparação de voos, com rolagem horizontal"
          >
            <table className="comparar-voos__tabela">
              <thead>
                <tr>
                  <th>Recurso</th>
                  {options.map((option) => (
                    <th
                      key={option.id}
                      className={
                        option.recommended
                          ? 'comparar-voos__coluna--recomendada'
                          : ''
                      }
                    >
                      {option.label}{' '}
                      {option.recommended && (
                        <span className="comparar-voos__recomendacao">
                          ★ Melhor avaliação
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TABLE_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {options.map((option) => (
                      <td key={option.id} className={row.className?.(option)}>
                        {row.render(option)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row">Ação</th>
                  {options.map((option) => (
                    <td key={option.id}>
                      <button
                        type="button"
                        className={`comparar-voos__escolher ${
                          chosen === option.id
                            ? 'comparar-voos__escolher--selecionado'
                            : ''
                        }`}
                        aria-pressed={chosen === option.id}
                        disabled={salvando}
                        onClick={() => void selecionarVoo(option.id)}
                      >
                        {chosen === option.id
                          ? `✓ ${option.name} Selecionada`
                          : `Escolher ${option.name}`}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
