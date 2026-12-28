import { Animated, ActivityIndicator, Pressable, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { tipo, raio, espaco, medidas } from '@/theme/design-system';
import { Icone, type NomeIcone } from './Icone';
import { useToque } from './movimento';

type Props = {
  texto: string;
  aoPressionar: () => void;
  icone?: NomeIcone;
  variante?: 'primario' | 'secundario' | 'ghost';
  carregando?: boolean;
  destrutivo?: boolean;
  desativado?: boolean;
};
export function Botao({
  texto,
  aoPressionar,
  icone,
  variante = 'primario',
  destrutivo,
  carregando,
  desativado,
}: Props) {
  const { cores: c, sombra } = useTema();
  const { estilo, eventos, sobre } = useToque();
  const principal = variante === 'primario',
    fantasma = variante === 'ghost';
  const destaque = destrutivo ? c.danger : c.accent;
  const cor = principal ? (destrutivo ? c.bg : c.accentContrast) : destaque;
  const fundo = principal ? destaque : fantasma ? c.clear : c.surfaceElevated;
  const bloqueado = !!(carregando || desativado);
  return (
    <Animated.View style={estilo}>
      <Pressable
        {...eventos}
        accessibilityRole="button"
        accessibilityLabel={texto}
        accessibilityState={{ busy: !!carregando, disabled: bloqueado }}
        disabled={bloqueado}
        onPress={aoPressionar}
        style={({ pressed }) => [
          styles.botao,
          fantasma && styles.ghost,
          {
            backgroundColor: fundo,
            borderColor: variante === 'secundario' ? c.borderSubtle : c.clear,
            boxShadow: principal
              ? pressed
                ? sombra.pressionada
                : sobre
                  ? sombra.destaque
                  : sombra.repouso
              : undefined,
          },
        ]}
      >
        {({ pressed }) => (
          <>
            {pressed && !fantasma && (
              <Animated.View
                pointerEvents="none"
                style={[StyleSheet.absoluteFill, styles.luz, { backgroundColor: c.pressOverlay }]}
              />
            )}
            {carregando ? (
              <ActivityIndicator size="small" color={cor} style={styles.icone} />
            ) : icone ? (
              <Icone nome={icone} tamanho={20} cor={cor} />
            ) : null}
            <Text
              style={[
                tipo.forte,
                styles.texto,
                { color: cor },
                fantasma && (sobre || pressed) && styles.linha,
              ]}
            >
              {texto}
            </Text>
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  botao: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: raio.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.sm,
    paddingHorizontal: espaco.lg,
    paddingVertical: espaco.md,
  },
  ghost: { minHeight: medidas.toque, paddingHorizontal: espaco.sm, paddingVertical: espaco.sm },
  texto: { flexShrink: 1, textAlign: 'center' },
  linha: { textDecorationLine: 'underline' },
  luz: { borderRadius: raio.md },
  icone: { width: 20, height: 20 },
});
