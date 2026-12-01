import { useState } from 'react';
import type { ReactNode } from 'react';
import { Star } from 'lucide-react';
import './CompararVoos.css';

const OPTIONS = [
  {
    id: 'qatar',
    name: 'Qatar',
    label: 'Opção 1 (Qatar)',
    recommended: true,
    price: 5200,
    duration: '18h 45m',
    durationNote: '(Mais rápido)',
    layover: 'Doha (2h de espera)',
    baggage: '2 malas (23kg cada)',
    rating: 4.9,
  },
  {
    id: 'emirates',
    name: 'Emirates',
    label: 'Opção 2 (Emirates)',
    recommended: false,
    price: 4950,
    duration: '20h 15m',
    durationNote: '',
    layover: 'Dubai (3h 30m de espera)',
    baggage: '2 malas (23kg cada)',
    rating: 4.8,
  },
  {
    id: 'turkish',
    name: 'Turkish',
    label: 'Opção 3 (Turkish)',
    recommended: false,
    price: 4600,
    duration: '22h 35m',
    durationNote: '',
    layover: 'Istambul (5h de espera)',
    baggage: '1 mala (23kg)',
    rating: 4.5,
  },
];

const brl = (value: number) => `R$ ${value.toLocaleString('pt-BR')}`;

type FlightOption = (typeof OPTIONS)[number];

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

interface Props {
  onMudarTela?: (tela: number) => void;
  onChoose?: (id: string) => void;
}

export function CompararVoos({ onMudarTela, onChoose }: Props) {
  const [chosen, setChosen] = useState('qatar');

  const choose = (id: string) => {
    setChosen(id);
    onChoose?.(id);
  };

  return (
    <div className="comparar-voos">
      <div className="comparar-voos__topo">
        <div className="comparar-voos__progresso">
          <span>Tela 6 de 16</span>
          <strong>6. Comparar Voos</strong>
        </div>
        <nav
          className="comparar-voos__navegacao"
          aria-label="Navegação da etapa"
        >
          <button
            type="button"
            className="comparar-voos__botao-navegacao"
            onClick={() => onMudarTela?.(5)}
          >
            <span aria-hidden="true">←</span> Anterior
          </button>
          <button
            type="button"
            className="comparar-voos__botao-navegacao comparar-voos__botao-navegacao--proximo"
            onClick={() => onMudarTela?.(7)}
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
            <h1 id="titulo-comparacao">6. Tabela Comparativa de Voos</h1>
            <p>Compare lado a lado os detalhes antes de decidir.</p>
          </div>
          <button
            type="button"
            className="comparar-voos__hospedagem"
            onClick={() => onMudarTela?.(7)}
          >
            Ir para Hospedagem <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="comparar-voos__tabela-wrapper">
          <table className="comparar-voos__tabela">
            <thead>
              <tr>
                <th>Recurso</th>
                {OPTIONS.map((option) => (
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
                        ★ Recomendada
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
                  {OPTIONS.map((option) => (
                    <td key={option.id} className={row.className?.(option)}>
                      {row.render(option)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row">Ação</th>
                {OPTIONS.map((option, index) => (
                  <td key={option.id}>
                    <button
                      type="button"
                      className={`comparar-voos__escolher comparar-voos__escolher--${index + 1} ${
                        chosen === option.id
                          ? 'comparar-voos__escolher--selecionado'
                          : ''
                      }`}
                      aria-pressed={chosen === option.id}
                      onClick={() => choose(option.id)}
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
      </section>
    </div>
  );
}
