import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AutenticacaoContext, type DadosCadastro } from './AutenticacaoContext';
import {
  autenticar,
  sair as encerrarSessao,
  temSessao,
  restaurarSessao,
} from '../services/http/cliente';

/** Compartilha a sessão e restaura o access token a partir do cookie HttpOnly. */
export function AutenticacaoProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [autenticado, setAutenticado] = useState(temSessao);
  const [inicializando, setInicializando] = useState(!temSessao());
  const [erroInicializacao, setErroInicializacao] = useState<string | null>(null);
  const [tentativa, setTentativa] = useState(0);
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

  useEffect(() => {
    let ativo = true;
    // A Promise single-flight do cliente também cobre a dupla montagem do StrictMode.
    void restaurarSessao()
      .then((valida) => { if (ativo) setAutenticado(valida); })
      .catch((erro: unknown) => {
        if (ativo) setErroInicializacao(erro instanceof Error ? erro.message : 'Não foi possível verificar a sessão.');
      })
      .finally(() => { if (ativo) setInicializando(false); });
    return () => { ativo = false; };
  }, [tentativa]);

  /** Permite recuperar a sessão depois de uma falha temporária da API. */
  function tentarRestaurar() {
    setErroInicializacao(null);
    setInicializando(true);
    setTentativa((valor) => valor + 1);
  }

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
      setAutenticado(false);
    } catch {
      // Não declarar logout concluído se o cookie/sessão ainda puder ser utilizado.
      setMensagem('Não foi possível encerrar a sessão no servidor. Tente sair novamente.');
    } finally {
      setEntrando(false);
      operando.current = false;
    }
  }

  return (
    <AutenticacaoContext.Provider
      value={{
        autenticado,
        inicializando,
        erroInicializacao,
        tentarRestaurar,
        mensagem,
        entrando,
        entrar: (email, senha) => iniciar({ email, senha }, false),
        cadastrar: (dados: DadosCadastro) => iniciar(dados, true),
        sair,
      }}
    >
      {children}
    </AutenticacaoContext.Provider>
  );
}
