import { useReserva } from '../../../contexts/ReservaContext';
import { Alert } from '../../../components/Alert/Alert';
import { Carregamento } from '../../../components/Carregamento/Carregamento';
import { Button } from '../../../components/Button/Button';
import { Navigate, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { caminhos } from '../../../constantes/navegacao';
import type { MetodoPagamento } from '../../../types/viagem';
import { PageActions } from '../../../components/PageActions/PageActions';
import { CabecalhoPagina } from '../../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../../components/Card/Card';
import { DadosPagamento } from './components/DadosPagamento';
import { MetodosPagamento } from './components/MetodosPagamento';
import '../Reserva.css';

/** Apresenta as condições do servidor e coordena a confirmação da simulação. */
export function Pagamento() {
  const navigate = useNavigate();
  const {
    reserva,
    carregando,
    salvando,
    erro,
    carregarReserva,
    selecionarPagamento,
    confirmarReserva,
  } = useReserva();
  const [aceitou, setAceitou] = useState(false);
  const [codigoConfirmado, setCodigoConfirmado] = useState<string | null>(null);
  if (carregando)
    return <Carregamento mensagem="Carregando viagem…" centralizado />;
  if (!reserva)
    return (
      <Alert variante="perigo">
        {erro || 'Dados indisponíveis.'}{' '}
        <Button
          variante="contorno"
          onClick={() => {
            setAceitou(false);
            carregarReserva();
          }}
        >
          Tentar novamente
        </Button>
      </Alert>
    );
  // Somente a resposta bem-sucedida desta tentativa libera a tela final.
  if (reserva.confirmed) {
    return codigoConfirmado && codigoConfirmado === reserva.bookingCode ? (
      <Navigate
        to={caminhos.confirmacao}
        replace
        state={{ codigo: codigoConfirmado }}
      />
    ) : (
      <Navigate to={caminhos.viagem} replace />
    );
  }
  const dadosValidos =
    reserva.passengers.length === reserva.trip.passengers &&
    reserva.passengers.every(
      (p) => p.name.trim() && p.passport.trim() && p.birth
    );
  const disponiveis = [...new Set(reserva.paymentOptions.map((p) => p.method))];
  const condicao = reserva.paymentDetails;
  const podeConfirmar =
    dadosValidos &&
    aceitou &&
    condicao !== null &&
    condicao.method === reserva.payment &&
    condicao.installments === reserva.installments &&
    condicao.payable === reserva.payable;
  /** Solicita uma nova cotação ao trocar a forma de pagamento, sem recalcular valores no navegador. */
  function alterarMetodo(metodo: MetodoPagamento) {
    const opcao =
      reserva?.paymentOptions.find(
        (p) => p.method === metodo && p.installments === 1
      ) ?? reserva?.paymentOptions.find((p) => p.method === metodo);
    if (opcao) {
      setAceitou(false);
      void selecionarPagamento(metodo, opcao.installments);
    }
  }

  return (
    <div className="pagamento-pagina" aria-busy={salvando}>
      {erro && (
        <Alert variante="perigo">
          {erro}{' '}
          <Button
            variante="contorno"
            tamanho="pequeno"
            disabled={salvando}
            onClick={() => {
              setAceitou(false);
              carregarReserva();
            }}
          >
            Atualizar dados
          </Button>
        </Alert>
      )}
      <Card className="reserva-card pagamento-pagina__card">
        <CabecalhoPagina
          titulo="Pagamento da reserva"
          descricao="Escolha o método de sua preferência para concluir a reserva."
        />

        <div className="pagamento-pagina__conteudo">
          <MetodosPagamento
            metodo={reserva.payment}
            disponiveis={disponiveis}
            salvando={salvando}
            aoSelecionar={alterarMetodo}
          />
          <DadosPagamento
            reserva={reserva}
            salvando={salvando}
            aoParcelar={(parcelas) => {
              setAceitou(false);
              void selecionarPagamento(reserva.payment, parcelas);
            }}
          />
          {!dadosValidos && (
            <Alert variante="perigo">
              Preencha os dados de todos os passageiros antes de finalizar.{' '}
              <Button onClick={() => navigate(caminhos.passageiros)}>
                Preencher passageiros
              </Button>
            </Alert>
          )}
          <label>
            <input
              type="checkbox"
              checked={aceitou}
              disabled={salvando || !dadosValidos || !condicao}
              onChange={(e) => setAceitou(e.target.checked)}
            />{' '}
            Aceito concluir a compra simulada, sem cobrança real.
          </label>
          <PageActions back={caminhos.passageiros}>
            <Button
              carregando={salvando}
              disabled={!podeConfirmar}
              onClick={() => {
                setAceitou(false);
                void confirmarReserva(true, reserva.payable, (dados) =>
                  setCodigoConfirmado(dados.bookingCode)
                );
              }}
            >
              Finalizar compra simulada
            </Button>
          </PageActions>
        </div>
      </Card>
    </div>
  );
}
