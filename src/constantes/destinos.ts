import type { EstiloViagem } from '../types/viagem';

/** Estilos aceitos na rota de destinos; todos indica ausência de filtro. */
export type EstiloDestino = EstiloViagem | 'todos';

/** Rótulos visuais; a lista de destinos agora é consultada na API. */
export const ESTILOS_DESTINO: Record<EstiloDestino, { rotulo: string }> = {
  beach: { rotulo: 'Praia & Sol' },
  snow: { rotulo: 'Neve & Frio' },
  urban: { rotulo: 'Urbano & Cultura' },
  adventure: { rotulo: 'Trilhas & Aventura' },
  todos: { rotulo: 'Todos os estilos' },
};

/** Valida o parâmetro da URL antes de utilizá-lo como filtro de catálogo. */
export function ehEstiloDestino(valor?: string): valor is EstiloDestino {
  return valor !== undefined && Object.hasOwn(ESTILOS_DESTINO, valor);
}
