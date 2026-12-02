import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import {
  filtrosIniciais,
  type FiltrosPesquisaVoos,
} from '../utils/filtrarVoos';
import { ReservaContext } from './ReservaContext';
import type { EstadoReserva } from './ReservaContext';
import { servicos } from '../services';
import { codigoReservaValido } from '../utils/codigoReserva';
import type { DetalhesReserva } from '../services/contratos';

/** Mantém um único rascunho durante o fluxo de planejamento e compra. */
export function ReservaProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [reserva, setReserva] = useState<DetalhesReserva | null>(null);
  const [filtrosVoos, setFiltrosVoos] = useState(filtrosIniciais);
  const [carregando, setCarregando] = useState(true);
  const [rotaSalvando, setRotaSalvando] = useState<string | null>(null);
  const [erro, setErro] = useState('');
  const [tentativa, setTentativa] = useState(0);
  const operando = useRef(false);
  const ativo = useRef(false);
  const { key } = useLocation();
  const rotaAtual = useRef(key);
  const consulta = useRef<{
    tentativa: number;
    promessa: Promise<DetalhesReserva>;
  } | null>(null);
  const servico = servicos.reserva;

  // Uma resposta atrasada não deve atualizar um Provider já desmontado (ex.: logout).
  useLayoutEffect(() => {
    ativo.current = true;
    return () => {
      ativo.current = false;
    };
  }, []);

  // Identifica a etapa atual sem remontar o contexto a cada navegação.
  useLayoutEffect(() => {
    rotaAtual.current = key;
  }, [key]);

  // Recupera o rascunho ao entrar no fluxo ou ao solicitar uma nova consulta.
  useEffect(() => {
    let vigente = true;
    // Reaproveita a consulta na verificação de efeitos do StrictMode em desenvolvimento.
    if (consulta.current?.tentativa !== tentativa) {
      consulta.current = { tentativa, promessa: servico.obter() };
    }
    consulta.current.promessa
      .then((dados) => {
        if (vigente) setReserva(dados);
      })
      .catch((e: unknown) => {
        if (vigente)
          setErro(
            e instanceof Error ? e.message : 'Falha ao carregar a viagem.'
          );
      })
      .finally(() => {
        if (vigente) setCarregando(false);
      });
    return () => {
      vigente = false;
    };
  }, [servico, tentativa]);

  /** Solicita uma nova leitura do servidor, sem alterar os dados persistidos. */
  function carregarReserva() {
    if (operando.current || carregando) return;
    setErro('');
    setCarregando(true);
    setTentativa((n) => n + 1);
  }

  /** Persiste uma alteração por vez e substitui o estado pela resposta completa da API. */
  async function executar(
    acao: () => Promise<DetalhesReserva>,
    aoConcluir?: (dados: DetalhesReserva) => void,
    permitirConfirmada = false
  ): Promise<boolean> {
    if (
      operando.current ||
      carregando ||
      !reserva ||
      !ativo.current ||
      (reserva.confirmed && !permitirConfirmada)
    )
      return false;
    const origem = rotaAtual.current;
    operando.current = true;
    setRotaSalvando(origem);
    setErro('');
    try {
      const dados = await acao();
      if (!ativo.current) return false;
      // Uma nova origem, destino ou período representa outra busca.
      if (
        dados.trip.origin !== reserva.trip.origin ||
        dados.trip.destination !== reserva.trip.destination ||
        dados.trip.departure !== reserva.trip.departure ||
        dados.trip.returnDate !== reserva.trip.returnDate ||
        permitirConfirmada
      ) {
        setFiltrosVoos(filtrosIniciais());
      }
      setReserva(dados);
      // Só avança automaticamente se o usuário ainda estiver na etapa de origem.
      if (rotaAtual.current === origem) aoConcluir?.(dados);
      return true;
    } catch (e) {
      if (ativo.current)
        setErro(
          e instanceof Error ? e.message : 'Não foi possível salvar a reserva.'
        );
      return false;
    } finally {
      operando.current = false;
      if (ativo.current) setRotaSalvando(null);
    }
  }

  // Os componentes solicitam operações de negócio, sem conhecer URLs ou o service.
  const valor: EstadoReserva = {
    reserva,
    filtrosVoos,
    alterarFiltrosVoos: (dados: Partial<FiltrosPesquisaVoos>) =>
      setFiltrosVoos((anteriores) => ({ ...anteriores, ...dados })),
    limparFiltrosVoos: () => setFiltrosVoos(filtrosIniciais()),
    // Uma etapa aberta durante uma gravação espera os dados novos antes de montar seus formulários.
    carregando: carregando || (rotaSalvando !== null && rotaSalvando !== key),
    salvando: rotaSalvando !== null,
    erro,
    carregarReserva,
    iniciarReserva: () => executar(() => servico.iniciar(), undefined, true),
    atualizarViagem: (dados, aoConcluir) =>
      executar(() => servico.atualizarViagem(dados), aoConcluir),
    selecionarVoo: (id) => executar(() => servico.selecionarVoo(id)),
    selecionarHotel: (id) => executar(() => servico.selecionarHotel(id)),
    alternarPasseio: (id) => executar(() => servico.alternarPasseio(id)),
    salvarPassageiros: (passageiros, aoConcluir) =>
      executar(() => servico.salvarPassageiros(passageiros), aoConcluir),
    selecionarPagamento: (metodo, parcelas) =>
      executar(() => servico.selecionarPagamento(metodo, parcelas)),
    confirmarReserva: (aceitou, valorEsperado, aoConcluir) =>
      executar(async () => {
        const dados = await servico.confirmar(aceitou, valorEsperado);
        if (!dados.confirmed || !codigoReservaValido(dados.bookingCode))
          throw new Error(
            'A API não confirmou a reserva. Atualize os dados antes de tentar novamente.'
          );
        return dados;
      }, aoConcluir),
  };

  return (
    <ReservaContext.Provider value={valor}>{children}</ReservaContext.Provider>
  );
}
