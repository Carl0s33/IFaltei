import { useState } from 'react';
import { useSessao } from '@/features/autenticacao/AuthContext';
import type { Situacao } from './materias.types';
export const filtros = ['Todas', 'Seguro', 'Atenção', 'Limite'] as const;
export function useMaterias() {
  const [filtro, selecionar] = useState<Situacao | 'Todas'>('Todas');
  const { materias } = useSessao();
  const visiveis = materias.filter((materia) => filtro === 'Todas' || materia.situacao === filtro);
  return { visiveis, filtro, selecionar };
}
