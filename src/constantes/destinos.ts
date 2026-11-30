import { destinations } from '../mocks/travel.mock';
import type { Destino, EstiloViagem } from '../types/viagem';

/** Estilos aceitos na rota /destinations/:estilo ('todos' quando não há estilo). */
export type EstiloDestino = EstiloViagem | 'todos';

const IDS_DESTAQUE = ['phuket', 'bariloche', 'paris', 'nepal'];

const porEstilo = (estilo: EstiloViagem) =>
  destinations.filter((d) => d.style === estilo);

export const ESTILOS_DESTINO: Record<
  EstiloDestino,
  { rotulo: string; destinos: Destino[] }
> = {
  beach: { rotulo: 'Praia & Sol', destinos: porEstilo('beach') },
  snow: { rotulo: 'Neve & Frio', destinos: porEstilo('snow') },
  urban: { rotulo: 'Urbano & Cultura', destinos: porEstilo('urban') },
  adventure: { rotulo: 'Trilhas & Aventura', destinos: porEstilo('adventure') },
  todos: {
    rotulo: 'Todos os estilos',
    destinos: IDS_DESTAQUE.map((id) =>
      destinations.find((d) => d.id === id)
    ).filter((d): d is Destino => d !== undefined),
  },
};

export function ehEstiloDestino(valor?: string): valor is EstiloDestino {
  return valor !== undefined && valor in ESTILOS_DESTINO;
}
