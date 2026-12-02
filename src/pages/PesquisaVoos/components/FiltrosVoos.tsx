import { Filter } from 'lucide-react';

import type { FiltroParadas } from '../../../utils/filtrarVoos';

interface FiltrosVoosProps {
  precoMaximo: number;
  limitePreco: number;
  onPrecoMaximoChange: (preco: number) => void;
  paradas: FiltroParadas;
  onParadasChange: (paradas: FiltroParadas) => void;
  companhias: string[];
  companhiasSelecionadas: string[];
  onCompanhiasSelecionadasChange: (companhias: string[]) => void;
  onLimpar: () => void;
}

/** Exibe os filtros de pesquisa e comunica alterações sem modificar diretamente os dados da API. */
export function FiltrosVoos({
  precoMaximo,
  limitePreco,
  onPrecoMaximoChange,
  paradas,
  onParadasChange,
  companhias,
  companhiasSelecionadas,
  onCompanhiasSelecionadasChange,
  onLimpar,
}: FiltrosVoosProps) {
  /** Adiciona ou remove uma companhia dos filtros sem alterar o array original. */
  function alternarCompanhia(companhia: string) {
    onCompanhiasSelecionadasChange(
      companhiasSelecionadas.includes(companhia)
        ? companhiasSelecionadas.filter((item) => item !== companhia)
        : [...companhiasSelecionadas, companhia]
    );
  }

  return (
    <aside className="pesquisa-voos__filtros" aria-label="Filtros de voos">
      <div className="pesquisa-voos__filtros-cabecalho">
        <span className="pesquisa-voos__filtros-titulo">
          <Filter size={14} aria-hidden="true" />
          Filtros
        </span>
        <button
          type="button"
          onClick={onLimpar}
          className="pesquisa-voos__limpar"
        >
          Limpar
        </button>
      </div>
      <hr className="pesquisa-voos__divisor" />

      <label className="pesquisa-voos__preco-label">
        Preço Máximo: R$ {precoMaximo.toLocaleString('pt-BR')}
        <input
          type="range"
          min={0}
          max={limitePreco}
          step={1}
          value={precoMaximo}
          onChange={(event) => onPrecoMaximoChange(Number(event.target.value))}
          className="pesquisa-voos__slider"
          aria-label="Preço máximo"
        />
      </label>

      <fieldset className="pesquisa-voos__grupo">
        <legend>Paradas / Escalas</legend>
        <label className="pesquisa-voos__opcao">
          <input
            type="checkbox"
            className="pesquisa-voos__checkbox"
            checked={paradas.direto}
            onChange={() =>
              onParadasChange({ ...paradas, direto: !paradas.direto })
            }
          />
          Voos Diretos
        </label>
        <label className="pesquisa-voos__opcao">
          <input
            type="checkbox"
            className="pesquisa-voos__checkbox"
            checked={paradas.umaParada}
            onChange={() =>
              onParadasChange({ ...paradas, umaParada: !paradas.umaParada })
            }
          />
          1 Parada
        </label>
        <label className="pesquisa-voos__opcao">
          <input
            type="checkbox"
            className="pesquisa-voos__checkbox"
            checked={paradas.variasParadas}
            onChange={() =>
              onParadasChange({
                ...paradas,
                variasParadas: !paradas.variasParadas,
              })
            }
          />
          2+ Paradas
        </label>
      </fieldset>

      <fieldset className="pesquisa-voos__grupo">
        <legend>Companhias Aéreas</legend>
        {companhias.map((companhia) => (
          <label key={companhia} className="pesquisa-voos__opcao">
            <input
              type="checkbox"
              className="pesquisa-voos__checkbox"
              checked={companhiasSelecionadas.includes(companhia)}
              onChange={() => alternarCompanhia(companhia)}
            />
            {companhia}
          </label>
        ))}
      </fieldset>
    </aside>
  );
}
