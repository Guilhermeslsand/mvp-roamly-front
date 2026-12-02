import type { DetalhesReserva } from '../../../../services/contratos';
import { formatarMoeda } from '../../../../utils/formatacao';
import { useNavigate } from 'react-router-dom';
import { caminhos } from '../../../../constantes/navegacao';
import '../../Reserva.css';

export function ResumoFinanceiro({ reserva, salvando }: Readonly<{ reserva: DetalhesReserva; salvando: boolean }>) {
  const navigate = useNavigate();

  return (
    <div
      className="card"
      style={{
        backgroundColor: '#16171d',
        color: '#f3f4f6',
        border: 'none',
      }}
    >
      <h3 style={{ color: '#fff', marginBottom: '20px', fontSize: '18px' }}>
        Resumo Financeiro
      </h3>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          fontSize: '14px',
          marginBottom: '24px',
          borderBottom: '1px solid #2e303a',
          paddingBottom: '20px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Passagens ({reserva.trip.passengers}x):</span>
          <span>{formatarMoeda(reserva.costs.flights)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Hospedagem ({reserva.nights}nts):</span>
          <span>{formatarMoeda(reserva.costs.hotel)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Passeios Adicionais:</span>
          <span>{formatarMoeda(reserva.costs.tours)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Taxas de Embarque:</span>
          <span>{formatarMoeda(reserva.costs.fees)}</span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
          fontSize: '18px',
          fontWeight: 'bold',
          color: '#10b981',
        }}
      >
        <span>TOTAL DA VIAGEM:</span>
        <span>{formatarMoeda(reserva.total)}</span>
      </div>

      <button
        type="button"
        className="btn-continuar-passageiros"
        disabled={salvando} onClick={() => navigate(caminhos.passageiros)}
      >
        Continuar para Passageiros
      </button>
    </div>
  );
}
