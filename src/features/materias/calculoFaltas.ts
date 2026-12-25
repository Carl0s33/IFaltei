import type { Materia, Situacao } from './materias.types';
export function calcularFaltas({ limite, registradas }: Pick<Materia, 'limite' | 'registradas'>) {
  const restantes = Math.max(0, limite - registradas);
  const proporcao = limite > 0 ? registradas / limite : 1;
  const situacao: Situacao = proporcao >= 0.85 ? 'Limite' : proporcao > 0.5 ? 'Atenção' : 'Seguro';
  return { restantes, situacao };
}
