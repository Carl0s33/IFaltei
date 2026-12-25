import { View, Text, StyleSheet } from 'react-native';
import { tipo } from '@/theme/tipografia';
import { useTema } from '@/theme/TemaContext';
import type { Materia } from './materias.types';

const etapas = ['1ª etapa', '2ª etapa', '3ª etapa', '4ª etapa'];
export function NotasMateria({ notas, media }: Pick<Materia, 'notas' | 'media'>) {
  const { cores } = useTema();
  return (
    <View style={styles.linha}>
      {[...etapas, 'Média'].map((rotulo, i) => {
        const valor = i === etapas.length ? media : notas[i];
        return (
          <View
            key={rotulo}
            style={styles.coluna}
            accessible
            accessibilityLabel={rotulo + ', ' + (valor ?? 'sem nota')}
          >
            <Text style={[tipo.legenda, { color: cores.texto }]}>{rotulo}</Text>
            <Text style={[tipo.forte, { color: cores.texto }]}>{valor ?? '—'}</Text>
          </View>
        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  linha: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  coluna: { flexGrow: 1, alignItems: 'center' },
});
