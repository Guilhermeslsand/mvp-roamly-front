import type { Destino, EstiloViagem } from '../viagem';

/** Contrato de consulta de destinos e filtro por estilo. */
export interface ServicoCatalogo {
  listarDestinos(estilo?: EstiloViagem): Promise<Destino[]>;
}
