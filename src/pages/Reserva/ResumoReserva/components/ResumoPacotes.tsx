import '../../../../components/Badge/Badge.css';
import type { DetalhesReserva } from '../../../../types/servicos';
import { formatarData } from '../../../../utils/formatacao';
/** Apresenta os itens do pacote a partir da reserva compartilhada, sem duplicar estado. */
export function ResumoPacotes({ reserva }: Readonly<{ reserva: DetalhesReserva }>) {
  return (
    <div className="resumo-pacotes">
      <div className="card">
        <div className="card__cabecalho resumo-pacotes__cabecalho">
          <span className="badge badge--sucesso">Voo Escolhido</span>
          <span className="resumo-pacotes__destaque">
            {reserva.flight.airline}
          </span>
        </div>
        <p className="resumo-pacotes__descricao">
          {reserva.trip.origin} → {reserva.destination.city} ({reserva.destination.airport}) • {formatarData(reserva.trip.departure)} - {formatarData(reserva.trip.returnDate)} ({reserva.trip.passengers} passageiros)
        </p>
      </div>

      <div className="card">
        <div className="card__cabecalho resumo-pacotes__cabecalho">
          <span className="badge badge--sucesso">Hospedagem</span>
          <span className="resumo-pacotes__destaque">
            {reserva.hotel.name}
          </span>
        </div>
        <p className="resumo-pacotes__descricao">
          {reserva.nights} noites{reserva.hotel.roomType ? ` • ${reserva.hotel.roomType}` : ''}
        </p>
      </div>

      <div className="card">
        <div className="card__cabecalho resumo-pacotes__cabecalho">
          <span className="badge badge--sucesso">Passeios Incluídos</span>
          <span className="resumo-pacotes__quantidade">
            {reserva.selectedTours.length} selecionado(s)
          </span>
        </div>
        <p className="resumo-pacotes__descricao">
          {reserva.selectedTours.map(t => t.title).join(' • ') || 'Nenhum passeio selecionado'}
        </p>
      </div>
    </div>
  );
}
