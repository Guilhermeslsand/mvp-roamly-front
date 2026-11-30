import { Card } from '../../../../components/Card/Card';
import { Campo, CampoSelect } from '../../../../components/Field/Field';
import { FormularioGrupo } from '../../../../components/Formulario/Formulario';

export function DadosPagamento() {
  return (
    <Card className="pagamento-pagina__dados">
      <Campo
        rotulo="Número do Cartão"
        defaultValue="4532 •••• •••• 8912"
      />

      <FormularioGrupo colunas={2} className="pagamento-pagina__grupo">
        <Campo rotulo="Validade" defaultValue="08/30" />
        <Campo rotulo="CVV" defaultValue="882" />
      </FormularioGrupo>

      <CampoSelect rotulo="Opções de Parcelamento" defaultValue="10x">
        <option value="10x">10x de R$ 1.587,00 sem juros</option>
        <option value="avista">À vista com desconto - R$ 15.000,00</option>
      </CampoSelect>
    </Card>
  );
}
