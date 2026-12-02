import type { Servicos } from '../../types/servicos';
import { catalogoService } from './catalogo.service';
import { reservaService } from './reserva.service';
import { financeiroService } from './financeiro.service';
import { listaBagagemService } from './bagagem.service';
import { perfilService } from './perfil.service';

/** Agrupa os serviços sem concentrar a implementação de cada domínio. */
export function criarServicosHttp(): Servicos {
  return {
    catalogo: catalogoService,
    reserva: reservaService,
    financeiro: financeiroService,
    listaBagagem: listaBagagemService,
    perfil: perfilService,
  };
}
