import { useCallback, createContext, useContext, useState, type PropsWithChildren } from 'react';
import { router } from 'expo-router';
import { api, type Estudante } from '@/integracoes/api';
import type { Materia } from '../materias/materias.types';
import type { Atividade } from '../agenda/calendario';

type Sessao = { token: string; estudante: Estudante; materias: Materia[]; atividades: Atividade[] };
type Autenticacao = {
  carregandoDados: boolean;
  sessao: Sessao | null;
  iniciar: (token: string) => Promise<void>;
  sair: () => void;
};
const Contexto = createContext<Autenticacao | null>(null);

export function ProvedorAuth({ children }: PropsWithChildren) {
  const [sessao, definirSessao] = useState<Sessao | null>(null);
  const [carregandoDados, carregar] = useState(false);
  const iniciar = useCallback(async (token: string) => {
    carregar(true);
    try {
      const [estudante, materias, atividades] = await Promise.all([
        api.perfil(token),
        api.materias(token),
        api.atividades(token),
      ]);
      definirSessao({ token, estudante, materias, atividades });
    } catch (e) {
      void api.sair(token).catch(() => undefined);
      throw e;
    } finally {
      carregar(false);
    }
  }, []);
  function sair() {
    if (sessao) void api.sair(sessao.token).catch(() => undefined);
    definirSessao(null);
    router.replace('/');
  }
  return (
    <Contexto.Provider value={{ sessao, iniciar, sair, carregandoDados }}>
      {children}
    </Contexto.Provider>
  );
}
export function useAuth() {
  const auth = useContext(Contexto);
  if (!auth) throw new Error('ProvedorAuth ausente');
  return auth;
}
export function useSessao() {
  const { sessao } = useAuth();
  if (!sessao) throw new Error('Sessão ausente');
  return sessao;
}
