const API_PADRAO = 'https://ifaltei-backend-dwd7bfaxakhrhxhr.mexicocentral-01.azurewebsites.net';

export function resolverEndereco(api?: string) {
  if (api?.trim()) return api.trim().replace(/\/+$/, '');
  return API_PADRAO;
}
