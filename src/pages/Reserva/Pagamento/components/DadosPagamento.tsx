import { Card } from '../../../../components/Card/Card';
import { CampoSelect } from '../../../../components/Field/Field';
import { formatarMoeda } from '../../../../utils/formatacao';
import type { DetalhesReserva } from '../../../../services/contratos';
import { Alert } from '../../../../components/Alert/Alert';

export function DadosPagamento({ reserva, salvando, aoParcelar }: Readonly<{ reserva: DetalhesReserva; salvando: boolean; aoParcelar: (parcelas: number) => void }>) {
  const condicao = reserva.paymentDetails;
  const opcoes = reserva.paymentOptions.filter(p => p.method === reserva.payment);
  return <Card className="pagamento-pagina__dados">
    <p>Pagamento exclusivamente simulado. Não informe dados reais de cartão.</p>
    {reserva.payment === 'card' && <CampoSelect rotulo="Opções de Parcelamento" value={reserva.installments} disabled={salvando || !opcoes.length} onChange={e => aoParcelar(Number(e.target.value))}>
      {opcoes.map(p => <option key={p.installments} value={p.installments}>{p.installments}x de {formatarMoeda(p.installmentAmount)}{p.discount > 0 ? ` — desconto ${formatarMoeda(p.discount)}` : ''}</option>)}
    </CampoSelect>}
    {!condicao ? <Alert variante="perigo">Condições de pagamento indisponíveis. Verifique a versão do backend.</Alert> : <>
      <p>Subtotal: {formatarMoeda(condicao.subtotal)}</p>
      <p>Desconto: {formatarMoeda(condicao.discount)}</p>
      <p>Juros: {formatarMoeda(condicao.interest)}</p>
      <strong>Total a pagar: {formatarMoeda(condicao.payable)}</strong>
      {condicao.installments > 1 && <p>{condicao.installments} parcelas; última parcela: {formatarMoeda(condicao.lastInstallmentAmount)}</p>}
    </>}
  </Card>;
}
