export function ResumoPacotes() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="card">
            <div className="card-header">
              <span className="badge badge-success">Voo Escolhido</span>
              <span style={{ fontWeight: 600, color: '#0d9488' }}>
                Qatar Airways
              </span>
            </div>
            <p style={{ fontSize: '14px', color: '#4b5563' }}>
              São Paulo (GRU) → Kathmandu (KTM) • 12 Mai - 25 Mai (2
              Passageiros)
            </p>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="badge badge-success">Hospedagem</span>
              <span style={{ fontWeight: 600, color: '#0d9488' }}>
                Himalayan Boutique Hotel
              </span>
            </div>
            <p style={{ fontSize: '14px', color: '#4b5563' }}>
              13 noites • Quarto Duplo Deluxe com Vista para Montanhas
            </p>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="badge badge-success">Passeios Incluídos</span>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>
                1 selecionado(s)
              </span>
            </div>
            <p style={{ fontSize: '14px', color: '#4b5563' }}>
              Trekking Helicóptero Everest Acampamento Base
            </p>
          </div>
    </div>
);
}