import type { Atividade } from '@/features/agenda/calendario';
export const hoje = '2026-12-25';
export const compromissos: Atividade[] = [
  {
    id: '1',
    titulo: 'Prova de Redes',
    tipo: 'Prova',
    materia: 'Redes de Computadores',
    data: '2026-12-22',
    hora: '10:00',
    feita: true,
  },
  {
    id: '2',
    titulo: 'Lista de exercícios',
    tipo: 'Atividade',
    materia: 'Programação II',
    data: '2026-12-23',
    hora: '14:00',
    feita: true,
  },
  {
    id: '3',
    titulo: 'Prova de Matemática',
    tipo: 'Prova',
    materia: 'Matemática III',
    data: hoje,
    hora: '08:00',
    feita: false,
  },
  {
    id: '4',
    titulo: 'Relatório de laboratório',
    tipo: 'Atividade',
    materia: 'Física II',
    data: hoje,
    hora: '14:00',
    feita: false,
  },
  {
    id: '5',
    titulo: 'Prova de Física',
    tipo: 'Prova',
    materia: 'Física II',
    data: '2026-12-26',
    hora: '09:00',
    feita: false,
  },
];
