import { claro, escuro } from './cores';
type Cores = typeof claro;
export const nomes = {
  ifaltei: 'IFaltei',
  horizonte: 'Horizonte',
  institucional: 'Verde IF',
  suap: 'SUAP',
  governo: 'Gov.br',
  contraste: 'Alto contraste',
};
export type Paleta = keyof typeof nomes;
export const opcoes = Object.keys(nomes) as Paleta[];
const destaques = {
  horizonte: ['#673ABD', '#C2AAFF', '#F0EAFF', '#30224F'],
  institucional: ['#1F7A2D', '#5CD66E', '#EAF9EB', '#0A2C12'],
  suap: ['#096F62', '#00E5C7', '#DDF8F4', '#083732'],
  governo: ['#1351B4', '#9EC5FF', '#E5F1FF', '#0A2B5F'],
};
const contraste: Cores = {
  fundo: '#000000',
  superficie: '#000000',
  texto: '#FFFFFF',
  secundario: '#FFFFFF',
  linha: '#FFFFFF',
  divisor: '#FFFFFF',
  primaria: '#FFF333',
  sobrePrimaria: '#000000',
  ativo: '#FFF333',
  ciano: '#FFF333',
  sobreCiano: '#000000',
  perigo: '#FFFFFF',
  atencao: '#FFF333',
  fundoSeguro: '#000000',
  fundoLimite: '#000000',
  fundoAtencao: '#000000',
  segmento: '#707070',
};
export function coresDaPaleta(paleta: Paleta, escura: boolean): Cores {
  if (paleta === 'contraste') return contraste;
  const base = escura ? escuro : claro;
  if (paleta === 'ifaltei') return base;
  const [dia, noite, suave, profundo] = destaques[paleta];
  const primaria = escura ? noite : dia;
  const texto = escura ? '#FFFFFF' : '#171821';
  const fundo = escura ? '#000000' : '#FFFFFF';
  return {
    ...base,
    fundo: paleta === 'institucional' ? fundo : escura ? '#0D0E14' : '#F6F7FA',
    superficie: escura ? '#17181E' : '#FFFFFF',
    texto,
    secundario: escura ? '#BFC2CF' : '#505462',
    linha: escura ? '#393A45' : '#D5D7DF',
    divisor: escura ? '#30313C' : '#DFE1EB',
    primaria,
    sobrePrimaria: fundo,
    ativo: primaria,
    fundoSeguro: escura ? profundo : suave,
    ciano: primaria,
    sobreCiano: fundo,
    segmento: escura ? '#FFFFFF40' : '#17182133',
  };
}
