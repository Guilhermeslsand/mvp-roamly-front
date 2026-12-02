import { useReserva } from '../../../contexts/ReservaContext';
import { Alert } from '../../../components/Alert/Alert';
import { Carregamento } from '../../../components/Carregamento/Carregamento';
import { Button } from '../../../components/Button/Button';
import { Navigate } from 'react-router-dom';
import { caminhos } from '../../../constantes/navegacao';
import { FormularioPassageiros } from './components/FormularioPassageiros';

import '../Reserva.css';

/** Verifica se o rascunho permite edição e encaminha os dados para o formulário específico. */
export function Passageiros() {
  const {
    reserva,
    carregando,
    salvando,
    erro,
    carregarReserva,
    salvarPassageiros,
    atualizarViagem,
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
  if (reserva.confirmed) return <Navigate to={caminhos.viagem} replace />;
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
      <FormularioPassageiros
        key={`${reserva.trip.destination}:${reserva.trip.departure}:${reserva.trip.returnDate}`}
        reserva={reserva}
        salvando={salvando}
        salvarPassageiros={salvarPassageiros}
        atualizarViagem={atualizarViagem}
      />
    </>
  );
}
