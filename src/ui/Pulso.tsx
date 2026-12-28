import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { raio } from '@/theme/design-system';
import { nativo } from './movimento';
export function Pulso() {
  const { cores, reduzir } = useTema();
  const [valor] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (reduzir) return;
    const ciclo = Animated.loop(
      Animated.timing(valor, {
        toValue: 1,
        duration: 1050,
        isInteraction: false,
        useNativeDriver: nativo,
      }),
      { iterations: 3 },
    );
    ciclo.start();
    return () => ciclo.stop();
  }, [valor, reduzir]);
  return (
    <View style={[styles.ponto, { backgroundColor: cores.accent, borderColor: cores.bg }]}>
      {!reduzir && (
        <Animated.View
          style={[
            styles.onda,
            {
              backgroundColor: cores.accent,
              opacity: valor.interpolate({ inputRange: [0, 1], outputRange: [0.52, 0] }),
              transform: [
                { scale: valor.interpolate({ inputRange: [0, 1], outputRange: [1, 2.3] }) },
              ],
            },
          ]}
        />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  ponto: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderWidth: 1,
    borderRadius: raio.full,
  },
  onda: { ...StyleSheet.absoluteFill, borderRadius: raio.full },
});
