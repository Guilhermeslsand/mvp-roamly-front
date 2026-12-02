import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Wallet, Luggage, Users } from 'lucide-react';
import { servicos } from '../../services';
import type { ResumoReserva } from '../../services/contratos';
import { Button } from '../../components/Button/Button';
import { Card } from '../../components/Card/Card';
import { Table } from '../../components/Table/Table';
import { CabecalhoPagina } from '../../components/CabecalhoPagina/CabecalhoPagina';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import { Alert } from '../../components/Alert/Alert';
import { Modal } from '../../components/Modal/Modal';
import { PassageirosReserva } from '../../components/PassageirosReserva/PassageirosReserva';
import { ChecklistBagagem } from '../../components/ChecklistBagagem/ChecklistBagagem';
import { caminhos } from '../../constantes/navegacao';
import { formatarData, formatarMoeda } from '../../utils/formatacao';
import './MeuRoteiro.css';

/** Lista todas as reservas confirmadas; o código identifica cada viagem e seu checklist. */
export function MeuRoteiro() {
  const navigate = useNavigate();
  const [reservas, setReservas] = useState<ResumoReserva[]>([]);
  const [reservaPassageiros, setReservaPassageiros] =
    useState<ResumoReserva | null>(null);
  const [selecionada, setSelecionada] = useState<ResumoReserva | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let ativo = true;
    servicos.reserva
      .listar()
      .then((dados) => {
        if (ativo) setReservas(dados);
      })
      .catch((e: unknown) => {
        if (ativo)
          setErro(
            e instanceof Error
              ? e.message
              : 'Não foi possível carregar as reservas.'
          );
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, [tentativa]);

  return (
    <div className="meu-roteiro-page">
      <CabecalhoPagina
        titulo="Meu roteiro"
        descricao="Selecione uma reserva para consultar o roteiro, os gastos ou a lista de bagagem."
        acoes={
          <Button onClick={() => navigate(caminhos.viagem)}>
            Planejar viagem
          </Button>
        }
      />
      {carregando ? (
        <Carregamento mensagem="Carregando reservas…" centralizado />
      ) : erro ? (
        <Alert variante="perigo">
          {erro}{' '}
          <Button
            variante="contorno"
            onClick={() => {
              setErro('');
              setCarregando(true);
              setTentativa((n) => n + 1);
            }}
          >
            Tentar novamente
          </Button>
        </Alert>
      ) : (
        <Card>
          <Table
            titulo="Minhas reservas confirmadas"
            registros={reservas}
            obterChave={(r) => r.bookingCode}
            mensagemVazia="Você ainda não possui reservas confirmadas. Planeje uma viagem para começar."
            colunas={[
              {
                id: 'codigo',
                titulo: 'Reserva',
                renderizar: (r) => r.bookingCode,
              },
              {
                id: 'destino',
                titulo: 'Destino',
                renderizar: (r) =>
                  `${r.destination.city}, ${r.destination.country}`,
              },
              {
                id: 'periodo',
                titulo: 'Período',
                renderizar: (r) =>
                  `${formatarData(r.trip.departure)} – ${formatarData(r.trip.returnDate)}`,
              },
              {
                id: 'total',
                titulo: 'Valor',
                renderizar: (r) => formatarMoeda(r.payable),
              },
              {
                id: 'roteiro',
                titulo: 'Roteiro',
                renderizar: (r) => (
                  <Button
                    tamanho="pequeno"
                    variante="contorno"
                    iconeEsquerda={<CalendarDays size={16} />}
                    aria-label={`Ver roteiro ${r.destination.city}, ${r.bookingCode}`}
                    onClick={() =>
                      navigate(caminhos.roteiroReserva(r.bookingCode))
                    }
                  >
                    Detalhes
                  </Button>
                ),
              },
              {
                id: 'financeiro',
                titulo: 'Financeiro',
                renderizar: (r) => (
                  <Button
                    tamanho="pequeno"
                    variante="contorno"
                    iconeEsquerda={<Wallet size={16} />}
                    aria-label={`Financeiro ${r.destination.city}, ${r.bookingCode}`}
                    onClick={() =>
                      navigate(caminhos.financeiroReserva(r.bookingCode))
                    }
                  >
                    Gastos
                  </Button>
                ),
              },
              {
                id: 'passageiros',
                titulo: 'Passageiros',
                renderizar: (r) => (
                  <Button
                    tamanho="pequeno"
                    variante="contorno"
                    iconeEsquerda={<Users size={16} />}
                    aria-label={`Passageiros ${r.destination.city}, ${r.bookingCode}`}
                    onClick={() => setReservaPassageiros(r)}
                  >
                    Passageiros
                  </Button>
                ),
              },
              {
                id: 'bagagem',
                titulo: 'Checklist',
                renderizar: (r) => (
                  <Button
                    tamanho="pequeno"
                    variante="contorno"
                    iconeEsquerda={<Luggage size={16} />}
                    aria-label={`Checklist ${r.destination.city}, ${r.bookingCode}`}
                    onClick={() => setSelecionada(r)}
                  >
                    Bagagem
                  </Button>
                ),
              },
            ]}
          />
        </Card>
      )}
      <Modal
        aberto={reservaPassageiros !== null}
        titulo={`Passageiros${reservaPassageiros ? ` — ${reservaPassageiros.destination.city}` : ''}`}
        aoFechar={() => setReservaPassageiros(null)}
      >
        {reservaPassageiros && (
          <PassageirosReserva
            key={reservaPassageiros.bookingCode}
            codigo={reservaPassageiros.bookingCode}
          />
        )}
      </Modal>
      <Modal
        aberto={selecionada !== null}
        titulo={`Checklist da mala${selecionada ? ` — ${selecionada.destination.city}` : ''}`}
        aoFechar={() => setSelecionada(null)}
      >
        {selecionada && (
          <ChecklistBagagem
            key={selecionada.bookingCode}
            codigo={selecionada.bookingCode}
          />
        )}
      </Modal>
    </div>
  );
}
