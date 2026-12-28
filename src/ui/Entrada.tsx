import { Animated, type StyleProp, type ViewStyle } from 'react-native';
import type { PropsWithChildren } from 'react';
import { tempo } from '@/theme/design-system';
import { useTransicao } from './movimento';

type Props = PropsWithChildren<{
  indice?: number;
  tipo?: 'rota' | 'topo' | 'item';
  style?: StyleProp<ViewStyle>;
}>;
export function Entrada({ children, indice = 0, tipo = 'item', style }: Props) {
  const valor = useTransicao(
    1,
    tipo === 'rota' ? tempo.rota : tempo.entrada,
    0,
    Math.min(indice, 5) * tempo.intervalo,
  );
  const translateY = valor.interpolate({
    inputRange: [0, 1],
    outputRange: [tipo === 'topo' ? -8 : 8, 0],
  });
  return (
    <Animated.View style={[style, { opacity: valor, transform: [{ translateY }] }]}>
      {children}
    </Animated.View>
  );
}
