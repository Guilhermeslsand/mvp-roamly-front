import type { ItemBagagem } from '../viagem';

/** Operações sobre a bagagem de uma reserva específica. */
export interface ServicoListaBagagem {
  obter(codigo: string): Promise<ItemBagagem[]>;
  alternar(codigo: string, id: string): Promise<ItemBagagem[]>;
  adicionar(codigo: string, label: string): Promise<ItemBagagem[]>;
}
