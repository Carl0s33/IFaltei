import { useState } from 'react';
import { materias } from '@/mocks/materias';
import { calcularFaltas } from './calculoFaltas';
import type { Situacao } from './materias.types';
export const filtros = ['Todas', 'Seguro', 'Atenção', 'Limite'] as const;
export function useMaterias() {
  const [filtro, selecionar] = useState<Situacao | 'Todas'>('Todas');
  const visiveis = materias.filter(
    (materia) => filtro === 'Todas' || calcularFaltas(materia).situacao === filtro,
  );
  return { visiveis, filtro, selecionar };
}
