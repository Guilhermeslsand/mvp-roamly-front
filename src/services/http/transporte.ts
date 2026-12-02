const endereco = 'https://api-a3-usab.duckdns.org'
  .trim()
  .replace(/\/+$/, '');
// Aceita tanto o domínio quanto a URL completa com /api/v1.
export const urlApi = endereco.endsWith('/api/v1')
  ? endereco
  : `${endereco}/api/v1`;


/** Interpreta JSON da resposta e converte erros HTTP em mensagens para a interface. */
export async function ler<T>(res: Response): Promise<T> {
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
export async function enviar(
  caminho: string,
  metodo: string,
  corpo?: unknown,
  token?: string
) {
  try {
    return await fetch(`${urlApi}${caminho}`, {
      method: metodo,
      // Não envia nem recebe cookies de autenticação.
      credentials: 'omit',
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
