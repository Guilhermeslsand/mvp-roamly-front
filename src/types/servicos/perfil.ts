import type { Perfil } from '../viagem';

/** Consulta e atualização dos dados do próprio usuário. */
export interface ServicoPerfil {
  obter(): Promise<Perfil>;
  atualizar(patch: Partial<Perfil>): Promise<Perfil>;
}
