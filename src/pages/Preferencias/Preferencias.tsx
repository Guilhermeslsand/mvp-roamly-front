import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { CabecalhoPagina } from '../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../components/Card/Card';
import { CartaoPreferencia } from '../../components/CartaoPreferencia/CartaoPreferencia';
import { Grid } from '../../components/Grid/Grid';
import { GrupoRadio } from '../../components/OptionRadio/OptionRadio';
import { PageActions } from '../../components/PageActions/PageActions';
import { PlanningSteps } from '../../components/PlanningSteps/PlanningSteps';
import { caminhos } from '../../constantes/navegacao';
import { ReservaEmEdicao } from '../../components/ReservaEmEdicao/ReservaEmEdicao';
import type { EdicaoReserva } from '../../components/ReservaEmEdicao/ReservaEmEdicao';
import './Preferencias.css';

/** Cada opção leva para a página de destinos filtrada por aquele estilo. */
const PREFERENCIAS = [
  { estilo: 'beach', icone: '☀️', titulo: 'Praia & Sol', caminho: caminhos.destinosPraia },
  { estilo: 'snow', icone: '❄️', titulo: 'Neve & Frio', caminho: caminhos.destinosNeve },
  { estilo: 'urban', icone: '🏢', titulo: 'Urbano & Cultura', caminho: caminhos.destinosUrbano },
  {
    estilo: 'adventure',
    icone: '🧭',
    titulo: 'Trilhas & Aventura',
    caminho: caminhos.destinosTrilha,
  },
];

/** Preferências de viagem (passo 2 do planejamento). */
function FormularioPreferencias({ reserva }: EdicaoReserva) {
  const navigate = useNavigate();
  const [caminhoSelecionado, setCaminhoSelecionado] = useState<string | null>(
    PREFERENCIAS.find(pref => pref.estilo === reserva.trip.style)?.caminho ?? null
  );

  return (
    <div className="preferencias">
      <PlanningSteps step={caminhos.preferencias} />

      <Card className="preferencias__painel">
        <CabecalhoPagina
          titulo="Suas preferências de viagem"
          descricao="Ajude nosso sistema a sugerir as melhores experiências para o seu perfil."
        />

        <form className="preferencias__formulario">
          <GrupoRadio titulo="Estilo de viagem favorito">
            <Grid colunas={4}>
              {PREFERENCIAS.map((pref) => (
                <CartaoPreferencia
                  key={pref.caminho}
                  nome="estilo"
                  valor={pref.caminho}
                  icone={pref.icone}
                  titulo={pref.titulo}
                  selecionado={caminhoSelecionado === pref.caminho}
                  aoSelecionar={setCaminhoSelecionado}
                />
              ))}
            </Grid>
          </GrupoRadio>

          <div className="preferencias__rodape">
            <PageActions back={caminhos.viagem}>
              <Button
                disabled={caminhoSelecionado === null}
                iconeDireita={<ArrowRight size={16} />}
                onClick={() =>
                  caminhoSelecionado && navigate(caminhoSelecionado)
                }
              >
                Avançar para Sugestões
              </Button>
            </PageActions>
          </div>
        </form>
      </Card>
    </div>
  );
}

/** A preferência inicialmente exibida vem do rascunho; o filtro só é salvo ao escolher o destino. */
export function Preferencias() { return <ReservaEmEdicao>{dados => <FormularioPreferencias {...dados} />}</ReservaEmEdicao>; }

