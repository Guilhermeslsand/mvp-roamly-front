import { CabecalhoPagina } from '../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../components/Card/Card';
import { Campo, CampoSelect } from '../../components/Field';
import { Grid } from '../../components/Grid/Grid';
import { PageActions } from '../../components/PageActions/PageActions';
import { PlanningSteps } from '../../components/PlanningSteps/PlanningSteps';
import { caminhos } from '../../constantes/navegacao';
import './DadosViagem.css';

/** Dados básicos da viagem (passo 1 do planejamento). */
export function DadosViagem() {
  return (
    <div className="dados-viagem">
      <PlanningSteps step={caminhos.viagem} />

      <Card className="dados-viagem__painel">
        <CabecalhoPagina
          titulo="Dados básicos da viagem"
          descricao="Preencha as informações principais para montarmos seu roteiro sob medida."
        />

        <form className="dados-viagem__formulario">
          <Grid colunas={2}>
            <Campo
              rotulo="Cidade de origem"
              name="origem"
              defaultValue="São Paulo - GRU"
              placeholder="Ex: São Paulo - GRU"
            />
            <Campo
              rotulo="Cidade de destino"
              name="destino"
              defaultValue="Kathmandu - Nepal"
              placeholder="Ex: Kathmandu - Nepal"
            />

            <Campo
              rotulo="Data de partida (ida)"
              name="data-ida"
              type="date"
              defaultValue="2026-05-12"
            />
            <Campo
              rotulo="Data de retorno (volta)"
              name="data-volta"
              type="date"
              defaultValue="2026-05-25"
            />

            <CampoSelect
              rotulo="Quantidade de passageiros"
              name="passageiros"
              defaultValue="2-adultos"
            >
              <option value="2-adultos">2 Adultos (Casal)</option>
              <option value="1-adulto">1 Adulto</option>
              <option value="familia">Família</option>
            </CampoSelect>
            <CampoSelect
              rotulo="Motivo / tipo de viagem"
              name="motivo"
              defaultValue="ferias-lazer"
            >
              <option value="ferias-lazer">Férias & Lazer</option>
              <option value="negocios">Negócios</option>
            </CampoSelect>
          </Grid>

          <div className="dados-viagem__rodape">
            <PageActions
              back={caminhos.inicio}
              next={caminhos.preferencias}
              label="Avançar para Preferências"
            />
          </div>
        </form>
      </Card>
    </div>
  );
}
