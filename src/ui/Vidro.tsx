import { createContext, useContext, type ComponentRef, type RefObject } from 'react';
import { Animated, View, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTema } from '@/theme/TemaContext';
export const AlvoVidro = createContext<RefObject<ComponentRef<typeof View> | null> | null>(null);
export function Vidro({ progresso }: { progresso?: Animated.AnimatedInterpolation<number> }) {
  const { cores, modoPreto, paleta } = useTema();
  const alvo = useContext(AlvoVidro);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {paleta !== 'contraste' && (
        <BlurView
          style={StyleSheet.absoluteFill}
          tint={modoPreto ? 'dark' : 'light'}
          intensity={42}
          {...(Platform.OS === 'android' && alvo
            ? { blurTarget: alvo, blurMethod: 'dimezisBlurView' as const }
            : {})}
        />
      )}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: cores.glass }]} />
      {progresso && (
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: cores.glassDense, opacity: progresso },
          ]}
        />
      )}
    </View>
  );
}
