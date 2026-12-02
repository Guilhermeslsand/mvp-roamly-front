import type { BagagemApi } from '../../../types/api/bagagem';
import type { ItemBagagem } from '../../../types/viagem';

/** Converte a descrição e o estado de conclusão de um item. */
export const bagagem = (b: BagagemApi): ItemBagagem => ({
  id: b.id,
  label: b.descricao,
  done: b.concluido ?? false,
});
