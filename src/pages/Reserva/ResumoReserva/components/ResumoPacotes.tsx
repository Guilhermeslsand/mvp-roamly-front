import type { DetalhesReserva } from '../../../../services/contratos';
import { formatarData } from '../../../../utils/formatacao';
export function ResumoPacotes({ reserva }: Readonly<{ reserva: DetalhesReserva }>) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card">
        <div className="card-header">
          <span className="badge badge-success">Voo Escolhido</span>
          <span style={{ fontWeight: 600, color: '#0d9488' }}>
            {reserva.flight.airline}
          </span>
        </div>
        <p style={{ fontSize: '14px', color: '#4b5563' }}>
          {reserva.trip.origin} → {reserva.destination.city} ({reserva.destination.airport}) • {formatarData(reserva.trip.departure)} - {formatarData(reserva.trip.returnDate)} ({reserva.trip.passengers} passageiros)
        </p>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="badge badge-success">Hospedagem</span>
          <span style={{ fontWeight: 600, color: '#0d9488' }}>
            {reserva.hotel.name}
          </span>
        </div>
        <p style={{ fontSize: '14px', color: '#4b5563' }}>
          {reserva.nights} noites{reserva.hotel.roomType ? ` • ${reserva.hotel.roomType}` : ''}
        </p>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="badge badge-success">Passeios Incluídos</span>
          <span style={{ fontSize: '13px', fontWeight: 600 }}>
            {reserva.selectedTours.length} selecionado(s)
          </span>
        </div>
        <p style={{ fontSize: '14px', color: '#4b5563' }}>
          {reserva.selectedTours.map(t => t.title).join(' • ') || 'Nenhum passeio selecionado'}
        </p>
      </div>
    </div>
  );
}
