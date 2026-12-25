import { View, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import type { Materia } from './materias.types';
type Props = Pick<Materia, 'limite' | 'registradas'> & { cor: string };
export function BarraFaltas({ limite, registradas, cor }: Props) {
  const { cores } = useTema();
  return (
    <View
      style={styles.barra}
      accessibilityRole="progressbar"
      accessibilityLabel="Faltas usadas"
      accessibilityValue={{ min: 0, max: limite, now: Math.min(limite, registradas) }}
    >
      {Array.from({ length: limite }, (_, posicao) => posicao + 1).map((numero) => (
        <View
          key={numero}
          style={[
            styles.segmento,
            { backgroundColor: numero <= registradas ? cor : cores.segmento },
          ]}
        />
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  barra: { flexDirection: 'row', gap: 2, marginTop: 8 },
  segmento: { flex: 1, height: 20, borderRadius: 2 },
});
