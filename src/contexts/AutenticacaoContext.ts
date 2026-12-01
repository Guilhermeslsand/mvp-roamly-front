import { createContext, useContext } from 'react';

export interface DadosCadastro {
  nome: string;
  email: string;
  cpf: string;
  senha: string;
}

interface EstadoAutenticacao {
  autenticado: boolean;
  mensagem: string | null;
  entrando: boolean;
  entrar: (email: string, senha: string) => Promise<void>;
  cadastrar: (dados: DadosCadastro) => Promise<void>;
  sair: () => Promise<void>;
}

export const AutenticacaoContext = createContext<EstadoAutenticacao | null>(
  null
);

/** Disponibiliza somente o estado de sessão compartilhado pela aplicação. */
export function useAutenticacao() {
  const contexto = useContext(AutenticacaoContext);
  if (!contexto) throw new Error('AutenticacaoProvider não encontrado.');
  return contexto;
}
