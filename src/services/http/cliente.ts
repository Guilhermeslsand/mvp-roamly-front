import { enviar, ler } from './transporte';
export { urlApi } from './transporte';

import type { Tokens } from '../../types/api/autenticacao';
export type { Tokens } from '../../types/api/autenticacao';

let tokens: Tokens | null = null;
let renovacao: Promise<Tokens> | null = null;
let geracao = 0;
/** Troca os tokens e invalida renovações iniciadas na sessão anterior. */
export function definirSessao(novos: Tokens | null) {
  geracao++;
  tokens = novos;
  renovacao = null;
}

/** Informa se existe sessão em memória no navegador. */
export function temSessao() {
  return tokens !== null;
}
/** Limpa a sessão e notifica o provider para redirecionar ao login. */
function expirar() {
  definirSessao(null);
  window.dispatchEvent(new Event('roamly:sessao-expirada'));
}

/** Compartilha uma única renovação simultânea para respeitar o refresh token rotativo. */
async function renovar(): Promise<Tokens> {
  if (!tokens) throw new Error('Sessão encerrada. Entre novamente.');
  if (!renovacao) {
    const anterior = geracao;
    const refresh = tokens.refresh_token;
    const operacao = enviar('/auth/refresh', 'POST', {
      refresh_token: refresh,
    }).then(async (res) => {
      if ([400, 401, 403].includes(res.status) && geracao === anterior)
        expirar();
      const novos = await ler<Tokens>(res);
      if (geracao !== anterior) throw new Error('Sessão alterada.');
      if (!novos.access_token || !novos.refresh_token) {
        expirar();
        throw new Error('A API não retornou os tokens de renovação.');
      }
      tokens = novos;
      return novos;
    });
    renovacao = operacao;
    void operacao
      .finally(() => {
        if (renovacao === operacao) renovacao = null;
      })
      .catch(() => {});
  }
  return renovacao;
}

/** Executa uma operação autenticada, renova em caso de 401 e tenta novamente uma vez. */
export async function requisitar<T>(
  caminho: string,
  metodo = 'GET',
  corpo?: unknown
): Promise<T> {
  if (!tokens) throw new Error('Entre para acessar seus dados.');
  const anterior = geracao;
  const enviado = tokens.access_token;
  let res = await enviar(caminho, metodo, corpo, enviado);
  if (geracao !== anterior) throw new Error('Sessão alterada.');
  if (res.status === 401) {
    // Se outro request já renovou, reutiliza o novo access token.
    const novos =
      tokens && tokens.access_token !== enviado ? tokens : await renovar();
    if (geracao !== anterior) throw new Error('Sessão alterada.');
    res = await enviar(caminho, metodo, corpo, novos.access_token);
    if (res.status === 401 && geracao === anterior) expirar();
  }
  if (geracao !== anterior) throw new Error('Sessão alterada.');
  return ler<T>(res);
}

/** Envia login ou cadastro e salva os tokens recebidos somente em memória. */
export async function autenticar(
  dados: { email: string; senha: string; nome?: string; cpf?: string },
  cadastro: boolean
) {
  const anterior = geracao;
  // As rotas /auth/* recebem os campos originais em inglês e retornam JWTs em JSON.
  const corpo = cadastro
    ? {
        name: dados.nome,
        email: dados.email,
        cpf: dados.cpf,
        password: dados.senha,
      }
    : { email: dados.email, password: dados.senha };
  const novos = await ler<Tokens>(
    await enviar(cadastro ? '/auth/register' : '/auth/login', 'POST', corpo)
  );
  if (geracao !== anterior) throw new Error('Sessão alterada.');
  if (!novos.access_token || !novos.refresh_token) {
    throw new Error('A API não retornou os tokens de autenticação.');
  }
  definirSessao(novos);
}

/** Solicita a revogação da sessão e limpa os tokens mesmo se o servidor falhar. */
export async function sair() {
  try {
    if (tokens) await requisitar('/auth/logout', 'POST');
  } finally {
    definirSessao(null);
  }
}
