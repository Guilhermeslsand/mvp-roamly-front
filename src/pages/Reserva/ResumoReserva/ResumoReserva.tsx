import { useReserva } from '../../../contexts/ReservaContext';
import { Alert } from '../../../components/Alert/Alert';
import { Carregamento } from '../../../components/Carregamento/Carregamento';
import { Button } from '../../../components/Button/Button';
import { Navigate } from 'react-router-dom';
import { caminhos } from '../../../constantes/navegacao';
import { CabecalhoPagina } from '../../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../../components/Card/Card';
import { ResumoFinanceiro } from './components/ResumoFinanceiro';
import { ResumoPacotes } from './components/ResumoPacotes';
import '../Reserva.css';

/** Reúne as ofertas escolhidas e o total do rascunho antes do cadastro de passageiros. */
export function ResumoReserva() {
  const { reserva, carregando, salvando, erro, carregarReserva } = useReserva();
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
    <div className="resumo-reserva" aria-busy={salvando}>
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
      <Card className="reserva-card resumo-reserva__card">
        <CabecalhoPagina
          titulo="Resumo do Pacote e Valores"
          descricao="Revise todos os itens selecionados antes de preencher os dados dos passageiros."
        />

        <div className="resumo-reserva__layout">
          <ResumoPacotes reserva={reserva} />
          <ResumoFinanceiro reserva={reserva} salvando={salvando} />
        </div>
      </Card>
    </div>
  );
}
