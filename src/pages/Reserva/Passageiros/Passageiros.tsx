import { CabecalhoPagina } from '../../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../../components/Card/Card';
import { Campo } from '../../../components/Field/Field';
import {
  FormularioGrupo,
  FormularioSecao,
} from '../../../components/Formulario/Formulario';
import '../Reserva.css';

export function Passageiros() {
  return (
    <div className="container">
      <Card className="reserva-pagina__card passageiros-pagina__card">
        <CabecalhoPagina
          titulo="Dados dos Passageiros"
          descricao="Informe os dados conforme constam no Passaporte para emissão do bilhete."
        />

        <Card className="passageiros__cartao passageiros__cartao--titular">
          <FormularioSecao
            titulo="PASSAGEIRO 1 (TITULAR)"
            className="passageiros__secao passageiros__secao--titular"
          >
            <FormularioGrupo colunas={2} className="passageiros__grupo">
              <Campo rotulo="Nome Completo" defaultValue="Ashik Kumar" />
              <Campo rotulo="Número do Passaporte" defaultValue="FP9823412" />
              <Campo
                rotulo="Data de Nascimento"
                defaultValue="14/08/1995"
              />
              <Campo
                rotulo="E-mail de Contato"
                type="email"
                defaultValue="ashik@travelplanner.com"
              />
            </FormularioGrupo>
          </FormularioSecao>
        </Card>

        <Card className="passageiros__cartao passageiros__cartao--secundario">
          <FormularioSecao
            titulo="PASSAGEIRO 2"
            className="passageiros__secao passageiros__secao--secundario"
          >
            <FormularioGrupo colunas={2} className="passageiros__grupo">
              <Campo rotulo="Nome Completo" defaultValue="Mariana Silva" />
              <Campo
                rotulo="Número do Passaporte"
                defaultValue="FP4410923"
              />
            </FormularioGrupo>
          </FormularioSecao>
        </Card>
      </Card>
    </div>
  );
}
