export async function comPrazo<T>(
  operacao: Promise<T>,
  prazoMs: number,
  controle: AbortController,
) {
  let temporizador: ReturnType<typeof setTimeout> | undefined;
  const limite = new Promise<never>((_, rejeitar) => {
    temporizador = setTimeout(() => {
      rejeitar(new Error('Tempo de espera esgotado'));
      controle.abort();
    }, prazoMs);
  });
  try {
    return await Promise.race([operacao, limite]);
  } finally {
    clearTimeout(temporizador);
  }
}
