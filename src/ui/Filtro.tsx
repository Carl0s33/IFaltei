import { useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { espaco, fontes, medidas, raio, tempo, tipo } from '@/theme/design-system';
import { useTema } from '@/theme/TemaContext';
import { useTransicao } from './movimento';

type Props<T extends string> = {
  opcoes: readonly T[];
  valor: T;
  selecionar: (opcao: T) => void;
  contagem?: (opcao: T) => number;
  marcador?: (opcao: T) => string | undefined;
};

export function Filtro<T extends string>({
  opcoes,
  valor,
  selecionar,
  contagem,
  marcador,
}: Props<T>) {
  const { cores } = useTema();
  const { fontScale } = useWindowDimensions();
  const [largura, medir] = useState(0);
  const indice = useTransicao(opcoes.indexOf(valor), tempo.rota);
  const item = largura / opcoes.length;
  const amplo = item >= 82 * fontScale;
  const empilhar = largura > 0 && item < (contagem ? 78 : 64) * fontScale;
  const compacto = contagem && !empilhar && item < 114 * fontScale;

  return (
    <View
      style={[styles.base, { backgroundColor: cores.surface, borderColor: cores.borderSubtle }]}
    >
      <View
        onLayout={({ nativeEvent }) => medir(nativeEvent.layout.width)}
        style={!empilhar && styles.linha}
      >
        {largura > 0 && !empilhar && (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.indicador,
              { backgroundColor: cores.tint, borderColor: cores.accent },
              {
                width: item,
                bottom: 0,
                transform: [{ translateX: Animated.multiply(indice, item) }],
              },
            ]}
          />
        )}
        {opcoes.map((opcao) => {
          const ativo = valor === opcao;
          const total = contagem?.(opcao);
          const cor = amplo && marcador?.(opcao);
          return (
            <Pressable
              key={opcao}
              accessibilityRole="button"
              accessibilityState={{ selected: ativo }}
              onPress={() => selecionar(opcao)}
              style={({ pressed }) => [
                styles.opcao,
                !empilhar && styles.flex,
                compacto && styles.compacto,
                empilhar &&
                  ativo && {
                    backgroundColor: cores.tint,
                    borderWidth: 1,
                    borderColor: cores.accent,
                  },
                pressed && !ativo && { backgroundColor: cores.surfaceOverlay },
              ]}
            >
              {cor ? <View style={[styles.ponto, { backgroundColor: cor }]} /> : null}
              <Text
                style={[
                  amplo && !compacto ? tipo.legenda : tipo.detalhe,
                  { color: ativo ? cores.accent : cores.textSecondary },
                  ativo && styles.ativo,
                ]}
              >
                {opcao}
              </Text>
              {total !== undefined && (
                <View
                  style={[
                    styles.contador,
                    { backgroundColor: ativo ? cores.accent : cores.surfaceOverlay },
                  ]}
                >
                  <Text
                    style={[
                      tipo.micro,
                      styles.ativo,
                      { color: ativo ? cores.accentContrast : cores.textSecondary },
                    ]}
                  >
                    {total}
                  </Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: raio.md, borderWidth: 1, padding: espaco.xs },
  linha: { flexDirection: 'row' },
  flex: { flex: 1 },
  indicador: { position: 'absolute', top: 0, left: 0, borderRadius: raio.sm, borderWidth: 1 },
  opcao: {
    minHeight: medidas.toque,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.xs,
    borderRadius: raio.sm,
  },
  ponto: { width: espaco.sm, height: espaco.sm, borderRadius: raio.full },
  compacto: { flexDirection: 'column', paddingVertical: espaco.xs },
  contador: {
    minWidth: 20,
    minHeight: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: espaco.xs,
    borderRadius: raio.full,
  },
  ativo: { fontFamily: fontes.seminegrito },
});
