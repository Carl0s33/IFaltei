import { createContext, useContext, useState, type PropsWithChildren } from 'react';
import { compromissos } from '@/mocks/atividades';
import type { Atividade } from './calendario';
function useEstadoAgenda() {
  const [atividades, definir] = useState(compromissos);
  const [lembretes, alternarLembretes] = useState(true);
  function salvar(item: Atividade) {
    definir((lista) =>
      [...lista.filter((a) => a.id !== item.id), item].sort((a, b) =>
        (a.data + a.hora).localeCompare(b.data + b.hora),
      ),
    );
  }
  function excluir(id: string) {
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
