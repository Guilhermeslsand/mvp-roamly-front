/** Cliente REST, com renovação single-flight para JWT rotativo. Tokens em memória. */
export interface Tokens {
  token_acesso: string;
  token_atualizacao: string;
}

let tokens: Tokens | null = null;
let renovacao: Promise<Tokens> | null = null;
let geracao = 0;
const endereco = 'https://api-a3-usab.duckdns.org/api/v1'
  .trim()
  .replace(/\/+$/, '');

// Aceita tanto o domínio quanto a URL completa com /api/v1.
export const urlApi = endereco.endsWith('/api/v1')
  ? endereco
  : `${endereco}/api/v1`;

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

/** Interpreta JSON da resposta e converte erros HTTP em mensagens para a interface. */
async function ler<T>(res: Response): Promise<T> {
  if (res.ok) return res.json() as Promise<T>;
  const erro = await res.json().catch(() => ({}));
  const detalhe = erro.detail;
  if (Array.isArray(detalhe)) {
    throw new Error(
      detalhe
        .map(
          (e: { loc?: string[]; msg?: string }) =>
            `${e.loc?.slice(1).join('.') || 'Dados'}: ${e.msg || 'inválidos'}`
        )
        .join('; ')
    );
  }
  throw new Error(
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

/** Compartilha uma única renovação simultânea para respeitar o refresh token rotativo. */
async function renovar(): Promise<Tokens> {
  if (!tokens) throw new Error('Sessão encerrada. Entre novamente.');
  if (!renovacao) {
    const anterior = geracao;
    const refresh = tokens.token_atualizacao;
    const operacao = enviar('/autenticacao/renovar', 'POST', {
      token_atualizacao: refresh,
    }).then(async (res) => {
      if ([400, 401, 403].includes(res.status) && geracao === anterior)
        expirar();
      const novos = await ler<Tokens>(res);
      if (geracao !== anterior) throw new Error('Sessão alterada.');
      if (!novos.token_acesso || !novos.token_atualizacao) {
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

/** Envia login ou cadastro e salva os tokens recebidos somente em memória. */
export async function autenticar(
  dados: { email: string; senha: string; nome?: string; cpf?: string },
  cadastro: boolean
) {
  const anterior = geracao;
  const novos = await ler<Tokens>(
    await enviar(
      `/autenticacao/${cadastro ? 'cadastro' : 'entrar'}`,
      'POST',
      dados
    )
  );
  if (geracao !== anterior) throw new Error('Sessão alterada.');
  if (!novos.token_acesso || !novos.token_atualizacao) {
    throw new Error('A API não retornou os tokens de autenticação.');
  }
  definirSessao(novos);
}

/** Solicita a revogação da sessão e limpa os tokens mesmo se o servidor falhar. */
export async function sair() {
  try {
    if (tokens) await requisitar('/autenticacao/sair', 'POST');
  } finally {
    definirSessao(null);
  }
}
