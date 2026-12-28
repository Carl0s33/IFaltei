import { espaco, fontes } from '@/theme/design-system';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { useTema } from '@/theme/TemaContext';

export function Abertura({ concluir }: { concluir: (mostrar: boolean) => void }) {
  const { cores } = useTema();
  const [valores] = useState(() => Array.from({ length: 5 }, () => new Animated.Value(0)));
  const [primeira, segunda, terceira, nome, saida] = valores;
  useEffect(() => {
    let ativa = true;
    const animar = (valor: Animated.Value, duration: number) =>
      Animated.timing(valor, {
        toValue: 1,
        duration,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: Platform.OS !== 'web',
      });
    const sequencia = Animated.sequence([
      Animated.stagger(
        155,
        [primeira, segunda, terceira].map((v) => animar(v, 255)),
      ),
      animar(nome, 300),
      Animated.delay(370),
      animar(saida, 210),
    ]);
    AccessibilityInfo.isReduceMotionEnabled()
      .catch(() => false)
      .then((reduzir) => {
        if (!ativa) return;
        if (reduzir) {
          SplashScreen.hide();
          concluir(false);
          return;
        }
        sequencia.start(({ finished }) => {
          if (ativa && finished) concluir(false);
        });
      });
    return () => {
      ativa = false;
      sequencia.stop();
    };
  }, [primeira, segunda, terceira, nome, saida, concluir]);
  return (
    <Animated.View
      accessibilityViewIsModal
      onLayout={() => SplashScreen.hide()}
      style={[styles.fundo, { backgroundColor: cores.bg, opacity: Animated.subtract(1, saida) }]}
    >
      <View style={[styles.icone, { backgroundColor: cores.accent }]}>
        {[primeira, segunda, terceira].map((v, i) => (
          <Animated.View
            key={[53, 38, 24][i]}
            style={[
              styles.barra,
              {
                height: [53, 38, 24][i],
                backgroundColor: cores.accentContrast,
                opacity: v,
                transform: [{ scaleY: v }],
              },
            ]}
          />
        ))}
      </View>
      <Animated.Text
        style={[
          styles.nome,
          {
            color: cores.textPrimary,
            opacity: nome,
            transform: [
              { translateY: nome.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) },
            ],
          },
        ]}
      >
        IFaltei
      </Animated.Text>
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  fundo: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.lg,
    zIndex: 10,
  },
  icone: {
    width: 96,
    height: 96,
    borderRadius: 96 / 4,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: 96 * 0.05,
    paddingBottom: 96 * 0.22,
  },
  barra: { width: 14, borderRadius: 96 * 0.05, transformOrigin: 'bottom' },
  nome: { fontFamily: fontes.titulo, fontSize: 40, letterSpacing: -2 },
});
