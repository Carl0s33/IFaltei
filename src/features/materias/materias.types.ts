export type Materia = {
  id: string;
  nome: string;
  limite: number;
  registradas: number;
  restantes: number;
  situacao: Situacao;
  notas: (string | null)[];
  media: string | null;
  metaNota?: string | null;
};
export type Situacao = 'Seguro' | 'Atenção' | 'Limite';
