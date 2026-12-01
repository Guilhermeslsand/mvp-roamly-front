import { useEffect, useState } from 'react';
import { servicos } from '../../services';
import type { DetalhesReserva } from '../../services/contratos';
import { Alert } from '../../components/Alert/Alert';
import { Button } from '../../components/Button/Button';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import { CabecalhoPagina } from '../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../components/Card/Card';
import { Etiqueta } from '../../components/Etiqueta/Etiqueta';
import { Table } from '../../components/Table/Table';
import { PageActions } from '../../components/PageActions/PageActions';
import { caminhos } from '../../constantes/navegacao';
import './MeuRoteiro.css';

import { formatarData } from '../../utils/formatacao';

export function DetalhesRoteiro({ codigo }: Readonly<{ codigo: string }>) {
  const [reserva, setReserva] = useState<DetalhesReserva | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let ativo = true;
    servicos.reserva
      .obterPorCodigo(codigo)
      .then((dados) => {
        if (ativo) setReserva(dados);
      })
      .catch((e: unknown) => {
        if (ativo)
          setErro(
            e instanceof Error
              ? e.message
              : 'Não foi possível carregar o roteiro.'
          );
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, [tentativa, codigo]);

  if (carregando)
    return <Carregamento mensagem="Carregando roteiro…" centralizado />;
  if (!reserva)
    return (
      <Alert variante="perigo">
        {erro ?? 'Roteiro indisponível.'}
        <Button
          variante="contorno"
          tamanho="pequeno"
          onClick={() => {
            setErro(null);
            setCarregando(true);
            setTentativa((n) => n + 1);
          }}
        >
          Tentar novamente
        </Button>
        <PageActions back={caminhos.roteiro} />
      </Alert>
    );
  const {
    destination,
    confirmed,
    trip,
    nights,
    flight,
    hotel,
    selectedTours,
    bookingCode,
  } = reserva;
  // A API fornece a viagem e as ofertas escolhidas, mas não agenda horários de passeios.
  const schedule = [
    {
      id: 'ida',
      when: formatarData(trip.departure),
      activity: 'Voo de ida',
      detail: `${flight.airline} · ${trip.origin} → ${destination.city} · ${flight.departure} – ${flight.arrival}`,
    },
    {
      id: 'hotel',
      when: `${formatarData(trip.departure)} – ${formatarData(trip.returnDate)}`,
      activity: 'Hospedagem',
      detail: `${hotel.name} · ${nights} noites (período da reserva)`,
    },
    ...selectedTours.map((passeio) => ({
      id: `passeio-${passeio.id}`,
      when: 'A definir',
      activity: passeio.title,
      detail: `${passeio.duration} · ${passeio.description}`,
    })),
    {
      id: 'volta',
      when: formatarData(trip.returnDate),
      activity: 'Retorno',
      detail: `${destination.city} → ${trip.origin} (horário a confirmar)`,
    },
  ];
  return (
    <div className="meu-roteiro-page">
      <CabecalhoPagina
        titulo="Detalhes do roteiro"
        descricao={`Organize sua viagem para ${destination.city}.`}
        acoes={
          <Etiqueta variante={confirmed ? 'sucesso' : 'alerta'}>
            {confirmed ? 'Reserva confirmada' : 'Planejamento'}
          </Etiqueta>
        }
      />
      {bookingCode && (
        <p>
          Código da reserva: <strong>{bookingCode}</strong>
        </p>
      )}
      <div className="meu-roteiro-page__grid">
        <Card>
          <h3>Destino</h3>
          <strong className="meu-roteiro-page__number">
            {destination.city}
          </strong>
          <p>{destination.country}</p>
        </Card>
        <Card>
          <h3>Duração</h3>
          <strong className="meu-roteiro-page__number">{nights} noites</strong>
          <p>
            {formatarData(trip.departure)} – {formatarData(trip.returnDate)}
          </p>
        </Card>
        <Card>
          <h3>Passageiros</h3>
          <strong className="meu-roteiro-page__number">
            {trip.passengers}
          </strong>
          <p>Viajantes no pacote</p>
        </Card>
      </div>
      <Card>
        <p>
          O roteiro é montado a partir da reserva. Datas e horários específicos
          dos passeios ainda não são fornecidos pela API.
        </p>
        <Table
          titulo="Programação da viagem (estimativa)"
          registros={schedule}
          obterChave={(r) => r.id}
          colunas={[
            { id: 'when', titulo: 'Data', renderizar: (r) => r.when },
            {
              id: 'activity',
              titulo: 'Atividade',
              renderizar: (r) => r.activity,
            },
            { id: 'detail', titulo: 'Detalhes', renderizar: (r) => r.detail },
          ]}
        />
      </Card>
      <PageActions
        back={caminhos.roteiro}
        next={caminhos.financeiroReserva(codigo)}
        label="Controle financeiro"
      />
    </div>
  );
}
