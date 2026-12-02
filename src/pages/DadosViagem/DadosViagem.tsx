import { useReserva } from '../../contexts/ReservaContext';
import { Alert } from '../../components/Alert/Alert';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import type { DetalhesReserva } from '../../types/servicos';
import type { AcoesReserva } from '../../contexts/ReservaContext';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { CabecalhoPagina } from '../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../components/Card/Card';

import { Grid } from '../../components/Grid/Grid';
import { PageActions } from '../../components/PageActions/PageActions';
import { Button } from '../../components/Button/Button';
import { caminhos } from '../../constantes/navegacao';
import './DadosViagem.css';

/** Formulário de viagem preenchido com o rascunho retornado pela API. */
function FormularioViagem({
  reserva,
  salvando,
  atualizarViagem,
  iniciarReserva,
}: Pick<AcoesReserva, 'atualizarViagem' | 'iniciarReserva'> & {
  reserva: DetalhesReserva;
  salvando: boolean;
}) {
  const navigate = useNavigate();
  const [viagem, setViagem] = useState(reserva.trip);
  /** Impede o envio HTML padrão e persiste os dados do formulário antes de avançar ou atualizar a interface. */
  function salvar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void atualizarViagem(viagem, () => navigate(caminhos.voos));
  }
  if (reserva.confirmed)
    return (
      <Card>
        <CabecalhoPagina
          titulo="Planejar nova viagem"
          descricao="Comece um novo planejamento. Suas viagens anteriores ficam disponíveis em Meu roteiro."
        />
        <Button carregando={salvando} onClick={() => void iniciarReserva()}>
          Iniciar planejamento
        </Button>
        <PageActions back={caminhos.roteiro} />
      </Card>
    );
  return (
    <div className="dados-viagem">
      <Card className="dados-viagem__painel">
        <CabecalhoPagina
          titulo="Dados básicos da viagem"
          descricao="Preencha as informações principais para montarmos seu roteiro."
        />
        <form className="dados-viagem__formulario" onSubmit={salvar}>
          <Grid colunas={2}>
            <label className="dados-viagem__campo">
              <span className="dados-viagem__rotulo">Cidade de origem</span>
              <input className="dados-viagem__entrada"
                disabled={salvando}
                required
                value={viagem.origin}
                onChange={(e) => setViagem({ ...viagem, origin: e.target.value })} />
            </label>
            <label className="dados-viagem__campo">
              <span className="dados-viagem__rotulo">Destino</span>
              <select className="dados-viagem__entrada"
                disabled={salvando}
                value={viagem.destination}
                onChange={(e) =>
                  setViagem({ ...viagem, destination: e.target.value })
                }>{reserva.destinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.city} — {d.country}
                  </option>
                ))}</select>
            </label>
            <label className="dados-viagem__campo">
              <span className="dados-viagem__rotulo">Data de partida (ida)</span>
              <input className="dados-viagem__entrada"
                disabled={salvando}
                type="date"
                required
                value={viagem.departure}
                onChange={(e) =>
                  setViagem({ ...viagem, departure: e.target.value })
                } />
            </label>
            <label className="dados-viagem__campo">
              <span className="dados-viagem__rotulo">Data de retorno (volta)</span>
              <input className="dados-viagem__entrada"
                disabled={salvando}
                type="date"
                required
                value={viagem.returnDate}
                onChange={(e) =>
                  setViagem({ ...viagem, returnDate: e.target.value })
                } />
            </label>
            <label className="dados-viagem__campo">
              <span className="dados-viagem__rotulo">Quantidade de passageiros</span>
              <select className="dados-viagem__entrada"
                disabled={salvando}
                value={viagem.passengers}
                onChange={(e) =>
                  setViagem({ ...viagem, passengers: Number(e.target.value) })
                }>{[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}</select>
            </label>
            <label className="dados-viagem__campo">
              <span className="dados-viagem__rotulo">Motivo / tipo de viagem</span>
              <select className="dados-viagem__entrada"
                disabled={salvando}
                value={viagem.purpose}
                onChange={(e) =>
                  setViagem({
                    ...viagem,
                    purpose:
                      e.target.value === 'business' ? 'business' : 'leisure',
                  })
                }><option value="leisure">Férias & Lazer</option><option value="business">Negócios</option></select>
            </label>
          </Grid>
          <PageActions back={caminhos.destinos}>
            <Button type="submit" carregando={salvando}>
              Pesquisar
            </Button>
          </PageActions>
        </form>
      </Card>
    </div>
  );
}

/** Controla os estados da consulta e monta o formulário com os dados do rascunho disponível. */
export function DadosViagem() {
  const {
    reserva,
    carregando,
    salvando,
    erro,
    carregarReserva,
    atualizarViagem,
    iniciarReserva,
  } = useReserva();
  if (carregando)
    return <Carregamento mensagem="Carregando viagem…" centralizado />;
  if (!reserva)
    return (
      <Alert variante="perigo">
        {erro || 'Dados indisponíveis.'}{' '}
        <Button variante="contorno" onClick={carregarReserva}>
          Tentar novamente
        </Button>
      </Alert>
    );
  return (
    <>
      {erro && (
        <Alert variante="perigo">
          {erro}{' '}
          <Button
            variante="contorno"
            tamanho="pequeno"
            disabled={salvando}
            onClick={carregarReserva}
          >
            Atualizar dados
          </Button>
        </Alert>
      )}
      <FormularioViagem
        key={JSON.stringify(reserva.trip) + String(reserva.confirmed)}
        reserva={reserva}
        salvando={salvando}
        atualizarViagem={atualizarViagem}
        iniciarReserva={iniciarReserva}
      />
    </>
  );
}
