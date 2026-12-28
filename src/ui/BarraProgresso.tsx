import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTema } from '@/theme/TemaContext';
import { espaco, raio } from '@/theme/design-system';
type Props = { valor: number; total: number; cor: string; rotulo: string };
export function BarraProgresso({ valor, total, cor, rotulo }: Props) {
  const { cores } = useTema();
  return (
    <View
      style={styles.trilho}
      accessibilityRole="progressbar"
      accessibilityLabel={rotulo}
      accessibilityValue={{
        min: 0,
        max: total,
        now: Math.min(valor, total),
        text: valor + ' de ' + total,
      }}
    >
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={[styles.segmento, { backgroundColor: i < valor ? cor : cores.track }]}>
          {i < valor && (
            <LinearGradient style={StyleSheet.absoluteFill} colors={[cores.sheen, cores.clear]} />
          )}
        </View>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  trilho: { flexDirection: 'row', gap: espaco.xs / 2, marginTop: espaco.sm },
  segmento: { height: 8, flex: 1, borderRadius: raio.full, overflow: 'hidden' },
});
