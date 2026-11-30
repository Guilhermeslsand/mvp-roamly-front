import { useNavigate } from 'react-router-dom';
import { caminhos } from '../../../../constantes/navegacao';
import '../../Reserva.css';

export function ResumoFinanceiro() {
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
                    <span>Passagens (2x):</span>
                    <span>R$ 10.400</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Hospedagem (13nts):</span>
                    <span>R$ 3.640</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Passeios Adicionais:</span>
                    <span>R$ 1.450</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Taxas de Embarque:</span>
                    <span>R$ 380</span>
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
                <span>R$ 15.870</span>
            </div>

            <button
                type="button"
                className="btn-continuar-passageiros"
                onClick={() => navigate(caminhos.passageiros)}
            >
                Continuar para Passageiros
            </button>

        </div>
    );
}