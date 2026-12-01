import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../components/Button/Button';
import { CabecalhoPagina } from '../../components/CabecalhoPagina/CabecalhoPagina';
import { DestinationCard } from '../../components/DestinationCard/DestinationCard';
import { Grid } from '../../components/Grid/Grid';
import { PlanningSteps } from '../../components/PlanningSteps/PlanningSteps';
import { Alert } from '../../components/Alert/Alert';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import { caminhos } from '../../constantes/navegacao';
import { ESTILOS_DESTINO, ehEstiloDestino } from '../../constantes/destinos';
import { servicos } from '../../services';
import type { Destino } from '../../types/viagem';
import { ReservaEmEdicao } from '../../components/ReservaEmEdicao/ReservaEmEdicao';
import type { EdicaoReserva } from '../../components/ReservaEmEdicao/ReservaEmEdicao';
import './Destinos.css';

/** Consulta os destinos persistidos e salva a escolha antes de navegar aos voos. */
function ListaDestinos({ reserva, salvando, atualizarViagem }: EdicaoReserva) {
  const navigate = useNavigate();
  const { estilo } = useParams();
  const filtro = ehEstiloDestino(estilo) ? estilo : 'todos';
  const [destinos, setDestinos] = useState<Destino[] | null>(null);
  const [erro, setErro] = useState('');
  useEffect(() => {
    let ativo = true;
    servicos.catalogo.listarDestinos(filtro === 'todos' ? undefined : filtro)
      .then(dados => { if (ativo) setDestinos(dados); })
      .catch((e: unknown) => { if (ativo) setErro(e instanceof Error ? e.message : 'Falha ao consultar destinos.'); });
    return () => { ativo = false; };
  }, [filtro]);
  // O catálogo permanece uma consulta local; somente a escolha altera o rascunho.
  function selecionar(destino: Destino) {
    if (salvando) return;
    void atualizarViagem(
      { destination: destino.id, style: destino.style },
      () => navigate(caminhos.voos)
    );
  }
  return <div className="destinos" aria-busy={salvando}>
    <PlanningSteps step={caminhos.destinos} />
    <CabecalhoPagina titulo="Sugestões de destinos recomendados" descricao={`Estilo: ${ESTILOS_DESTINO[filtro].rotulo}`} acoes={<Button variante="contorno" onClick={() => navigate(caminhos.viagem)}>Dados da viagem</Button>} />
    {erro && <Alert variante="perigo">{erro}</Alert>}
    {!destinos && !erro && <Carregamento mensagem="Carregando destinos…" centralizado />}
    {destinos && <Grid colunas={3}>{destinos.map(d => <DestinationCard key={d.id} destination={d} recommended selected={reserva.destination.id === d.id} onSelect={() => selecionar(d)} disabled={salvando} />)}</Grid>}
  </div>;
}

/** Consome a mesma reserva das demais etapas do planejamento. */
export function Destinos() { return <ReservaEmEdicao>{dados => <ListaDestinos {...dados} />}</ReservaEmEdicao>; }
