import { Animated, Pressable, StyleSheet } from 'react-native';
import type { PropsWithChildren } from 'react';
import { useTema } from '@/theme/TemaContext';
import { medidas, raio } from '@/theme/design-system';
import { useToque } from './movimento';
export function AcaoCircular({
  rotulo,
  acionar,
  ativo,
  children,
}: PropsWithChildren<{ rotulo: string; acionar: () => void; ativo?: boolean }>) {
  const { cores } = useTema();
  const { eventos, estilo, sobre } = useToque(true);
  return (
    <Animated.View style={estilo}>
      <Pressable
        {...eventos}
        accessibilityRole="button"
        accessibilityLabel={rotulo}
        onPress={acionar}
        style={({ pressed }) => [
          styles.acao,
          {
            backgroundColor: pressed || sobre || ativo ? cores.surfaceOverlay : cores.clear,
            borderColor: ativo ? cores.accent : cores.clear,
          },
        ]}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  acao: {
    width: medidas.toque,
    height: medidas.toque,
    borderRadius: raio.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
