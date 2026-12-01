import type { ReactNode } from 'react';
import { useReserva } from '../../contexts/ReservaContext';
import type { AcoesReserva } from '../../contexts/ReservaContext';
import type { DetalhesReserva } from '../../services/contratos';
import { Alert } from '../Alert/Alert';
import { Button } from '../Button/Button';
import { Carregamento } from '../Carregamento/Carregamento';

/** Dados disponíveis às etapas depois que o planejamento foi carregado. */
export interface EdicaoReserva extends AcoesReserva {
  reserva: DetalhesReserva;
  salvando: boolean;
}

/** Apresenta carregamento e erros do Context; não consulta a API nem mantém estado próprio. */
export function ReservaEmEdicao({
  children,
}: Readonly<{ children: (dados: EdicaoReserva) => ReactNode }>) {
  const contexto = useReserva();
  const { reserva, carregando, erro, carregarReserva } = contexto;

  if (carregando)
    return <Carregamento mensagem="Carregando viagem…" centralizado />;
  return (
    <>
      {erro && (
        <Alert variante="perigo">
          {erro}
          {reserva && (
            <Button
              variante="contorno"
              onClick={carregarReserva}
              disabled={contexto.salvando}
            >
              Atualizar dados
            </Button>
          )}
        </Alert>
      )}
      {!reserva ? (
        <Button onClick={carregarReserva}>Tentar novamente</Button>
      ) : (
        children({ ...contexto, reserva })
      )}
    </>
  );
}
