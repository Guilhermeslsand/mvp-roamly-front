import { servicos } from '../../../services';
import type { DetalhesReserva } from '../../../services/contratos';
import { codigoReservaValido } from '../../../utils/codigoReserva';

/** Consulta a compra recém-finalizada ou o planejamento atual, sem confirmar a reserva. */
export async function consultarConfirmacao(
  codigo: string | null
): Promise<DetalhesReserva | null> {
  let codigoConfirmado = codigo;
  if (!codigoReservaValido(codigoConfirmado)) {
    const atual = await servicos.reserva.obter();
    if (!atual.confirmed || !codigoReservaValido(atual.bookingCode))
      return null;
    codigoConfirmado = atual.bookingCode;
  }
  const compra = await servicos.reserva.obterPorCodigo(codigoConfirmado);
  if (!compra.confirmed || compra.bookingCode !== codigoConfirmado)
    throw new Error(
      'A API não retornou uma confirmação válida para esta reserva.'
    );
  return compra;
}
