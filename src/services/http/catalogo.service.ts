import type { ServicoCatalogo } from '../../types/servicos';
import type { DestinoApi } from '../../types/api/catalogo';
import { destino, estilosApi } from './mapeadores/catalogo';
import { requisitar } from './cliente';

/** Operações HTTP de catalogo, isoladas da interface React. */
export const catalogoService: ServicoCatalogo = {
  // Consulta o catálogo; envia o filtro de estilo quando informado.
  listarDestinos: (estilo) =>
    requisitar<DestinoApi[]>(
      `/destinos${estilo ? `?estilo=${encodeURIComponent(estilosApi[estilo])}` : ''}`
    ).then((items) => items.map(destino)),
};
