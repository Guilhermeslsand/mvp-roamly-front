import type {
  Destino,
  EstiloViagem,
  Voo,
  Hotel,
  Passeio,
  Viagem,
  Passageiro,
  MetodoPagamento,
  Despesa,
  ItemBagagem,
  Perfil,
} from '../types/viagem';

/** Resposta de consulta e atualização da reserva, incluindo a cotação calculada. */
export interface DetalhesReserva {
  trip: Viagem;
  destinations: Destino[];
  destination: Destino;
  flights: Voo[];
  flight: Voo;
  hotels: Hotel[];
  hotel: Hotel;
  tours: Passeio[];
  selectedTours: Passeio[];
  passengers: Passageiro[];
  payment: MetodoPagamento;
  confirmed: boolean;
  bookingCode: string | null;
  installments: number;
  paymentDetails: CondicaoPagamento | null;
  paymentOptions: CondicaoPagamento[];
  nights: number;
  costs: { flights: number; hotel: number; tours: number; fees: number };
  total: number;
  payable: number;
}

/** Registro compacto utilizado na tabela de roteiros confirmados. */
export interface ResumoReserva {
  bookingCode: string;
  destination: Destino;
  trip: Viagem;
  payable: number;
}

/** Contrato assíncrono do serviço de reserva. */
export interface ServicoReserva {
  obter(): Promise<DetalhesReserva>;
  listar(): Promise<ResumoReserva[]>;
  iniciar(): Promise<DetalhesReserva>;
  obterPorCodigo(codigo: string): Promise<DetalhesReserva>;
  atualizarPassageiro(
    codigo: string,
    indice: number,
    passageiro: Passageiro
  ): Promise<DetalhesReserva>;
  roteiro(): Promise<Roteiro>;
  atualizarViagem(patch: Partial<Viagem>): Promise<DetalhesReserva>;
  selecionarVoo(id: string): Promise<DetalhesReserva>;
  selecionarHotel(id: string): Promise<DetalhesReserva>;
  alternarPasseio(id: string): Promise<DetalhesReserva>;
  salvarPassageiros(passengers: Passageiro[]): Promise<DetalhesReserva>;
  selecionarPagamento(
    payment: MetodoPagamento,
    installments: number
  ): Promise<DetalhesReserva>;
  confirmar(
    acceptedSimulation: boolean,
    expectedAmount: number
  ): Promise<DetalhesReserva>;
}

/** Orçamento e despesas adicionais pertencentes à reserva selecionada. */
export interface DadosFinanceiros {
  /** Valor do pacote confirmado, calculado e persistido pelo backend. */
  payable: number;
  budget: number;
  expenses: Despesa[];
}
/** Operações financeiras; todas exigem o código da reserva. */
export interface ServicoFinanceiro {
  obter(codigo: string): Promise<DadosFinanceiros>;
  atualizarOrcamento(codigo: string, value: number): Promise<DadosFinanceiros>;
  adicionarDespesa(
    codigo: string,
    description: string,
    value: number
  ): Promise<DadosFinanceiros>;
  removerDespesa(codigo: string, id: string): Promise<DadosFinanceiros>;
}
/** Operações sobre a bagagem de uma reserva específica. */
export interface ServicoListaBagagem {
  obter(codigo: string): Promise<ItemBagagem[]>;
  alternar(codigo: string, id: string): Promise<ItemBagagem[]>;
  adicionar(codigo: string, label: string): Promise<ItemBagagem[]>;
}
/** Consulta e atualização dos dados do próprio usuário. */
export interface ServicoPerfil {
  obter(): Promise<Perfil>;
  atualizar(patch: Partial<Perfil>): Promise<Perfil>;
}
/** Cotação de uma condição de pagamento calculada no servidor. */
export interface CondicaoPagamento {
  method: MetodoPagamento;
  installments: number;
  subtotal: number;
  discount: number;
  interest: number;
  payable: number;
  installmentAmount: number;
  lastInstallmentAmount: number;
}
/** Atividade prevista no roteiro; horários podem ser desconhecidos. */
export interface AtividadeRoteiro {
  type: 'voo' | 'hotel' | 'passeio';
  title: string;
  description: string;
  startDate: string | null;
  endDate: string | null;
  startTime: string | null;
  endTime: string | null;
}
/** Resposta do endpoint legado de roteiro do planejamento atual. */
export interface Roteiro {
  destination: Destino;
  trip: Viagem;
  confirmed: boolean;
  bookingCode: string | null;
  activities: AtividadeRoteiro[];
}
/** Contrato de consulta de destinos e filtro por estilo. */
export interface ServicoCatalogo {
  listarDestinos(estilo?: EstiloViagem): Promise<Destino[]>;
}
/** Agrupa os contratos por domínio para consumo pelas páginas. */
export interface Servicos {
  catalogo: ServicoCatalogo;
  reserva: ServicoReserva;
  financeiro: ServicoFinanceiro;
  listaBagagem: ServicoListaBagagem;
  perfil: ServicoPerfil;
}
