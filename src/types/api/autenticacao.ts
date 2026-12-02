/** Tokens JWT recebidos nos endpoints de autenticação e renovação. */
export interface Tokens {
  access_token: string;
  refresh_token: string;
}
