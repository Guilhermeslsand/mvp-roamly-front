import type { PerfilApi } from '../../../types/api/perfil';
import type { Perfil } from '../../../types/viagem';

/** Converte dados do perfil retornados pela API. */
export const perfil = (p: PerfilApi): Perfil => ({
  name: p.nome,
  email: p.email,
  phone: p.telefone,
});

/** Traduz os campos editáveis do perfil para o PATCH. */
export const perfilApi = (p: Partial<Perfil>): Partial<PerfilApi> => ({
  nome: p.name,
  email: p.email,
  telefone: p.phone,
});
