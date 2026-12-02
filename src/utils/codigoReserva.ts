/** Identifica um código de reserva utilizável, sem aceitar placeholders da URL. */
export function codigoReservaValido(codigo: unknown): codigo is string {
  return (
    typeof codigo === 'string' &&
    codigo.trim().length > 0 &&
    !['undefined', 'null', ':codigo'].includes(codigo.trim().toLowerCase())
  );
}

/** Valida antes de interpolar o código em um endereço de navegação ou API. */
export function codificarReserva(codigo: unknown): string {
  if (!codigoReservaValido(codigo)) {
    throw new Error(
      'Código da reserva inválido. Selecione uma reserva em Meu roteiro.'
    );
  }
  return encodeURIComponent(codigo);
}
