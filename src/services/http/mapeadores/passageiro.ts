import type { PassageiroApi } from '../../../types/api/passageiro';
import type { Passageiro } from '../../../types/viagem';

/** Converte um passageiro recebido do servidor. */
export const passageiro = (p: PassageiroApi): Passageiro => ({
  name: p.nome,
  passport: p.passaporte,
  birth: p.data_nascimento,
  email: p.email ?? '',
});

/** Converte um passageiro antes do envio ao servidor. */
export const passageiroApi = (p: Passageiro): PassageiroApi => ({
  nome: p.name,
  passaporte: p.passport,
  data_nascimento: p.birth,
  email: p.email,
});
