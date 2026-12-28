import { Text, StyleSheet, View } from 'react-native';
import { estados, espaco, raio, tipo } from '@/theme/design-system';
import { useTema } from '@/theme/TemaContext';
export function Badge({ estado }: { estado: keyof typeof estados }) {
  const { cores } = useTema();
  const { cor, fundo } = estados[estado];
  return (
    <View style={[styles.selo, { backgroundColor: cores[fundo] }]}>
      <View style={[styles.ponto, { backgroundColor: cores[cor] }]} />
      <Text style={[tipo.micro, { color: cores[cor] }]}>{estado}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  selo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.xs,
    borderRadius: raio.full,
    paddingVertical: espaco.xs,
    paddingHorizontal: espaco.sm,
  },
  ponto: { width: 6, height: 6, borderRadius: raio.full },
});
