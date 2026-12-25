import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import { AuthRequest } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { abrirSuapWeb, receberRetornoWeb } from './retornoWeb';
import { router } from 'expo-router';
import { api, ErroApi } from '@/integracoes/api';
import { useAuth } from './AuthContext';

const web = Platform.OS === 'web';
const suap = { authorizationEndpoint: 'https://suap.ifrn.edu.br/o/authorize/' };

export function useLogin() {
  const { iniciar } = useAuth();
  const [pedido, definirPedido] = useState<AuthRequest>();
  const destino = useRef('');
  const [erro, mostrarErro] = useState('');
  const [ocupado, aguardar] = useState(
    () =>
      web &&
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).has('code'),
  );
  const [tentativa, repetir] = useState(0);
  const processando = useRef(false);
  useEffect(() => {
    if (processando.current) return;
    const volta = web ? receberRetornoWeb() : null;
    if (volta?.codigo) {
      processando.current = true;
      api
        .login(volta.codigo, volta.verificador)
        .then(({ token }) => iniciar(token))
        .then(() => router.replace('/inicio'))
        .catch((e) => {
          mostrarErro(
            e instanceof ErroApi ? e.message : 'Não foi possível carregar os dados acadêmicos.',
          );
          processando.current = false;
          aguardar(false);
          repetir((valor) => valor + 1);
        });
      return;
    }
    let ativo = true;
    async function preparar() {
      const { clientId, retorno, retornoMovel, aplicativo, escopos } = await api.configuracao();
      const redirectUri = web ? retorno : retornoMovel;
      if (!redirectUri)
        throw new ErroApi(0, 'Reinicie o backend atualizado para habilitar o retorno móvel.');
      if (web && new URL(redirectUri).origin !== window.location.origin) {
        throw new ErroApi(0, 'Abra o IFaltei em ' + retorno + ' para entrar nesta aba.');
      }
      if (!web) {
        const expoGo = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;
        const esperado = expoGo
          ? 'exp://' + Constants.expoConfig?.hostUri + '/--/'
          : 'ifaltei://login';
        if (aplicativo !== esperado)
          throw new ErroApi(0, 'O endereço do app no backend deve ser ' + esperado);
        destino.current = aplicativo;
      }
      const requisicao = new AuthRequest({
        clientId,
        redirectUri,
        usePKCE: true,
        scopes: escopos.split(/\s+/).filter(Boolean),
      });
      await requisicao.makeAuthUrlAsync(suap);
      if (ativo) {
        if (volta?.erro) mostrarErro(volta.erro);
        aguardar(false);
        definirPedido(requisicao);
      }
    }
    preparar().catch((erro) => {
      if (!ativo) return;
      aguardar(false);
      mostrarErro(
        erro instanceof ErroApi ? erro.message : 'Não foi possível preparar o acesso ao SUAP.',
      );
    });
    return () => {
      ativo = false;
    };
  }, [tentativa, iniciar]);

  async function entrar() {
    if (ocupado) return;
    mostrarErro('');
    if (!pedido) {
      repetir((valor) => valor + 1);
      return;
    }
    aguardar(true);
    try {
      if (web) {
        abrirSuapWeb(pedido);
        return;
      }
      if (!pedido.url) throw new Error('Pedido incompleto.');
      const navegador = await WebBrowser.openAuthSessionAsync(pedido.url, destino.current);
      if (navegador.type !== 'success') return;
      const resposta = pedido.parseReturnUrl(navegador.url);
      if (resposta.type !== 'success' || !pedido.codeVerifier) throw new Error();
      const { token } = await api.login(resposta.params.code, pedido.codeVerifier);
      await iniciar(token);
      router.replace('/inicio');
    } catch (e) {
      if (web) aguardar(false);
      mostrarErro(e instanceof ErroApi ? e.message : 'Não foi possível entrar pelo SUAP.');
    } finally {
      if (!web) {
        definirPedido(undefined);
        repetir((valor) => valor + 1);
        aguardar(false);
      }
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
