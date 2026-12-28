import {
  Animated,
  Pressable,
  View,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { PropsWithChildren } from 'react';
import { useTema } from '@/theme/TemaContext';
import { raio } from '@/theme/design-system';
import { useToque } from './movimento';

type Props = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  aoPressionar?: () => void;
  rotulo?: string;
}>;
export function Cartao({ style, aoPressionar, rotulo, children }: Props) {
  const { cores, sombra } = useTema();
  const { eventos, estilo, sobre } = useToque();
  const base = [
    styles.cartao,
    { backgroundColor: cores.surface, borderColor: cores.borderSubtle, boxShadow: sombra.repouso },
    style,
  ];
  if (!aoPressionar)
    return (
      <View
        onPointerEnter={(e) => {
          if (e.nativeEvent.pointerType === 'mouse') eventos.onHoverIn();
        }}
        onPointerLeave={eventos.onHoverOut}
        style={[base, sobre && { boxShadow: sombra.destaque }]}
      >
        {children}
      </View>
    );
  return (
    <Animated.View style={estilo}>
      <Pressable
        {...eventos}
        accessibilityRole="button"
        accessibilityLabel={rotulo}
        onPress={aoPressionar}
        style={({ pressed }) => [
          base,
          {
            backgroundColor: sobre || pressed ? cores.surfaceElevated : cores.surface,
            boxShadow: pressed ? sombra.pressionada : sobre ? sombra.destaque : sombra.repouso,
          },
        ]}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}
const styles = StyleSheet.create({ cartao: { borderWidth: 1, borderRadius: raio.lg } });
