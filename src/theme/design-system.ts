export const espaco = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const raio = { sm: 8, md: 12, lg: 16, full: 999 };
export const larguraMaxima = 608;
export const medidas = { cabecalho: 64, abas: 72, toque: 44 };
export const tempo = { toque: 150, entrada: 180, rota: 220, intervalo: 40 };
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

// Fundo, superfície, superfície elevada, destaque. As duas listas seguem a mesma ordem.
const bases = {
  ifaltei: {
    clara: ['#F1F6F5', '#FFFFFF', '#F9FCFB', '#006556'],
    escura: ['#0A1215', '#131F23', '#1C2B30', '#76DEC4'],
  },
  horizonte: {
    clara: ['#F4F2FB', '#FFFFFF', '#FBF9FF', '#5735AC'],
    escura: ['#120F1D', '#201C30', '#2D2741', '#CBB5FF'],
  },
  institucional: {
    clara: ['#FFFFFF', '#F6FAF6', '#FFFFFF', '#14632B'],
    escura: ['#000000', '#101B14', '#1B2B20', '#92DB9D'],
  },
  suap: {
    clara: ['#EDF6F7', '#FFFFFF', '#F6FCFC', '#006264'],
    escura: ['#071619', '#102427', '#1A3034', '#63E1D1'],
  },
  governo: {
    clara: ['#F0F4FA', '#FFFFFF', '#F8FAFF', '#1351B4'],
    escura: ['#091426', '#12223A', '#20314B', '#A9CEFF'],
  },
};
const branco = '#FFFFFF',
  preto = '#000000',
  amarelo = '#FFF333';
const dia = {
  textPrimary: '#12232B',
  textSecondary: '#40535D',
  textTertiary: '#52636D',
  success: '#205F3C',
  warning: '#774803',
  danger: '#932D3F',
  borderSubtle: '#102C3D1F',
  borderStrong: '#70818B',
  track: '#152D401C',
  accentContrast: branco,
};
const noite = {
  textPrimary: '#F4F8FA',
  textSecondary: '#C0CDD3',
  textTertiary: '#A7BAC2',
  success: '#93D9A6',
  warning: '#F1C380',
  danger: '#FFA7AC',
  borderSubtle: '#E2F6FF1C',
  borderStrong: '#889AA8',
  track: '#D7EBF421',
  accentContrast: '#091721',
};

export function coresDaPaleta(id: Paleta, escura: boolean) {
  const contraste = id === 'contraste';
  const [bg, surface, surfaceElevated, accent] = contraste
    ? [preto, preto, preto, amarelo]
    : bases[id][escura ? 'escura' : 'clara'];
  const base = contraste
    ? {
        textPrimary: branco,
        textSecondary: branco,
        textTertiary: branco,
        success: branco,
        warning: amarelo,
        danger: branco,
        borderSubtle: branco,
        borderStrong: branco,
        track: '#686868',
        accentContrast: preto,
      }
    : escura
      ? noite
      : dia;
  const camada = (cor: string, alpha: string) => cor + alpha;
  return {
    ...base,
    bg,
    surface,
    surfaceElevated,
    accent,
    surfaceOverlay: contraste ? preto : camada(accent, escura ? '1C' : '13'),
    successSoft: camada(base.success, '29'),
    warningSoft: camada(base.warning, '29'),
    dangerSoft: camada(base.danger, '29'),
    warningEdge: contraste ? amarelo : camada(base.warning, '54'),
    dangerEdge: contraste ? branco : camada(base.danger, '59'),
    glass: contraste ? preto : camada(bg, 'E8'),
    glassDense: contraste ? preto : camada(surface, 'FA'),
    scrim: preto + 'AD',
    clear: preto + '00',
    pressOverlay: contraste ? preto + '00' : escura ? branco + '16' : preto + '16',
    sheen: contraste ? branco + '00' : branco + '29',
    tint: contraste ? preto : camada(accent, escura ? '24' : '16'),
  };
}
export type Cores = ReturnType<typeof coresDaPaleta>;
export const estados = {
  Seguro: { cor: 'success', fundo: 'successSoft', borda: 'borderSubtle' },
  Atenção: { cor: 'warning', fundo: 'warningSoft', borda: 'warningEdge' },
  Limite: { cor: 'danger', fundo: 'dangerSoft', borda: 'dangerEdge' },
} as const;

const escura = {
  repouso: '0 2px 4px rgba(0,0,0,0.24), 0 8px 18px rgba(138,190,200,0.055)',
  destaque: '0 3px 6px rgba(0,0,0,0.25), 0 10px 24px rgba(139,200,211,0.12)',
  pressionada: '0 1px 2px rgba(0,0,0,0.14)',
};
const clara = {
  repouso: '0 1px 3px rgba(20,43,55,0.06), 0 5px 14px rgba(20,43,55,0.05)',
  destaque: '0 2px 5px rgba(20,43,55,0.08), 0 8px 20px rgba(20,43,55,0.09)',
  pressionada: '0 1px 2px rgba(20,43,55,0.05)',
};
export function elevacao(escuro: boolean, contraste: boolean) {
  return contraste
    ? { repouso: undefined, destaque: undefined, pressionada: undefined }
    : escuro
      ? escura
      : clara;
}

export const fontes = {
  regular: 'Inter_400Regular',
  media: 'Inter_500Medium',
  seminegrito: 'Inter_600SemiBold',
  negrito: 'Inter_700Bold',
  titulo: 'PlusJakartaSans_800ExtraBold',
  destaque: 'PlusJakartaSans_700Bold',
};
const numeros: 'tabular-nums'[] = ['tabular-nums'];
export const tipo = {
  titulo: { fontFamily: fontes.titulo, fontSize: 30, lineHeight: 38, letterSpacing: -1.2 },
  subtitulo: { fontFamily: fontes.destaque, fontSize: 19, lineHeight: 26, letterSpacing: -0.55 },
  tituloCartao: { fontFamily: fontes.destaque, fontSize: 17, lineHeight: 23, letterSpacing: -0.35 },
  corpo: { fontFamily: fontes.regular, fontSize: 16, lineHeight: 24 },
  forte: { fontFamily: fontes.seminegrito, fontSize: 16, lineHeight: 22 },
  legenda: { fontFamily: fontes.media, fontSize: 14, lineHeight: 20 },
  rotulo: { fontFamily: fontes.seminegrito, fontSize: 14, lineHeight: 20 },
  detalhe: { fontFamily: fontes.media, fontSize: 13, lineHeight: 18 },
  micro: { fontFamily: fontes.media, fontSize: 12, lineHeight: 16 },
  metrica: {
    fontFamily: fontes.titulo,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -1.1,
    fontVariant: numeros,
  },
  numero: { fontFamily: fontes.titulo, fontSize: 20, lineHeight: 28, fontVariant: numeros },
};
