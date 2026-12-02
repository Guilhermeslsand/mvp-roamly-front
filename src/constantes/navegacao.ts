import {
  House,
  MapPin,
  SlidersHorizontal,
  Compass,
  Plane,
  ArrowLeftRight,
  Hotel,
  Ticket,
  ClipboardList,
  Users,
  CreditCard,
  CircleCheck,
  CalendarDays,
  UserRound,
} from 'lucide-react';
import { codificarReserva } from '../utils/codigoReserva';
import type { GrupoMenu } from '../types/navegacao.tipos';

/** Centraliza as rotas estáticas e as funções que incluem o código de uma reserva. */
export const caminhos = {
  inicio: '/',
  login: '/login',
  cadastro: '/cadastro',
  viagem: '/trip',
  preferencias: '/preferences',
  destinos: '/destinations',
  destinosEstilo: '/destinations/:estilo',
  destinosPraia: '/destinations/beach',
  destinosNeve: '/destinations/snow',
  destinosUrbano: '/destinations/urban',
  destinosTrilha: '/destinations/adventure',
  voos: '/flights',
  compararVoos: '/flights/compare',
  hoteis: '/hotels',
  passeios: '/tours',
  resumoReserva: '/booking/summary',
  passageiros: '/booking/passengers',
  pagamento: '/booking/payment',
  confirmacao: '/booking/confirmation',
  roteiro: '/itinerary',
  financeiro: '/finance',
  roteiroDetalhe: '/itinerary/:codigo',
  financeiroDetalhe: '/itinerary/:codigo/finance',
  roteiroReserva: (codigo: string) => `/itinerary/${codificarReserva(codigo)}`,
  financeiroReserva: (codigo: string) =>
    `/itinerary/${codificarReserva(codigo)}/finance`,
  minhaConta: '/account',
} as const;

/** Organiza as opções permanentes da sidebar; financeiro e bagagem não são links globais. */
export const GRUPOS_NAVEGACAO: GrupoMenu[] = [
  {
    id: 'planning',
    titulo: 'Planejamento',
    itens: [
      { id: 'home', rotulo: 'Início', caminho: caminhos.inicio, icone: House },
      {
        id: 'preferences',
        rotulo: 'Preferências',
        caminho: caminhos.preferencias,
        icone: SlidersHorizontal,
      },
      {
        id: 'destinations',
        rotulo: 'Sugestões de destinos',
        caminho: caminhos.destinos,
        caminhosRelacionados: [
          caminhos.destinosPraia,
          caminhos.destinosNeve,
          caminhos.destinosUrbano,
          caminhos.destinosTrilha,
        ],
        icone: Compass,
      },
    ],
  },
  {
    id: 'search',
    titulo: 'Pesquisa e seleção',
    itens: [
      {
        id: 'trip',
        rotulo: 'Dados da viagem',
        caminho: caminhos.viagem,
        icone: MapPin,
      },
      {
        id: 'flights',
        rotulo: 'Pesquisa de voos',
        caminho: caminhos.voos,
        icone: Plane,
      },
      {
        id: 'compare',
        rotulo: 'Comparar voos',
        caminho: caminhos.compararVoos,
        icone: ArrowLeftRight,
      },
      {
        id: 'hotels',
        rotulo: 'Hospedagem',
        caminho: caminhos.hoteis,
        icone: Hotel,
      },
      {
        id: 'tours',
        rotulo: 'Passeios & tours',
        caminho: caminhos.passeios,
        icone: Ticket,
      },
    ],
  },
  {
    id: 'booking',
    titulo: 'Reserva',
    itens: [
      {
        id: 'summary',
        rotulo: 'Resumo da reserva',
        caminho: caminhos.resumoReserva,
        icone: ClipboardList,
      },
      {
        id: 'passengers',
        rotulo: 'Passageiros',
        caminho: caminhos.passageiros,
        icone: Users,
      },
      {
        id: 'payment',
        rotulo: 'Pagamento',
        caminho: caminhos.pagamento,
        icone: CreditCard,
      },
      {
        id: 'confirmation',
        rotulo: 'Confirmação',
        caminho: caminhos.confirmacao,
        icone: CircleCheck,
      },
    ],
  },
  {
    id: 'management',
    titulo: 'Minha viagem',
    itens: [
      {
        id: 'itinerary',
        rotulo: 'Meu roteiro',
        caminho: caminhos.roteiro,
        icone: CalendarDays,
      },
      {
        id: 'account',
        rotulo: 'Minha conta',
        caminho: caminhos.minhaConta,
        icone: UserRound,
      },
    ],
  },
];
/** Lista plana das opções para metadados e navegação entre etapas. */
export const itensNavegacao = GRUPOS_NAVEGACAO.filter(
  (g) => g.id !== 'documentation'
).flatMap((g) => g.itens);
