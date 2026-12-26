import { View, Text, StyleSheet } from 'react-native';
import { tipo } from '@/theme/tipografia';
import { useTema } from '@/theme/TemaContext';
import type { Materia } from './materias.types';

export function NotasMateria({ notas, media }: Pick<Materia, 'notas' | 'media'>) {
  const { cores } = useTema();
  return (
    <View style={[styles.linha, { borderColor: cores.divisor }]}>
      {[...notas.map((_, i) => i + 1 + 'ª etapa'), 'Média'].map((rotulo, i) => {
        const valor = i === notas.length ? media : notas[i];
        return (
          <View
            key={rotulo}
            style={styles.coluna}
            accessible
            accessibilityLabel={rotulo + ', ' + (valor ?? 'sem nota')}
          >
            <Text style={[styles.rotulo, { color: cores.secundario }]}>{rotulo}</Text>
            <Text style={[tipo.forte, { color: i === notas.length ? cores.ativo : cores.texto }]}>
              {valor ?? '—'}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  rotulo: { ...tipo.legenda, fontSize: 12 },
  linha: {
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  coluna: { flexGrow: 1, alignItems: 'center' },
});
