export type Atividade = {
  id: string;
  titulo: string;
  tipo: 'Prova' | 'Atividade';
  materia: string;
  data: string;
  hora: string;
  feita: boolean;
};
export function hoje() {
  const data = new Date();
  return [
    data.getFullYear(),
    String(data.getMonth() + 1).padStart(2, '0'),
    String(data.getDate()).padStart(2, '0'),
  ].join('-');
}
export function dataLocal(data: string) {
  return new Date(data + 'T12:00:00');
}
export function deslocar(data: string, dias: number) {
  const dia = dataLocal(data);
  dia.setDate(dia.getDate() + dias);
  return [
    dia.getFullYear(),
    String(dia.getMonth() + 1).padStart(2, '0'),
    String(dia.getDate()).padStart(2, '0'),
  ].join('-');
}
export function obterSemana(data: string) {
  const inicio = deslocar(data, -dataLocal(data).getDay());
  return Array.from({ length: 7 }, (_, i) => deslocar(inicio, i));
}
export function porExtenso(data: string) {
  const nome = dataLocal(data).toLocaleDateString('pt-BR', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
  return nome.charAt(0).toUpperCase() + nome.slice(1);
}
export function nomeMes(data: string) {
  const mes = dataLocal(data).toLocaleDateString('pt-BR', { month: 'long' });
  return mes.charAt(0).toUpperCase() + mes.slice(1);
}
