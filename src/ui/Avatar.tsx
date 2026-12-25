import { View, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { fontes } from '@/theme/tipografia';
export function Avatar({ iniciais, grande = false }: { iniciais: string; grande?: boolean }) {
  const { cores } = useTema();
  return (
    <View style={[styles.avatar, grande && styles.grande, { backgroundColor: cores.texto }]}>
      <Text style={[styles.texto, { color: cores.fundo, fontSize: grande ? 42 : 14 }]}>
        {iniciais}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grande: { width: 112, height: 112 },
  texto: { fontFamily: fontes.titulo },
});
