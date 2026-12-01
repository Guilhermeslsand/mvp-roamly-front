import { CabecalhoPagina } from '../../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../../components/Card/Card';
import { ResumoFinanceiro } from './components/ResumoFinanceiro';
import { ResumoPacotes } from './components/ResumoPacotes';
import '../Reserva.css';

export function ResumoReserva() {
  return (
    <div className="container">
      <Card className="reserva-pagina__card resumo-reserva__card">
        <CabecalhoPagina
          titulo="Resumo do Pacote e Valores"
          descricao="Revise todos os itens selecionados antes de preencher os dados dos passageiros."
        />

        <div className="resumo-reserva-layout">
          <ResumoPacotes />
          <ResumoFinanceiro />
        </div>
      </Card>
    </div>
  );
}
