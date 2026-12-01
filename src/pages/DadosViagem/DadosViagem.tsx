import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { CabecalhoPagina } from '../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../components/Card/Card';
import { Campo, CampoSelect } from '../../components/Field';
import { Grid } from '../../components/Grid/Grid';
import { PageActions } from '../../components/PageActions/PageActions';
import { PlanningSteps } from '../../components/PlanningSteps/PlanningSteps';
import { Button } from '../../components/Button/Button';
import { ReservaEmEdicao } from '../../components/ReservaEmEdicao/ReservaEmEdicao';
import type { EdicaoReserva } from '../../components/ReservaEmEdicao/ReservaEmEdicao';
import { caminhos } from '../../constantes/navegacao';
import './DadosViagem.css';

/** Formulário de viagem preenchido com o rascunho retornado pela API. */
function FormularioViagem({ reserva, salvando, atualizarViagem, iniciarReserva }: EdicaoReserva) {
  const navigate = useNavigate();
  const [viagem, setViagem] = useState(reserva.trip);
  function salvar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void atualizarViagem(viagem, () => navigate(caminhos.preferencias));
  }
  if (reserva.confirmed) return <Card><CabecalhoPagina titulo="Viagem já confirmada" descricao="Inicie outro planejamento sem alterar a reserva existente." /><Button carregando={salvando} onClick={() => void iniciarReserva()}>Nova viagem</Button><PageActions back={caminhos.roteiro} /></Card>;
  return <div className="dados-viagem">
    <PlanningSteps step={caminhos.viagem} />
    <Card className="dados-viagem__painel">
      <CabecalhoPagina titulo="Dados básicos da viagem" descricao="Preencha as informações principais para montarmos seu roteiro." />
      <form className="dados-viagem__formulario" onSubmit={salvar}>
        <Grid colunas={2}>
          <Campo rotulo="Cidade de origem" required value={viagem.origin} onChange={e => setViagem({...viagem, origin:e.target.value})} />
          <CampoSelect rotulo="Destino" value={viagem.destination} onChange={e => setViagem({...viagem, destination:e.target.value})}>{reserva.destinations.map(d => <option key={d.id} value={d.id}>{d.city} — {d.country}</option>)}</CampoSelect>
          <Campo rotulo="Data de partida (ida)" type="date" required value={viagem.departure} onChange={e => setViagem({...viagem, departure:e.target.value})} />
          <Campo rotulo="Data de retorno (volta)" type="date" required value={viagem.returnDate} onChange={e => setViagem({...viagem, returnDate:e.target.value})} />
          <CampoSelect rotulo="Quantidade de passageiros" value={viagem.passengers} onChange={e => setViagem({...viagem, passengers:Number(e.target.value)})}>{[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n}</option>)}</CampoSelect>
          <CampoSelect rotulo="Motivo / tipo de viagem" value={viagem.purpose} onChange={e => setViagem({...viagem, purpose:e.target.value === 'business' ? 'business' : 'leisure'})}><option value="leisure">Férias & Lazer</option><option value="business">Negócios</option></CampoSelect>
        </Grid>
        <PageActions back={caminhos.inicio}><Button type="submit" carregando={salvando}>Avançar para Preferências</Button></PageActions>
      </form>
    </Card>
  </div>;
}
export function DadosViagem() { return <ReservaEmEdicao>{dados => <FormularioViagem key={String(dados.reserva.confirmed)} {...dados} />}</ReservaEmEdicao>; }

