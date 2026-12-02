import { Card } from '../../../../components/Card/Card';
import { formatarMoeda } from '../../../../utils/formatacao';

interface ResumoFinanceiroProps {
  pacote: number;
  gastosExtras: number;
  total: number;
}

/** Apresenta os valores calculados pelo servidor; os totais não são recalculados pelo componente. */
export function ResumoFinanceiro({
  pacote,
  gastosExtras,
  total,
}: Readonly<ResumoFinanceiroProps>) {
  const resumos = [
    { titulo: 'Pacote de viagem', valor: pacote },
    { titulo: 'Gastos extras', valor: gastosExtras },
    { titulo: 'Total estimado', valor: total },
  ];

  return (
    <div className="controle-financeiro-page__grid">
      {resumos.map(({ titulo, valor }) => (
        <Card key={titulo}>
          <h3>{titulo}</h3>

          <strong className="controle-financeiro-page__number">
            {formatarMoeda(valor)}
          </strong>
        </Card>
      ))}
    </div>
  );
}
