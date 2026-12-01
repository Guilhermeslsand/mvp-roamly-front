import { createContext, useContext } from 'react';

/** Informações necessárias à criação da conta. */
export interface DadosCadastro {
  nome: string;
  email: string;
  cpf: string;
  senha: string;
}

/** Contrato do estado e das ações de autenticação compartilhadas. */
interface EstadoAutenticacao {
  autenticado: boolean;
  inicializando: boolean;
  erroInicializacao: string | null;
  tentarRestaurar: () => void;
  mensagem: string | null;
  entrando: boolean;
  entrar: (email: string, senha: string) => Promise<void>;
  cadastrar: (dados: DadosCadastro) => Promise<void>;
  sair: () => Promise<void>;
}

/** Contexto compartilhado; o provider fornece seu valor na raiz da aplicação. */
export const AutenticacaoContext = createContext<EstadoAutenticacao | null>(
  null
);

/** Disponibiliza somente o estado de sessão compartilhado pela aplicação. */
export function useAutenticacao() {
  const contexto = useContext(AutenticacaoContext);
  if (!contexto) throw new Error('AutenticacaoProvider não encontrado.');
  return contexto;
}
