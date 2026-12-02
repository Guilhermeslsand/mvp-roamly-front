import { CalendarDays, Wallet, Luggage, Users } from 'lucide-react';
import { Button } from '../../../../components/Button/Button';
import type { ResumoReserva } from '../../../../types/servicos';
import { formatarData, formatarMoeda } from '../../../../utils/formatacao';
import './TabelaReservas.css';

interface TabelaReservasProps {
  reservas: ResumoReserva[];
  aoVerRoteiro: (codigo: string) => void;
  aoVerFinanceiro: (codigo: string) => void;
  aoVerPassageiros: (reserva: ResumoReserva) => void;
  aoVerBagagem: (reserva: ResumoReserva) => void;
}
/** Representa reservas confirmadas, com ações próprias para cada registro. A página decide como navegar ou abrir modais. */
export function TabelaReservas({ reservas, aoVerRoteiro, aoVerFinanceiro, aoVerPassageiros, aoVerBagagem }: Readonly<TabelaReservasProps>) {
  return (
    <div className="tabela-reservas" tabIndex={0} role="region" aria-label="Minhas reservas confirmadas">
      <table className="tabela-reservas__estrutura">
        <caption className="tabela-reservas__titulo">Minhas reservas confirmadas</caption>
        <thead>
          <tr>
            <th scope="col" className="tabela-reservas__celula">Reserva</th>
            <th scope="col" className="tabela-reservas__celula">Destino</th>
            <th scope="col" className="tabela-reservas__celula">Período</th>
            <th scope="col" className="tabela-reservas__celula">Valor</th>
            <th scope="col" className="tabela-reservas__celula">Roteiro</th>
            <th scope="col" className="tabela-reservas__celula">Financeiro</th>
            <th scope="col" className="tabela-reservas__celula">Passageiros</th>
            <th scope="col" className="tabela-reservas__celula">Checklist</th>
          </tr>
        </thead>
        <tbody>
          {reservas.length ? reservas.map((r) => (
            <tr key={r.bookingCode}>
              <td className="tabela-reservas__celula">{r.bookingCode}</td>
              <td className="tabela-reservas__celula">{`${r.destination.city}, ${r.destination.country}`}</td>
              <td className="tabela-reservas__celula">{`${formatarData(r.trip.departure)} – ${formatarData(r.trip.returnDate)}`}</td>
              <td className="tabela-reservas__celula">{formatarMoeda(r.payable)}</td>
              <td className="tabela-reservas__celula">
                <Button
                  tamanho="pequeno"
                  variante="contorno"
                  iconeEsquerda={<CalendarDays size={16} />}
                  aria-label={`Ver roteiro ${r.destination.city}, ${r.bookingCode}`}
                  onClick={() =>
                    aoVerRoteiro(r.bookingCode)
                  }
                >
                  Detalhes
                </Button>
              </td>
              <td className="tabela-reservas__celula">
                <Button
                  tamanho="pequeno"
                  variante="contorno"
                  iconeEsquerda={<Wallet size={16} />}
                  aria-label={`Financeiro ${r.destination.city}, ${r.bookingCode}`}
                  onClick={() =>
                    aoVerFinanceiro(r.bookingCode)
                  }
                >
                  Gastos
                </Button>
              </td>
              <td className="tabela-reservas__celula">
                <Button
                  tamanho="pequeno"
                  variante="contorno"
                  iconeEsquerda={<Users size={16} />}
                  aria-label={`Passageiros ${r.destination.city}, ${r.bookingCode}`}
                  onClick={() => aoVerPassageiros(r)}
                >
                  Passageiros
                </Button>
              </td>
              <td className="tabela-reservas__celula">
                <Button
                  tamanho="pequeno"
                  variante="contorno"
                  iconeEsquerda={<Luggage size={16} />}
                  aria-label={`Checklist ${r.destination.city}, ${r.bookingCode}`}
                  onClick={() => aoVerBagagem(r)}
                >
                  Bagagem
                </Button>
              </td>
            </tr>
          )) : <tr>
            <td className="tabela-reservas__vazia" colSpan={8}>Você ainda não possui reservas confirmadas. Planeje uma viagem para começar.</td>
          </tr>}
        </tbody>
      </table>
    </div>
  );
}
