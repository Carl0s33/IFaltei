import { useEffect, useState } from 'react';
import { AuthRequest } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { router } from 'expo-router';
import { api, ErroApi } from '@/integracoes/api';
import { useAuth } from './AuthContext';

WebBrowser.maybeCompleteAuthSession();
const suap = { authorizationEndpoint: 'https://suap.ifrn.edu.br/o/authorize/' };

export function useLogin() {
  const { iniciar } = useAuth();
  const [pedido, definirPedido] = useState<AuthRequest>();
  const [erro, mostrarErro] = useState('');
  const [ocupado, aguardar] = useState(false);
  const [tentativa, repetir] = useState(0);
  useEffect(() => {
    let ativo = true;
    async function preparar() {
      const { clientId, retorno, escopos } = await api.configuracao();
      const requisicao = new AuthRequest({
        clientId,
        redirectUri: retorno,
        usePKCE: true,
        scopes: escopos.split(/\s+/).filter(Boolean),
      });
      await requisicao.makeAuthUrlAsync(suap);
      if (ativo) definirPedido(requisicao);
    }
    preparar().catch(() => {
      if (ativo)
        mostrarErro('Não foi possível preparar o acesso. Verifique a conexão e tente novamente.');
    });
    return () => {
      ativo = false;
    };
  }, [tentativa]);

  async function entrar() {
    if (ocupado) return;
    mostrarErro('');
    if (!pedido) {
      repetir((valor) => valor + 1);
      return;
    }
    aguardar(true);
    try {
      const resposta = await pedido.promptAsync(suap);
      if (resposta.type === 'cancel' || resposta.type === 'dismiss') return;
      if (resposta.type !== 'success' || !pedido.codeVerifier) throw new Error();
      const { token } = await api.login(resposta.params.code, pedido.codeVerifier);
      await iniciar(token);
      router.replace('/materias');
    } catch (e) {
      mostrarErro(e instanceof ErroApi ? e.message : 'Não foi possível entrar pelo SUAP.');
    } finally {
      definirPedido(undefined);
      repetir((valor) => valor + 1);
      aguardar(false);
    }
  }
  const texto = ocupado
    ? 'Entrando…'
    : pedido
      ? 'Entrar com SUAP'
      : erro
        ? 'Tentar novamente'
        : 'Preparando acesso…';
  return { entrar, erro, texto };
}
