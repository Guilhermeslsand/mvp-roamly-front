import { Card } from '../../../../components/Card/Card';

import { formatarMoeda } from '../../../../utils/formatacao';
import type { DetalhesReserva } from '../../../../types/servicos';
import { Alert } from '../../../../components/Alert/Alert';

/** Mostra parcelas e condições reais da simulação; não coleta dados de cartão. */
export function DadosPagamento({ reserva, salvando, aoParcelar }: Readonly<{ reserva: DetalhesReserva; salvando: boolean; aoParcelar: (parcelas: number) => void }>) {
  const condicao = reserva.paymentDetails;
  const opcoes = reserva.paymentOptions.filter(p => p.method === reserva.payment);
  return <Card className="pagamento-pagina__dados">
    <p>Pagamento exclusivamente simulado. Não informe dados reais de cartão.</p>
    {reserva.payment === 'card' && <label className="pagamento-pagina__campo">
      <span className="pagamento-pagina__rotulo">Opções de Parcelamento</span>
      <select className="pagamento-pagina__entrada"
        value={reserva.installments}
        disabled={salvando || !opcoes.length}
        onChange={e => aoParcelar(Number(e.target.value))}>{opcoes.map(p => <option key={p.installments} value={p.installments}>{p.installments}x de {formatarMoeda(p.installmentAmount)}{p.discount > 0 ? ` — desconto ${formatarMoeda(p.discount)}` : ''}</option>)}</select>
    </label>}
    {!condicao ? <Alert variante="perigo">Condições de pagamento indisponíveis. Verifique a versão do backend.</Alert> : <>
      <p>Subtotal: {formatarMoeda(condicao.subtotal)}</p>
      <p>Desconto: {formatarMoeda(condicao.discount)}</p>
      <p>Juros: {formatarMoeda(condicao.interest)}</p>
      <strong>Total a pagar: {formatarMoeda(condicao.payable)}</strong>
      {condicao.installments > 1 && <p>{condicao.installments} parcelas; última parcela: {formatarMoeda(condicao.lastInstallmentAmount)}</p>}
    </>}
  </Card>;
}
