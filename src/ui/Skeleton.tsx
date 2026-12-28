import { useEffect, useState } from 'react';
import { Animated, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { raio } from '@/theme/design-system';
import { nativo } from './movimento';
export function Skeleton({ style }: { style?: StyleProp<ViewStyle> }) {
  const { cores, reduzir, paleta } = useTema();
  const [opacity] = useState(() => new Animated.Value(1));
  useEffect(() => {
    if (reduzir || paleta === 'contraste') {
      opacity.setValue(1);
      return;
    }
    const pulsar = (toValue: number) =>
      Animated.timing(opacity, {
        toValue,
        duration: 740,
        useNativeDriver: nativo,
        isInteraction: false,
      });
    const anim = Animated.loop(Animated.sequence([pulsar(0.45), pulsar(1)]));
    anim.start();
    return () => anim.stop();
  }, [opacity, reduzir, paleta]);
  return (
    <Animated.View
      accessible={false}
      style={[styles.base, { opacity, backgroundColor: cores.track }, style]}
    />
  );
}
const styles = StyleSheet.create({ base: { height: 16, borderRadius: raio.sm } });
