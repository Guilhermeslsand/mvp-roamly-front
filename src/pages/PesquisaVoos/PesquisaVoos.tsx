import { useMemo, useState } from 'react';
import {
  FiltrosVoos,
  type FiltroParadas,
  type Voo,
} from './components/FiltrosVoos';
import { ResultadosVoos } from './components/ResultadosVoos';
import './PesquisaVoos.css';

const voos: Voo[] = [
  {
    id: 'qatar',
    code: 'QA',
    airline: 'Qatar Airways',
    stops: 1,
    stopCity: 'Doha',
    duration: '18h 45m',
    departure: '14:30 GRU',
    arrival: '19:15 KTM (+1d)',
    price: 5200,
  },
  {
    id: 'emirates',
    code: 'AE',
    airline: 'Emirates',
    stops: 1,
    stopCity: 'Dubai',
    duration: '20h 15m',
    departure: '01:25 GRU',
    arrival: '08:40 KTM (+1d)',
    price: 4950,
  },
  {
    id: 'turkish',
    code: 'TR',
    airline: 'Turkish Airlines',
    stops: 1,
    stopCity: 'Istambul',
    duration: '22h 35m',
    departure: '22:40 GRU',
    arrival: '06:15 KTM (+1d)',
    price: 4600,
  },
];

const companhias = [...new Set(voos.map((voo) => voo.airline))];

export function PesquisaVoos() {
  const [precoMaximo, setPrecoMaximo] = useState(6000);
  const [paradas, setParadas] = useState<FiltroParadas>({
    direto: true,
    umaParada: true,
    variasParadas: false,
  });
  const [companhiasSelecionadas, setCompanhiasSelecionadas] =
    useState(companhias);
  const [vooSelecionado, setVooSelecionado] = useState<string | null>(
    voos[0]?.id ?? null
  );

  const voosFiltrados = useMemo(
    () =>
      voos.filter((voo) => {
        const paradaSelecionada =
          (voo.stops === 0 && paradas.direto) ||
          (voo.stops === 1 && paradas.umaParada) ||
          (voo.stops >= 2 && paradas.variasParadas);

        return (
          voo.price <= precoMaximo &&
          paradaSelecionada &&
          companhiasSelecionadas.includes(voo.airline)
        );
      }),
    [precoMaximo, paradas, companhiasSelecionadas]
  );

  function limparFiltros() {
    setPrecoMaximo(6000);
    setParadas({ direto: true, umaParada: true, variasParadas: false });
    setCompanhiasSelecionadas(companhias);
  }

  return (
    <div className="pesquisa-voos">
      <section className="pesquisa-voos__painel">
        <header className="pesquisa-voos__cabecalho">
          <h1>5. Pesquisa de Passagens Aéreas</h1>
          <p>Voos encontrados para: São Paulo (GRU) ➔ Kathmandu (KTM)</p>
        </header>
        <div className="pesquisa-voos__conteudo">
          <FiltrosVoos
            precoMaximo={precoMaximo}
            onPrecoMaximoChange={setPrecoMaximo}
            paradas={paradas}
            onParadasChange={setParadas}
            companhias={companhias}
            companhiasSelecionadas={companhiasSelecionadas}
            onCompanhiasSelecionadasChange={setCompanhiasSelecionadas}
            onLimpar={limparFiltros}
          />
          <ResultadosVoos
            voos={voosFiltrados}
            selecionado={vooSelecionado}
            onSelecionar={setVooSelecionado}
          />
        </div>
      </section>
    </div>
  );
}
