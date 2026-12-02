import type { Voo } from '../types/viagem';

export interface FiltroParadas {
  direto: boolean;
  umaParada: boolean;
  variasParadas: boolean;
}

export interface FiltrosPesquisaVoos {
  precoMaximo: number | null;
  paradas: FiltroParadas;
  companhias: string[] | null;
}

/** Filtros sem restrições, sem persistência no servidor. */
export function filtrosIniciais(): FiltrosPesquisaVoos {
  return {
    precoMaximo: null,
    paradas: { direto: true, umaParada: true, variasParadas: true },
    companhias: null,
  };
}

/** A mesma seleção de ofertas é usada na lista e na tabela comparativa. */
export function filtrarVoos(voos: Voo[], filtros: FiltrosPesquisaVoos): Voo[] {
  const { precoMaximo, paradas, companhias } = filtros;
  return voos.filter(
    (v) =>
      (precoMaximo === null || v.price <= precoMaximo) &&
      (companhias === null || companhias.includes(v.airline)) &&
      (v.stops === null
        ? paradas.direto && paradas.umaParada && paradas.variasParadas
        : v.stops === 0
          ? paradas.direto
          : v.stops === 1
            ? paradas.umaParada
            : paradas.variasParadas)
  );
}
