/** Cliente REST, com renovação single-flight para JWT rotativo. Tokens em memória. */
export interface Tokens {
  token_acesso: string;
  usuario: { id: string };
}
let tokens: Tokens | null = null;
let renovacao: Promise<Tokens> | null = null;
let geracao = 0;
let filaSessao: Promise<unknown> = Promise.resolve();
const endereco = 'https://api-a3-usab.duckdns.org'
  .trim()
  .replace(/\/+$/, '');

// Aceita tanto o domínio quanto a URL completa com /api/v1.
export const urlApi = endereco.endsWith('/api/v1')
  ? endereco
  : `${endereco}/api/v1`;

/** Troca o access token e invalida renovações iniciadas na sessão anterior. */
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

/** Erro HTTP com status para diferenciar sessão expirada de falha temporária. */
export class ErroHttp extends Error {
  readonly status: number;
  constructor(status: number, mensagem: string) {
    super(mensagem);
    this.status = status;
  }
}

/** Serializa alterações do cookie entre abas da mesma origem (Chrome/HTTPS). */
function comBloqueioSessao<T>(operacao: () => Promise<T>): Promise<T> {
  const resultado = filaSessao.then(() => navigator.locks
    ? navigator.locks.request(`roamly:auth:${urlApi}`, operacao)
    : operacao());
  // Mesmo sem Web Locks, as alterações de cookie nesta aba não se sobrepõem.
  filaSessao = resultado.catch(() => {});
  return resultado;
}

// A troca de conta ou logout em outra aba invalida a memória desta aba.
// Nenhum token é enviado pelo canal: o novo carregamento consulta o cookie.
const canalSessao = typeof BroadcastChannel !== 'undefined'
  ? new BroadcastChannel(`roamly:auth:${urlApi}`)
  : null;
if (canalSessao) {
  canalSessao.onmessage = (evento) => {
    if (evento.data !== 'sessao-alterada') return;
    definirSessao(null);
    window.location.reload();
  };
}

/** Notifica outras abas após login/logout, nunca durante a renovação. */
function notificarOutrasAbas() {
  canalSessao?.postMessage('sessao-alterada');
}

/** Valida a identidade junto com o access token recebido da API. */
function validarTokens(novos: Tokens) {
  if (!novos.token_acesso || !novos.usuario?.id) {
    throw new Error('A API não retornou os dados de autenticação esperados.');
  }
}

/** Interpreta JSON da resposta e converte erros HTTP em mensagens para a interface. */
async function ler<T>(res: Response): Promise<T> {
  if (res.ok) return res.json() as Promise<T>;
  const erro = await res.json().catch(() => ({}));
  const detalhe = erro.detail;
  if (Array.isArray(detalhe)) {
    throw new ErroHttp(
      res.status,
      detalhe
        .map(
          (e: { loc?: string[]; msg?: string }) =>
            `${e.loc?.slice(1).join('.') || 'Dados'}: ${e.msg || 'inválidos'}`
        )
        .join('; ')
    );
  }
  throw new ErroHttp(
    res.status,
    typeof detalhe === 'string' ? detalhe : `Falha na API (${res.status}).`
  );
}

/** Executa fetch com URL, método, cabeçalhos e corpo JSON quando necessário. */
async function enviar(
  caminho: string,
  metodo: string,
  corpo?: unknown,
  token?: string
) {
  try {
    return await fetch(`${urlApi}${caminho}`, {
      method: metodo,
      // Apenas autenticação envia/recebe o cookie; demais endpoints usam Bearer.
      credentials: caminho.startsWith('/autenticacao/') ? 'include' : 'omit',
      cache: 'no-store',
      headers: {
        ...(corpo !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(corpo !== undefined ? { body: JSON.stringify(corpo) } : {}),
    });
  } catch {
    throw new Error(
      'Não foi possível conectar à API Roamly. Verifique o backend e o endereço configurado.'
    );
  }
}

/** Compartilha a renovação na aba, inclusive durante a inicialização após F5. */
async function renovar(): Promise<Tokens> {
  if (!renovacao) {
    const anterior = geracao;
    const operacao = comBloqueioSessao(async () => {
      if (geracao !== anterior) throw new Error('Sessão alterada.');
      // O navegador envia automaticamente o refresh HttpOnly. Nenhum token no JSON.
      const res = await enviar('/autenticacao/renovar', 'POST');
      if (res.status === 401 && geracao === anterior && tokens) expirar();
      const novos = await ler<Tokens>(res);
      if (geracao !== anterior) throw new Error('Sessão alterada.');
      validarTokens(novos);
      // Nunca repete uma operação de um cliente com o token de outro cliente.
      if (tokens && tokens.usuario.id !== novos.usuario.id) {
        expirar();
        throw new Error('A conta da sessão mudou. Entre novamente.');
      }
      tokens = novos;
      return novos;
    });
    renovacao = operacao;
    void operacao.finally(() => {
      if (renovacao === operacao) renovacao = null;
    }).catch(() => {});
  }
  return renovacao;
}

/** Recupera o access token após recarregar a aplicação. 401 significa ausência de sessão. */
export async function restaurarSessao(): Promise<boolean> {
  if (temSessao()) return true;
  try {
    await renovar();
    return true;
  } catch (erro) {
    if (erro instanceof ErroHttp && erro.status === 401) return false;
    throw erro; // Rede, CORS, 429 e 5xx: permitir nova tentativa sem redirecionar.
  }
}

/** Executa uma operação autenticada, renova em caso de 401 e tenta novamente uma vez. */
export async function requisitar<T>(
  caminho: string,
  metodo = 'GET',
  corpo?: unknown
): Promise<T> {
  if (!tokens) throw new Error('Entre para acessar seus dados.');
  const anterior = geracao;
  const enviado = tokens.token_acesso;
  let res = await enviar(caminho, metodo, corpo, enviado);
  if (geracao !== anterior) throw new Error('Sessão alterada.');
  if (res.status === 401) {
    // Se outro request já renovou, reutiliza o novo access token.
    const novos =
      tokens && tokens.token_acesso !== enviado ? tokens : await renovar();
    if (geracao !== anterior) throw new Error('Sessão alterada.');
    res = await enviar(caminho, metodo, corpo, novos.token_acesso);
    if (res.status === 401 && geracao === anterior) expirar();
  }
  if (geracao !== anterior) throw new Error('Sessão alterada.');
  return ler<T>(res);
}

/** Recebe somente o access token; o navegador armazena o cookie da resposta. */
export async function autenticar(
  dados: { email: string; senha: string; nome?: string; cpf?: string },
  cadastro: boolean
) {
  await comBloqueioSessao(async () => {
    const anterior = geracao;
    const novos = await ler<Tokens>(await enviar(
      `/autenticacao/${cadastro ? 'cadastro' : 'entrar'}`, 'POST', dados
    ));
    if (geracao !== anterior) throw new Error('Sessão alterada.');
    validarTokens(novos);
    definirSessao(novos);
    notificarOutrasAbas();
  });
}

/** Logout usa o cookie diretamente; não precisa renovar um access token expirado. */
export async function sair() {
  await comBloqueioSessao(async () => {
    await ler(await enviar('/autenticacao/sair', 'POST', undefined, tokens?.token_acesso));
    definirSessao(null);
    notificarOutrasAbas();
  });
}

