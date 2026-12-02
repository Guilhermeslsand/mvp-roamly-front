import type { ServicoReserva } from './reserva';
import type { ServicoFinanceiro } from './financeiro';
import type { ServicoListaBagagem } from './bagagem';
import type { ServicoPerfil } from './perfil';
import type { ServicoCatalogo } from './catalogo';

/** Agrupa os contratos por domínio para consumo pelas páginas. */
export interface Servicos {
  catalogo: ServicoCatalogo;
  reserva: ServicoReserva;
  financeiro: ServicoFinanceiro;
  listaBagagem: ServicoListaBagagem;
  perfil: ServicoPerfil;
}

export type * from './reserva';
export type * from './financeiro';
export type * from './bagagem';
export type * from './perfil';
export type * from './catalogo';
