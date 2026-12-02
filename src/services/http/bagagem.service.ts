import type { ServicoListaBagagem } from '../../types/servicos';
import type { BagagemApi } from '../../types/api/bagagem';
import { bagagem } from './mapeadores/bagagem';
import { requisitar } from './cliente';
import { codificarReserva } from '../../utils/codigoReserva';

/** Centraliza as requisições deste domínio, mantendo a URL e a conversão em um só lugar. */
const requisitarBagagem = async (codigo: string, path = '', method = 'GET', body?: unknown) =>
    requisitar<BagagemApi[]>(
      `/reservas/${codificarReserva(codigo)}/lista-bagagem${path}`,
      method,
      body
    ).then((items) => items.map(bagagem));

/** Operações HTTP de bagagem, isoladas da interface React. */
export const listaBagagemService: ServicoListaBagagem = {
  // Carrega os itens do checklist correspondente.
  obter: (codigo) => requisitarBagagem(codigo),
  // Inverte a conclusão de um item da reserva.
  alternar: (codigo, id) =>
    requisitarBagagem(codigo, `/${encodeURIComponent(id)}/alternar`, 'POST'),
  // Cria um item de bagagem da reserva selecionada.
  adicionar: (codigo, descricao) => requisitarBagagem(codigo, '', 'POST', { descricao }),
};
