import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AutenticacaoContext, type DadosCadastro } from './AutenticacaoContext';
import {
  autenticar,
  sair as encerrarSessao,
  temSessao,
} from '../services/http/cliente';

/** Compartilha a sessão; os tokens continuam exclusivamente no cliente HTTP. */
export function AutenticacaoProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [autenticado, setAutenticado] = useState(temSessao);
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [entrando, setEntrando] = useState(false);
  const operando = useRef(false);

  useEffect(() => {
    /** Recebe o evento do cliente HTTP e altera o estado de autenticação. */
    function sessaoExpirada() {
      setAutenticado(false);
      setMensagem('Sua sessão expirou. Entre novamente.');
    }
    window.addEventListener('roamly:sessao-expirada', sessaoExpirada);
    return () =>
      window.removeEventListener('roamly:sessao-expirada', sessaoExpirada);
  }, []);

  /** Coordena login/cadastro, bloqueia envios repetidos e atualiza o estado. */
  async function iniciar(
    dados: { email: string; senha: string; nome?: string; cpf?: string },
    cadastro: boolean
  ) {
    if (operando.current) return;
    operando.current = true;
    setEntrando(true);
    setMensagem(null);
    try {
      await autenticar(dados, cadastro);
      setAutenticado(true);
    } finally {
      operando.current = false;
      setEntrando(false);
    }
  }

  /** Encerra a sessão, atualiza a interface e informa falhas de revogação. */
  async function sair() {
    if (operando.current) return;
    operando.current = true;
    setEntrando(true);
    try {
      await encerrarSessao();
      setMensagem(null);
    } catch {
      setMensagem(
        'Sessão encerrada neste navegador, mas não foi possível confirmar o logout no servidor.'
      );
    } finally {
      setAutenticado(false);
      setEntrando(false);
      operando.current = false;
    }
  }

  return (
    <AutenticacaoContext.Provider
      value={{
        autenticado,
        mensagem,
        entrando,
        // O mesmo fluxo controla login e cadastro, evitando duplicar o estado de sessão.
        entrar: (email, senha) => iniciar({ email, senha }, false),
        // Cadastro utiliza o mesmo mecanismo de proteção contra submissões duplicadas.
        cadastrar: (dados: DadosCadastro) => iniciar(dados, true),
        sair,
      }}
    >
      {children}
    </AutenticacaoContext.Provider>
  );
}
