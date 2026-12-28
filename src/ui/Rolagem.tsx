import { createContext, useContext, useMemo } from 'react';
import { Animated } from 'react-native';
export const Rolagem = createContext(new Animated.Value(0));
export function useRolagem() {
  const y = useContext(Rolagem);
  return useMemo(
    () => ({
      scrollEventThrottle: 16,
      onScroll: Animated.event([{ nativeEvent: { contentOffset: { y } } }], {
        useNativeDriver: false,
      }),
    }),
    [y],
  );
}
