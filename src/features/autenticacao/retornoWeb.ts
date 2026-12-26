import type { AuthRequest } from 'expo-auth-session';

const chave = 'ifaltei.oauth.pendente';
const validade = 10 * 60 * 1000;

export function abrirSuapWeb(pedido: AuthRequest) {
  if (!pedido.url || !pedido.codeVerifier) throw new Error('Pedido de login incompleto.');
  sessionStorage.setItem(
    chave,
    JSON.stringify({
      estado: pedido.state,
      verificador: pedido.codeVerifier,
      expira: Date.now() + validade,
    }),
  );
  window.location.assign(pedido.url);
}

export function receberRetornoWeb() {
  const url = new URL(window.location.href);
  const params = url.searchParams;
  if (!params.has('code') && !params.has('error')) return null;
  const salvo = sessionStorage.getItem(chave);
  sessionStorage.removeItem(chave);
  window.history.replaceState(window.history.state, '', url.pathname);
  const pendente = salvo ? JSON.parse(salvo) : null;
  if (!pendente || pendente.expira < Date.now() || params.get('state') !== pendente.estado) {
    return { erro: 'A tentativa de login expirou. Entre novamente nesta aba.' };
  }
  const codigo = params.get('code');
  if (!codigo || params.has('error')) return { erro: 'O SUAP não autorizou o acesso.' };
  return { codigo, verificador: pendente.verificador as string };
}
