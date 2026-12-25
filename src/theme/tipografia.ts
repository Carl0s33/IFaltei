import { StyleSheet } from 'react-native';
export const fontes = {
  regular: 'Inter_400Regular',
  media: 'Inter_500Medium',
  seminegrito: 'Inter_600SemiBold',
  negrito: 'Inter_700Bold',
  titulo: 'PlusJakartaSans_800ExtraBold',
  destaque: 'PlusJakartaSans_700Bold',
};
export const tipo = StyleSheet.create({
  titulo: { fontFamily: fontes.titulo, fontSize: 28, lineHeight: 35, letterSpacing: -1.26 },
  subtitulo: { fontFamily: fontes.titulo, fontSize: 18, lineHeight: 24, letterSpacing: -0.6 },
  corpo: { fontFamily: fontes.regular, fontSize: 16, lineHeight: 24 },
  forte: { fontFamily: fontes.negrito, fontSize: 16, lineHeight: 22 },
  legenda: { fontFamily: fontes.regular, fontSize: 14, lineHeight: 20 },
  rotulo: { fontFamily: fontes.negrito, fontSize: 14, lineHeight: 20 },
  numero: { fontFamily: fontes.destaque, fontSize: 20, lineHeight: 28 },
});
