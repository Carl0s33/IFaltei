import { espaco, tipo } from '@/theme/design-system';
import { View, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import type { Materia } from './materias.types';

export function NotasMateria({ notas, media }: Pick<Materia, 'notas' | 'media'>) {
  const { cores } = useTema();
  return (
    <View style={[styles.linha, { borderColor: cores.borderSubtle }]}>
      {[...notas.map((_, i) => i + 1 + 'ª etapa'), 'Média'].map((rotulo, i) => {
        const valor = i === notas.length ? media : notas[i];
        return (
          <View
            key={rotulo}
            style={styles.coluna}
            accessible
            accessibilityLabel={rotulo + ', ' + (valor ?? 'sem nota')}
          >
            <Text style={[styles.rotulo, { color: cores.textTertiary }]}>{rotulo}</Text>
            <Text
              style={[
                tipo.forte,
                { color: valor == null ? cores.textSecondary : cores.textPrimary },
              ]}
            >
              {valor ?? '—'}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  rotulo: { ...tipo.detalhe, fontSize: 12 },
  linha: {
    borderTopWidth: 1,
    paddingTop: espaco.md,
    marginTop: espaco.lg,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaco.xs,
  },
  coluna: { flexGrow: 1, alignItems: 'center' },
});
