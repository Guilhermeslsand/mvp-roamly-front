import type { Servicos } from './contratos';
import { criarServicosHttp } from './http';

export const servicos: Servicos = criarServicosHttp();
