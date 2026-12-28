import { useEffect, useState } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import { tempo } from '@/theme/design-system';
import { useTema } from '@/theme/TemaContext';

export const nativo = Platform.OS !== 'web';
export function useTransicao(
  destino: number,
  duracao: number = tempo.toque,
  inicio = destino,
  atraso = 0,
) {
  const { reduzir } = useTema();
  const [valor] = useState(() => new Animated.Value(reduzir ? destino : inicio));
  useEffect(() => {
    if (reduzir) {
      valor.setValue(destino);
      return;
    }
    const animacao = Animated.timing(valor, {
      toValue: destino,
      duration: duracao,
      delay: atraso,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: nativo,
      isInteraction: false,
    });
    animacao.start();
    return () => animacao.stop();
  }, [destino, valor, duracao, atraso, reduzir]);
  return valor;
}
export function useToque(mola = false) {
  const { reduzir } = useTema();
  const [escala] = useState(() => new Animated.Value(1));
  const [sobre, realcar] = useState(false);
  function mover(toValue: number) {
    if (reduzir) return;
    if (mola && toValue === 1)
      Animated.spring(escala, {
        toValue,
        stiffness: 360,
        damping: 16,
        mass: 0.7,
        useNativeDriver: nativo,
      }).start();
    else
      Animated.timing(escala, {
        toValue,
        duration: tempo.toque,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: nativo,
      }).start();
  }
  return {
    sobre,
    estilo: { transform: [{ scale: escala }] },
    eventos: {
      onHoverIn: () => realcar(true),
      onHoverOut: () => realcar(false),
      onPressIn: () => mover(mola ? 0.91 : 0.97),
      onPressOut: () => mover(1),
    },
  };
}
