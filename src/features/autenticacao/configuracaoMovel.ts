export function configuracaoMovel(endereco: string, clientId?: string, escopos = '') {
  if (!clientId?.trim()) return null;
  return {
    clientId: clientId.trim(),
    retornoMovel: endereco + '/auth/retorno',
    aplicativo: 'ifaltei://login',
    escopos,
  };
}
