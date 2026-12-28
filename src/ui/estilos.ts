import { StyleSheet } from 'react-native';
import { espaco, larguraMaxima, medidas } from '@/theme/design-system';
export const base = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: {
    width: '100%',
    maxWidth: larguraMaxima,
    alignSelf: 'center',
    padding: espaco.lg,
    paddingTop: medidas.cabecalho + espaco.lg,
    paddingBottom: medidas.abas + espaco.xl,
  },
  linha: { flexDirection: 'row', alignItems: 'center', gap: espaco.sm },
  entre: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: espaco.sm,
  },
  acao: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  filtros: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.sm },
  bloco: { gap: espaco.lg },
});
