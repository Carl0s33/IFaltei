import { StyleSheet } from 'react-native';
import { espaco, larguraMaxima } from '@/theme/tokens';
export const base = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: {
    width: '100%',
    maxWidth: larguraMaxima,
    alignSelf: 'center',
    padding: espaco.padrao,
    paddingBottom: espaco.grande,
  },
  linha: { flexDirection: 'row', alignItems: 'center', gap: espaco.pequeno },
  entre: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  acao: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  filtros: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  bloco: { gap: 16 },
});
