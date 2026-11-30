import { useNavigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { CabecalhoPagina } from '../../components/CabecalhoPagina/CabecalhoPagina';
import { DestinationCard } from '../../components/DestinationCard/DestinationCard';
import { Grid } from '../../components/Grid/Grid';
import { PlanningSteps } from '../../components/PlanningSteps/PlanningSteps';
import { caminhos } from '../../constantes/navegacao';
import { ESTILOS_DESTINO, ehEstiloDestino } from '../../constantes/destinos';
import './Destinos.css';

/** Sugestões de destinos (passo 3 do planejamento), filtradas pelo estilo da URL. */
export function Destinos() {
  const navigate = useNavigate();
  const { estilo } = useParams();
  const { rotulo, destinos } =
    ESTILOS_DESTINO[ehEstiloDestino(estilo) ? estilo : 'todos'];

  const irParaVoos = () => navigate(caminhos.voos);

  return (
    <div className="destinos">
      <PlanningSteps step={caminhos.destinos} />

      <CabecalhoPagina
        titulo="Sugestões de destinos recomendados"
        descricao={`Com base nas suas preferências: ${rotulo}`}
        acoes={
          <Button
            variante="secundario"
            iconeDireita={<ArrowRight size={16} />}
            onClick={irParaVoos}
          >
            Ir para pesquisa de passagens
          </Button>
        }
      />

      <Grid colunas={destinos.length === 4 ? 4 : 3}>
        {destinos.map((destino) => (
          <DestinationCard
            key={destino.id}
            destination={destino}
            recommended
            onSelect={irParaVoos}
          />
        ))}
      </Grid>
    </div>
  );
}
