import type { ServicoPerfil } from '../../types/servicos';
import type { PerfilApi } from '../../types/api/perfil';
import { perfil, perfilApi } from './mapeadores/perfil';
import { requisitar } from './cliente';

/** Operações HTTP de perfil, isoladas da interface React. */
export const perfilService: ServicoPerfil = {
  // Consulta o perfil autenticado.
  obter: () => requisitar<PerfilApi>('/perfil').then(perfil),
  // Persiste somente os campos editáveis informados.
  atualizar: (patch) =>
    requisitar<PerfilApi>('/perfil', 'PATCH', perfilApi(patch)).then(
      perfil
    ),
};
