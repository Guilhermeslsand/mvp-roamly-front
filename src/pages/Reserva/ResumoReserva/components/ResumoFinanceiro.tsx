import type { DetalhesReserva } from '../../../../types/servicos';
import { formatarMoeda } from '../../../../utils/formatacao';
import { useNavigate } from 'react-router-dom';
import { caminhos } from '../../../../constantes/navegacao';
import '../../Reserva.css';

/** Apresenta os valores calculados pelo servidor; os totais não são recalculados pelo componente. */
export function ResumoFinanceiro({ reserva, salvando }: Readonly<{ reserva: DetalhesReserva; salvando: boolean }>) {
  const navigate = useNavigate();

  return (
    <div
      className="card resumo-financeiro-reserva"
    >
      <h3 className="resumo-financeiro-reserva__titulo">
        Resumo Financeiro
      </h3>

      <div
        className="resumo-financeiro-reserva__custos"
      >
        <div className="resumo-financeiro-reserva__linha">
          <span>Passagens ({reserva.trip.passengers}x):</span>
          <span>{formatarMoeda(reserva.costs.flights)}</span>
        </div>
        <div className="resumo-financeiro-reserva__linha">
          <span>Hospedagem ({reserva.nights}nts):</span>
          <span>{formatarMoeda(reserva.costs.hotel)}</span>
        </div>
        <div className="resumo-financeiro-reserva__linha">
          <span>Passeios Adicionais:</span>
          <span>{formatarMoeda(reserva.costs.tours)}</span>
        </div>
        <div className="resumo-financeiro-reserva__linha">
          <span>Taxas de Embarque:</span>
          <span>{formatarMoeda(reserva.costs.fees)}</span>
        </div>
      </div>

      <div
        className="resumo-financeiro-reserva__total"
      >
        <span>TOTAL DA VIAGEM:</span>
        <span>{formatarMoeda(reserva.total)}</span>
      </div>

      <button
        type="button"
        className="resumo-financeiro-reserva__continuar"
        disabled={salvando} onClick={() => navigate(caminhos.passageiros)}
      >
        Continuar para Passageiros
      </button>
    </div>
  );
}
