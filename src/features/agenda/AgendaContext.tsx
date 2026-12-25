import { createContext, useContext, useState, type PropsWithChildren } from 'react';
import { useSessao } from '../autenticacao/AuthContext';
import { api } from '@/integracoes/api';
import type { Atividade } from './calendario';
function useEstadoAgenda() {
  const sessao = useSessao();
  const [atividades, definir] = useState(sessao.atividades);
  const [lembretes, alternarLembretes] = useState(true);
  async function salvar(dados: Atividade) {
    const item = await api.salvar(sessao.token, dados);
    definir((lista) =>
      [...lista.filter((a) => a.id !== item.id), item].sort((a, b) =>
        (a.data + a.hora).localeCompare(b.data + b.hora),
      ),
    );
  }
  async function excluir(id: string) {
    await api.excluir(sessao.token, id);
    definir((lista) => lista.filter((a) => a.id !== id));
  }
  return { atividades, lembretes, alternarLembretes, salvar, excluir };
}
const Contexto = createContext<ReturnType<typeof useEstadoAgenda> | null>(null);
export function ProvedorAgenda({ children }: PropsWithChildren) {
  const estado = useEstadoAgenda();
  return <Contexto.Provider value={estado}>{children}</Contexto.Provider>;
}
export function useAgenda() {
  const agenda = useContext(Contexto);
  if (!agenda) throw new Error('ProvedorAgenda ausente');
  return agenda;
}
