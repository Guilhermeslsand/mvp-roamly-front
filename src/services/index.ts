import type { Servicos } from '../types/servicos';
import { criarServicosHttp } from './http';

/** Instância única dos serviços HTTP, usada pelas páginas e pelos layouts. */
export const servicos: Servicos = criarServicosHttp();
